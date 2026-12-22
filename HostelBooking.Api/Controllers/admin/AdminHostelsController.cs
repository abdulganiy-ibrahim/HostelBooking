using System.Text.Json;
using HostelBooking.Api.Data; // your DbContext namespace
using HostelBooking.Api.Dtos;
using HostelBooking.Api.Mapping;
using HostelBooking.Api.Storage;
using HostelBooking.Api.Validation;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace HostelBooking.Api.Controllers;

[ApiController]
[Route("api/admin/hostels")]
[Authorize(Roles = "Admin")]
public class HostelsController : ControllerBase
{
    private static readonly JsonSerializerOptions JsonOptions = new(JsonSerializerDefaults.Web);

    private readonly HostelBookingContext _db;
    private readonly IMediaStorage _media;

    public HostelsController(HostelBookingContext db, IMediaStorage media)
    {
        _db = db;
        _media = media;
    }

    private string BaseUrl => $"{Request.Scheme}://{Request.Host}";

    [HttpGet]
    public async Task<ActionResult<List<HostelDto>>> GetAll(CancellationToken ct)
    {
        var hostels = await _db.Hostels
            .AsNoTracking()
            .AsSplitQuery() // avoids one giant joined query for hostels, blocks and room types
            .Include(h => h.Blocks)
            .ThenInclude(b => b.RoomTypes)
            .OrderByDescending(h => h.CreatedAt)
            .ToListAsync(ct);

        return hostels.Select(h => h.ToDto(BaseUrl)).ToList();
    }

    [HttpGet("{id:guid}")]
    public async Task<ActionResult<HostelDto>> GetById(Guid id, CancellationToken ct)
    {
        var hostel = await _db.Hostels
            .AsNoTracking()
            .AsSplitQuery()
            .Include(h => h.Blocks)
            .ThenInclude(b => b.RoomTypes)
            .FirstOrDefaultAsync(h => h.Id == id, ct);

        if (hostel is null) return NotFound(new { message = "Hostel not found." });

        return hostel.ToDto(BaseUrl);
    }

    [HttpPost]
    [RequestSizeLimit(MediaRules.MaxRequestBytes)]
    [RequestFormLimits(MultipartBodyLengthLimit = MediaRules.MaxRequestBytes)]
    public async Task<IActionResult> Create([FromForm] CreateHostelRequest request, CancellationToken ct)
    {
        // 1. Read the JSON part
        CreateHostelDto? dto;
        try
        {
            dto = JsonSerializer.Deserialize<CreateHostelDto>(request.Data, JsonOptions);
        }
        catch (JsonException)
        {
            return BadRequest(new { message = "The hostel data isn't valid." });
        }

        if (dto is null) return BadRequest(new { message = "Hostel data is required." });

        // 2. Validate the data and the file together, so the admin sees every problem at once
        var errors = CreateHostelValidator.Validate(dto);

        if (request.Media is not null)
        {
            var mediaError = await MediaRules.ValidateAsync(request.Media, ct);
            if (mediaError is not null) errors["media"] = new[] { mediaError };
        }

        if (errors.Count > 0)
        {
            return ValidationProblem(new ValidationProblemDetails(errors)
            {
                Status = StatusCodes.Status400BadRequest,
            });
        }

        // 3. Save the file, then the database rows. If the database fails, remove the file again.
        var hostel = dto.ToEntity();
        string? savedUrl = null;

        try
        {
            if (request.Media is not null)
            {
                var stored = await _media.SaveAsync(request.Media, "hostels", ct);
                savedUrl = stored.Url;
                hostel.MediaUrl = stored.Url;
                hostel.MediaType = stored.Type;
            }

            _db.Hostels.Add(hostel);
            await _db.SaveChangesAsync(ct);
        }
        catch
        {
            _media.Delete(savedUrl);
            throw;
        }

        return CreatedAtAction(nameof(GetById), new { id = hostel.Id }, hostel.ToDto(BaseUrl));
    }
}
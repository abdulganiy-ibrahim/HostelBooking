using HostelBooking.Api.Data;
using HostelBooking.Api.Dtos;
using Microsoft.EntityFrameworkCore;

namespace HostelBooking.Api.Services;

public class HostelsService : IHostelService
{
    private readonly AppDbContext _db;

    public HostelsService(AppDbContext db)
    {
        _db = db;
    }

    public async Task<IEnumerable<HostelListItemDto>> GetAllHostelsAsync()
    {
        var rows = await _db.Hostels
            .AsNoTracking()
            .OrderByDescending(h => h.CreatedAt)
            .ThenBy(h => h.Id)
            .Select(h => new
            {
                h.Id,
                h.Name,
                h.Description,
                h.Price,
                h.MediaUrl,
                h.MediaType,
                AvailableRooms = h.Blocks
                    .SelectMany(b => b.RoomTypes)
                    .Sum(r => r.TotalRooms - r.BookedRooms)
            })
            .ToListAsync();

        return rows.Select(h => new HostelListItemDto(
            h.Id,
            h.Name,
            h.Description,
            h.Price,
            h.MediaUrl,
            h.MediaType?.ToString().ToLowerInvariant(),
            h.AvailableRooms
        )).ToList();
    }

    public async Task<HostelDetailsDto?> GetHostelDetailsAsync(Guid id)
    {
        var hostel = await _db.Hostels
            .AsNoTracking()
            .Where(h => h.Id == id)
            .Select(h => new
            {
                h.Id,
                h.Name,
                h.Description,
                h.Price,
                h.MediaUrl,
                h.MediaType,
                Blocks = h.Blocks.Select(b => new
                {
                    b.Id,
                    b.Name,
                    b.Description,
                    RoomTypes = b.RoomTypes.Select(r => new
                    {
                        r.Id,
                        r.Name,
                        r.Price,
                        AvailableRooms = r.TotalRooms - r.BookedRooms
                    }).ToList()
                }).ToList()
            })
            .FirstOrDefaultAsync();

        if (hostel is null)
            return null;

        return new HostelDetailsDto(
            hostel.Id,
            hostel.Name,
            hostel.Description,
            hostel.Price,
            hostel.MediaUrl,
            hostel.MediaType?.ToString().ToLowerInvariant(),
            hostel.Blocks.Select(b => new BlockDetailsDto(
                b.Id,
                b.Name,
                b.Description,
                b.RoomTypes.Select(r => new RoomTypeDetailsDto(
                    r.Id, r.Name, r.Price, r.AvailableRooms
                )).ToList()
            )).ToList());
    }
}
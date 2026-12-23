using HostelBooking.Api.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace HostelBooking.Api.Controllers;

[ApiController]
[Route("api/hostels")]
[Authorize(Roles = "Student")]
public class HostelsController(IHostelService _hostelService) : ControllerBase
{

    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var hostels = await _hostelService.GetAllHostelsAsync();
        return Ok(hostels);
    }

    [HttpGet("{id:guid}")]
    public async Task<IActionResult> GetById(Guid id)
    {
        var hostel = await _hostelService.GetHostelDetailsAsync(id);
        if (hostel is null)
            return NotFound();

        return Ok(hostel);
    }
}

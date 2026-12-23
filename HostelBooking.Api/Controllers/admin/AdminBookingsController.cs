using HostelBooking.Api.Dtos;
using HostelBooking.Api.Mapping;
using HostelBooking.Api.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace HostelBooking.Api.Controllers;

[ApiController]
[Route("api/admin/bookings")]
[Authorize(Roles = "Admin")]
public class AdminBookingsController(IBookingService bookings) : ControllerBase
{
    [HttpGet]
    public async Task<ActionResult<List<BookingDto>>> GetAll(CancellationToken ct)
    {
        var list = await bookings.GetAllAsync(ct);
        return list.Select(b => b.ToDto()).ToList();
    }
}
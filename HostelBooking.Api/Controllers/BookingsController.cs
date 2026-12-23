using HostelBooking.Api.Dtos;
using HostelBooking.Api.Extensions;
using HostelBooking.Api.Mapping;
using HostelBooking.Api.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace HostelBooking.Api.Controllers;

[ApiController]
[Route("api/bookings")]
[Authorize(Roles = "Student")]
public class BookingsController(IBookingService bookings) : ControllerBase
{
    [HttpPost]
    public async Task<ActionResult<BookingDto>> Create([FromBody] CreateBookingDto dto, CancellationToken ct)
    {
        var userId = User.GetUserId();
        if (userId is null) return Unauthorized();

        if (dto.RoomTypeId == Guid.Empty)
            return BadRequest(new { message = "Choose a room type to book." });

        var result = await bookings.CreateAsync(userId.Value, dto.RoomTypeId, ct);

        return result.Error switch
        {
            null => StatusCode(StatusCodes.Status201Created, result.Booking!.ToDto()),

            BookingError.RoomTypeNotFound =>
                NotFound(new { message = "That room type doesn't exist anymore." }),

            BookingError.AlreadyBooked =>
                Conflict(new { message = "You already have a booking. A student can only book one room." }),

            BookingError.SoldOut =>
                Conflict(new { message = "Sorry, this room type has just been fully booked. Please choose another." }),

            _ => StatusCode(StatusCodes.Status500InternalServerError),
        };
    }

    [HttpGet("me")]
    public async Task<ActionResult<List<BookingDto>>> GetMine(CancellationToken ct)
    {
        var userId = User.GetUserId();
        if (userId is null) return Unauthorized();

        var list = await bookings.GetForUserAsync(userId.Value, ct);
        return list.Select(b => b.ToDto()).ToList();
    }
}
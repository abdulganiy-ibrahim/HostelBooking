using HostelBooking.Api.Dtos;
using HostelBooking.Api.Models;

namespace HostelBooking.Api.Mapping;

public static class BookingMappings
{
    public static BookingDto ToDto(this BookingModel booking) => new(
        booking.Id,
        booking.User.UserName!,
        booking.User.Email!,
        booking.RoomType.Block.Hostel.Name,
        booking.RoomType.Block.Name,
        booking.RoomType.Name,
        booking.RoomNumber,
        booking.Price,
        // The database returns dates without a time zone; mark them UTC so the browser converts correctly
        DateTime.SpecifyKind(booking.BookedAt, DateTimeKind.Utc),
        booking.Status.ToString().ToLowerInvariant());
}
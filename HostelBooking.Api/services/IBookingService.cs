using HostelBooking.Api.Models;

namespace HostelBooking.Api.Services;

public enum BookingError
{
    RoomTypeNotFound,
    AlreadyBooked,
    SoldOut
}

public record BookingResult(BookingModel? Booking, BookingError? Error)
{
    public static BookingResult Success(BookingModel booking) => new(booking, null);
    public static BookingResult Fail(BookingError error) => new(null, error);
}

public interface IBookingService
{
    Task<BookingResult> CreateAsync(Guid userId, Guid roomTypeId, CancellationToken ct);
    Task<List<BookingModel>> GetForUserAsync(Guid userId, CancellationToken ct);
    Task<List<BookingModel>> GetAllAsync(CancellationToken ct);
}
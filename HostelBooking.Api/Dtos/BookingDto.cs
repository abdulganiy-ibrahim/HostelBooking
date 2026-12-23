namespace HostelBooking.Api.Dtos;

public record BookingDto(
    Guid Id,
    string StudentName,
    string StudentEmail,
    string HostelName,
    string BlockName,
    string RoomType,
    string? RoomNumber,
    decimal Price,
    DateTime BookedAt,
    string Status);   // "pending", "confirmed" or "cancelled" (lowercase)
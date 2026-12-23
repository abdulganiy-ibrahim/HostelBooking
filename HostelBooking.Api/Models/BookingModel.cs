using Microsoft.EntityFrameworkCore;

namespace HostelBooking.Api.Models;

public class BookingModel
{
    public Guid Id { get; set; } = Guid.NewGuid();

    public Guid UserId { get; set; }
    public UserModel User { get; set; } = null!;

    public Guid RoomTypeId { get; set; }
    public RoomTypeModel RoomType { get; set; } = null!;

    // Copied from the room type at booking time, so later price changes don't rewrite history
    [Precision(18, 2)]
    public decimal Price { get; set; }

    // Optional: an admin can assign a specific room number later
    public string? RoomNumber { get; set; }

    // No payment step yet, so bookings are confirmed immediately
    public BookingStatus Status { get; set; } = BookingStatus.Confirmed;

    public DateTime BookedAt { get; set; } = DateTime.UtcNow;
}
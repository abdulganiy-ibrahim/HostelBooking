using System.ComponentModel.DataAnnotations;

namespace HostelBooking.Api.Models;

public class BlockModel
{
    public Guid Id { get; set; } = Guid.NewGuid();

    [Required, MaxLength(40)]
    public string Name { get; set; } = string.Empty;

    [MaxLength(300)]
    public string? Description { get; set; }

    public Guid HostelId { get; set; }
    public HostelModel Hostel { get; set; } = null!;

    public List<RoomTypeModel> RoomTypes { get; set; } = new();
}
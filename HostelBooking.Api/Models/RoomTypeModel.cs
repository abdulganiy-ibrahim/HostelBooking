using System.ComponentModel.DataAnnotations;
using Microsoft.EntityFrameworkCore;

namespace HostelBooking.Api.Models;

public class RoomTypeModel
{
    public Guid Id { get; set; } = Guid.NewGuid();

    [Required, MaxLength(40)]
    public string Name { get; set; } = string.Empty;

    // How many rooms of this type exist in the block
    public int TotalRooms { get; set; }

    [Precision(18, 2)]
    public decimal Price { get; set; }

    public Guid BlockId { get; set; }
    public BlockModel Block { get; set; } = null!;

    public int BookedRooms { get; set; }
}
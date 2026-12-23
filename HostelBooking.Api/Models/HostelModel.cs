using System.ComponentModel.DataAnnotations;
using Microsoft.EntityFrameworkCore;

namespace HostelBooking.Api.Models;

public class HostelModel
{
    public Guid Id { get; set; } = Guid.NewGuid();

    [Required, MaxLength(80)]
    public string Name { get; set; } = string.Empty;

    [Required, MaxLength(1000)]
    public string Description { get; set; } = string.Empty;

    [Precision(18, 2)]
    public decimal Price { get; set; }

    // Optional image or video
    public string? MediaUrl { get; set; }
    public HostelMediaType? MediaType { get; set; }

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public List<BlockModel> Blocks { get; set; } = new();
}
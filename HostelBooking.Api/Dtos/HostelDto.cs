using System.ComponentModel.DataAnnotations;

namespace HostelBooking.Api.Dtos;

public record CreateHostelDto(
    [property: Required, MaxLength(80)] string Name,
    [property: Range(0.01, double.MaxValue)] decimal Price,
    [property: Required, MaxLength(1000)] string Description,
    [property: Required, MinLength(1)] List<CreateBlockDto> Blocks);

public record HostelDto(
    Guid Id,
    string Name,
    decimal Price,
    string Description,
    string? MediaUrl,
    string? MediaType,   // "image" or "video" (lowercase, as the frontend expects)
    List<BlockDto> Blocks,
    DateTime CreatedAt);
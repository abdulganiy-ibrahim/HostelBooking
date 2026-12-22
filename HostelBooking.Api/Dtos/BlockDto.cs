using System.ComponentModel.DataAnnotations;

namespace HostelBooking.Api.Dtos;

public record CreateBlockDto(
    [property: Required, MaxLength(40)] string Name,
    [property: MaxLength(300)] string? Description,
    [property: Required, MinLength(1)] List<CreateRoomTypeDto> RoomTypes);

public record BlockDto(Guid Id, string Name, string? Description, List<RoomTypeDto> RoomTypes);
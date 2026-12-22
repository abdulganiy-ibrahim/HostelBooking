using System.ComponentModel.DataAnnotations;

namespace HostelBooking.Api.Dtos;

public record CreateRoomTypeDto(
    [property: Required, MaxLength(40)] string Name,
    [property: Range(1, int.MaxValue)] int TotalRooms,
    [property: Range(0.01, double.MaxValue)] decimal Price);

public record RoomTypeDto(Guid Id, string Name, int TotalRooms, decimal Price);
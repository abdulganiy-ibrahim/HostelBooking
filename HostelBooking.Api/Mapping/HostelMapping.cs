using HostelBooking.Api.Dtos;
using HostelBooking.Api.Models;

namespace HostelBooking.Api.Mapping;

public static class HostelMappings
{
    public static HostelModel ToEntity(this CreateHostelDto dto) => new()
    {
        Name = dto.Name.Trim(),
        Description = dto.Description.Trim(),
        Price = dto.Price,
        Blocks = dto.Blocks.Select(block => new BlockModel
        {
            Name = block.Name.Trim(),
            Description = string.IsNullOrWhiteSpace(block.Description) ? null : block.Description.Trim(),
            RoomTypes = block.RoomTypes.Select(room => new RoomTypeModel
            {
                Name = room.Name.Trim(),
                TotalRooms = room.TotalRooms,
                Price = room.Price,
            }).ToList(),
        }).ToList(),
    };

    public static HostelDto ToDto(this HostelModel hostel, string baseUrl) => new(
        hostel.Id,
        hostel.Name,
        hostel.Price,
        hostel.Description,
        hostel.MediaUrl is null ? null : baseUrl + hostel.MediaUrl,
        hostel.MediaType?.ToString().ToLowerInvariant(), // "image" or "video"
        hostel.Blocks
            .OrderBy(block => block.Name)
            .Select(block => new BlockDto(
                block.Id,
                block.Name,
                block.Description,
                block.RoomTypes
                    .OrderBy(room => room.Name)
                    .Select(room => new RoomTypeDto(room.Id, room.Name, room.TotalRooms, room.Price))
                    .ToList()))
            .ToList(),
        hostel.CreatedAt);

    private static int AvailableFor(RoomTypeModel room) => room.TotalRooms - room.BookedRooms;
}
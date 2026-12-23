using HostelBooking.Api.Dtos;

namespace HostelBooking.Api.Validation;

public static class CreateHostelValidator
{
    public static Dictionary<string, string[]> Validate(CreateHostelDto dto)
    {
        var errors = new Dictionary<string, string[]>();

        void Fail(string key, string message) => errors.TryAdd(key, new[] { message });

        void CheckPrice(decimal price, string key)
        {
            if (price <= 0) Fail(key, "Price must be greater than 0");
            else if (decimal.Round(price, 2) != price) Fail(key, "Use at most 2 decimal places");
        }

        // Hostel
        if (string.IsNullOrWhiteSpace(dto.Name)) Fail("name", "Hostel name is required");
        else if (dto.Name.Trim().Length > 80) Fail("name", "Keep it under 80 characters");

        CheckPrice(dto.Price, "price");

        if (string.IsNullOrWhiteSpace(dto.Description)) Fail("description", "Description is required");
        else if (dto.Description.Trim().Length > 1000) Fail("description", "Keep it under 1000 characters");

        // Blocks
        if (dto.Blocks is null || dto.Blocks.Count == 0)
        {
            Fail("blocks", "Add at least one block");
            return errors;
        }

        var blockNames = new HashSet<string>(StringComparer.OrdinalIgnoreCase);

        for (var i = 0; i < dto.Blocks.Count; i++)
        {
            var block = dto.Blocks[i];
            var blockPath = $"blocks[{i}]";

            if (block is null) { Fail(blockPath, "Invalid block"); continue; }

            if (string.IsNullOrWhiteSpace(block.Name)) Fail($"{blockPath}.name", "Block name is required");
            else if (block.Name.Trim().Length > 40) Fail($"{blockPath}.name", "Keep it under 40 characters");
            else if (!blockNames.Add(block.Name.Trim())) Fail($"{blockPath}.name", "A block with this name already exists");

            if (block.Description?.Trim().Length > 300) Fail($"{blockPath}.description", "Keep it under 300 characters");

            // Room types
            if (block.RoomTypes is null || block.RoomTypes.Count == 0)
            {
                Fail($"{blockPath}.roomTypes", "Add at least one room type");
                continue;
            }

            var roomNames = new HashSet<string>(StringComparer.OrdinalIgnoreCase);

            for (var j = 0; j < block.RoomTypes.Count; j++)
            {
                var room = block.RoomTypes[j];
                var roomPath = $"{blockPath}.roomTypes[{j}]";

                if (room is null) { Fail(roomPath, "Invalid room type"); continue; }

                if (string.IsNullOrWhiteSpace(room.Name)) Fail($"{roomPath}.name", "Room type is required");
                else if (room.Name.Trim().Length > 40) Fail($"{roomPath}.name", "Keep it under 40 characters");
                else if (!roomNames.Add(room.Name.Trim())) Fail($"{roomPath}.name", "This room type is already in the block");

                if (room.TotalRooms < 1) Fail($"{roomPath}.totalRooms", "Must be at least 1");

                CheckPrice(room.Price, $"{roomPath}.price");
            }
        }

        return errors;
    }
}
import type { Hostel } from "@/types/hostel";

export function getHostelStats(hostel: Hostel) {
    const roomTypes = hostel.blocks.flatMap((block) => block.roomTypes);
    return {
        blocks: hostel.blocks.length,
        roomTypes: roomTypes.length,
        rooms: roomTypes.reduce((sum, room) => sum + room.totalRooms, 0),
    };
}
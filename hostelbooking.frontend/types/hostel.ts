export interface RoomType {
    id: string;
    name: string;
    totalRooms: number;
    price: number;
}

export interface HostelBlock {
    id: string;
    name: string;
    description?: string;
    roomTypes: RoomType[];
}

export interface Hostel {
    id: string;
    name: string;
    price: number;
    description: string;
    mediaUrl?: string;
    mediaType?: "image" | "video" | null;
    blocks: HostelBlock[];
    createdAt: string;
}
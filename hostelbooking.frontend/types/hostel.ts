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

export interface RoomTypeDetails {
    id: string;
    name: string;
    price: number;
    availableRooms: number;
}

export interface BlockDetails {
    id: string;
    name: string;
    description?: string | null;
    roomTypes: RoomTypeDetails[];
}

export interface HostelListItem {
    id: string;
    name: string;
    description: string;
    price: number;
    mediaUrl?: string | null;
    mediaType?: "image" | "video" | null;
    availableRooms: number;
}

export interface HostelDetails {
    id: string;
    name: string;
    description: string;
    price: number;
    mediaUrl?: string | null;
    mediaType?: "image" | "video" | null;
    blocks: BlockDetails[];
}

export interface RoomSelection {
    block: BlockDetails;
    room: RoomTypeDetails;
}
import type {
    BlockFormValues,
    CreateHostelValues,
    RoomTypeFormValues,
} from "@/lib/validations/hostel";

// Factories (not constants) so every new block/room type gets its own fresh object
export const createEmptyRoomType = (): RoomTypeFormValues => ({ name: "", totalRooms: "", price: "" });

export const createEmptyBlock = (): BlockFormValues => ({
    name: "",
    description: "",
    roomTypes: [createEmptyRoomType()],
});

export const getHostelFormDefaults = (): CreateHostelValues => ({
    name: "",
    price: "",
    description: "",
    media: null,
    blocks: [createEmptyBlock()],
});
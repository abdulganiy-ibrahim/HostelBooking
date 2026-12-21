import type { CreateHostelValues } from "@/lib/validations/hostel";

/** Turns validated form values into the multipart request: JSON in `data`, optional file in `media`. */
export function buildHostelFormData({ media, ...values }: CreateHostelValues): FormData {
    const payload = {
        name: values.name,
        price: Number(values.price),
        description: values.description,
        blocks: values.blocks.map((block) => ({
            name: block.name,
            description: block.description || undefined,
            roomTypes: block.roomTypes.map((room) => ({
                name: room.name,
                totalRooms: Number(room.totalRooms),
                price: Number(room.price),
            })),
        })),
    };

    const formData = new FormData();
    formData.append("data", JSON.stringify(payload));
    if (media) formData.append("media", media);
    return formData;
}
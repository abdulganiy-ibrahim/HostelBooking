import { z } from "zod";
import {
    ACCEPTED_MEDIA_TYPES,
    MAX_IMAGE_SIZE,
    MAX_VIDEO_SIZE,
} from "@/constants/media";

// Number inputs are kept as strings in the form and converted when we build the request
const wholeNumber = (label: string) =>
    z
        .string()
        .trim()
        .min(1, `${label} is required`)
        .regex(/^\d+$/, "Use whole numbers only")
        .refine((value) => Number(value) >= 1, "Must be at least 1");

const amount = (label: string) =>
    z
        .string()
        .trim()
        .min(1, `${label} is required`)
        .regex(/^\d+(\.\d{1,2})?$/, "Enter a valid amount, e.g. 150000")
        .refine((value) => Number(value) > 0, `${label} must be greater than 0`);

const mediaSchema = z
    .instanceof(File)
    .nullable()
    .refine((file) => !file || ACCEPTED_MEDIA_TYPES.includes(file.type), "Upload a JPG, PNG or WebP image, or an MP4 or WebM video")
    .refine(
        (file) => !file || file.size <= (file.type.startsWith("video/") ? MAX_VIDEO_SIZE : MAX_IMAGE_SIZE),
        "Images must be under 5 MB and videos under 50 MB"
    );

function requireUniqueNames(items: { name: string }[], message: string, ctx: z.RefinementCtx) {
    const seen = new Set<string>();
    items.forEach((item, index) => {
        const key = item.name.trim().toLowerCase();
        if (!key) return;
        if (seen.has(key)) ctx.addIssue({ code: "custom", message, path: [index, "name"] });
        seen.add(key);
    });
}

export const roomTypeSchema = z.object({
    name: z.string().trim().min(1, "Room type is required").max(40, "Keep it under 40 characters"),
    totalRooms: wholeNumber("Number of rooms"),
    price: amount("Price"),
});

export const blockSchema = z.object({
    name: z.string().trim().min(1, "Block name is required").max(40, "Keep it under 40 characters"),
    description: z.string().trim().max(300, "Keep it under 300 characters"),
    roomTypes: z
        .array(roomTypeSchema)
        .min(1, "Add at least one room type")
        .superRefine((types, ctx) => requireUniqueNames(types, "This room type is already in the block", ctx)),
});

export const createHostelSchema = z.object({
    name: z.string().trim().min(1, "Hostel name is required").max(80, "Keep it under 80 characters"),
    price: amount("Price"),
    description: z
        .string()
        .trim()
        .min(1, "Description is required")
        .max(1000, "Keep it under 1000 characters"),
    media: mediaSchema,
    blocks: z
        .array(blockSchema)
        .min(1, "Add at least one block")
        .superRefine((blocks, ctx) => requireUniqueNames(blocks, "A block with this name already exists", ctx)),
});

export type CreateHostelValues = z.infer<typeof createHostelSchema>;
export type BlockFormValues = CreateHostelValues["blocks"][number];
export type RoomTypeFormValues = BlockFormValues["roomTypes"][number];
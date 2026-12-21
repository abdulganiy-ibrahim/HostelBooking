export const ACCEPTED_IMAGE_TYPES: string[] = ["image/jpeg", "image/png", "image/webp"];
export const ACCEPTED_VIDEO_TYPES: string[] = ["video/mp4", "video/webm"];
export const ACCEPTED_MEDIA_TYPES: string[] = [...ACCEPTED_IMAGE_TYPES, ...ACCEPTED_VIDEO_TYPES];
export const MEDIA_ACCEPT_ATTRIBUTE = ACCEPTED_MEDIA_TYPES.join(",");

export const MAX_IMAGE_SIZE = 5 * 1024 * 1024; // 5 MB
export const MAX_VIDEO_SIZE = 50 * 1024 * 1024; // 50 MB
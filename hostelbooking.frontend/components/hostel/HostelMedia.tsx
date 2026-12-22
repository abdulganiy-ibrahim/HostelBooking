import { Building2 } from "lucide-react";

interface HostelMediaProps {
    url?: string | null;
    type?: "image" | "video" | null;
    alt: string;
    controls?: boolean;
    className?: string;
}

/** Image, video, or a branded placeholder when the hostel has no media. */
export function HostelMedia({ url, type, alt, controls = false, className = "" }: HostelMediaProps) {
    return (
        <div className={`relative overflow-hidden bg-linear-to-br from-brand-100 to-brand-200 ${className}`}>
            {url && type === "video" ? (
                <video
                    src={controls ? url : `${url}#t=0.1`}
                    controls={controls}
                    muted={!controls}
                    playsInline
                    preload="metadata"
                    className="size-full object-cover"
                />
            ) : url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={url} alt={alt} loading="lazy" decoding="async" className="size-full object-cover" />
            ) : (
                <div className="grid size-full place-items-center text-brand-400">
                    <Building2 className="size-12" aria-hidden />
                </div>
            )}
        </div>
    );
}
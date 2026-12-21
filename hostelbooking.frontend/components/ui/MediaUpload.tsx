"use client";

import { useEffect, useId, useRef, useState, type DragEvent } from "react";
import { FileWarning, ImagePlus, X } from "lucide-react";
import { ACCEPTED_MEDIA_TYPES, MEDIA_ACCEPT_ATTRIBUTE } from "@/constants/media";
import { formatFileSize } from "@/lib/utils/format";
import { FieldMessage } from "./FieldMessage";

interface MediaUploadProps {
  label: string;
  value: File | null;
  onChange: (file: File | null) => void;
  error?: string;
}

interface Preview {
  url: string;
  kind: "image" | "video";
}

export function MediaUpload({ label, value, onChange, error }: MediaUploadProps) {
  const inputId = useId();
  const messageId = `${inputId}-message`;
  const inputRef = useRef<HTMLInputElement>(null);
  const urlRef = useRef<string | null>(null);
  const [preview, setPreview] = useState<Preview | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  // Release the preview URL when the component goes away
  useEffect(() => {
    return () => {
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    };
  }, []);

  const selectFile = (file: File | null) => {
    if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    urlRef.current = null;

    let nextPreview: Preview | null = null;
    if (file && ACCEPTED_MEDIA_TYPES.includes(file.type)) {
      urlRef.current = URL.createObjectURL(file);
      nextPreview = { url: urlRef.current, kind: file.type.startsWith("video/") ? "video" : "image" };
    }

    setPreview(nextPreview);
    onChange(file);
    if (!file && inputRef.current) inputRef.current.value = "";
  };

  const handleDrop = (event: DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    setIsDragging(false);
    selectFile(event.dataTransfer.files[0] ?? null);
  };

  return (
    <div>
      <span className="mb-1.5 block text-sm font-medium text-ink-800">{label}</span>

      <input
        ref={inputRef}
        id={inputId}
        type="file"
        accept={MEDIA_ACCEPT_ATTRIBUTE}
        onChange={(event) => selectFile(event.target.files?.[0] ?? null)}
        aria-describedby={error ? messageId : undefined}
        className="peer sr-only"
      />

      {!value ? (
        <label
          htmlFor={inputId}
          onDragOver={(event) => {
            event.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          className={`flex cursor-pointer flex-col items-center gap-2 rounded-2xl border-2 border-dashed px-5 py-8 text-center transition peer-focus-visible:ring-4 peer-focus-visible:ring-brand-100 ${
            error
              ? "border-danger-500 bg-danger-50/50"
              : isDragging
                ? "border-brand-500 bg-primary-soft"
                : "border-brand-200 bg-surface/50 hover:border-brand-400 hover:bg-primary-soft/60"
          }`}
        >
          <span className="grid size-12 place-items-center rounded-full bg-primary-soft text-primary">
            <ImagePlus className="size-6" aria-hidden />
          </span>
          <span className="text-sm font-semibold">Tap to upload or drag and drop</span>
          <span className="text-xs text-muted">
            JPG, PNG or WebP up to 5 MB · MP4 or WebM up to 50 MB
          </span>
        </label>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-border bg-white">
          {preview?.kind === "image" && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={preview.url} alt="Selected hostel preview" className="aspect-video w-full object-cover" />
          )}
          {preview?.kind === "video" && (
            <video src={preview.url} controls className="aspect-video w-full bg-ink-950 object-contain" />
          )}

          <div className="flex items-center gap-3 p-3">
            {!preview && <FileWarning className="size-5 shrink-0 text-danger-500" aria-hidden />}
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{value.name}</p>
              <p className="text-xs text-muted">{formatFileSize(value.size)}</p>
            </div>
            <button
              type="button"
              onClick={() => selectFile(null)}
              aria-label="Remove file"
              className="grid size-9 place-items-center rounded-full text-ink-500 transition hover:bg-danger-50 hover:text-danger-700"
            >
              <X className="size-5" />
            </button>
          </div>
        </div>
      )}

      <FieldMessage id={messageId} error={error} />
    </div>
  );
}
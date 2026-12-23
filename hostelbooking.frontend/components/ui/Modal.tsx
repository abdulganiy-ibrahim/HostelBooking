"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";

interface ModalProps {
    open: boolean;
    onClose: () => void;
    title: string;
    description?: string;
    dismissible?: boolean; // false while something is in progress
    children: ReactNode;
}

export function Modal({ open, onClose, title, description, dismissible = true, children }: ModalProps) {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const titleId = useId();

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;
        if (open && !dialog.open) dialog.showModal();
        if (!open && dialog.open) dialog.close();
    }, [open]);

    return (
        <dialog
            ref={dialogRef}
            aria-labelledby={titleId}
            onClose={onClose}
            onCancel={(event) => {
                if (!dismissible) event.preventDefault(); // blocks Escape
            }}
            onClick={(event) => {
                // The inner panel fills the dialog, so a click on the dialog itself is a backdrop click
                if (dismissible && event.target === event.currentTarget) onClose();
            }}
            className="m-0 mt-auto w-full max-w-full rounded-t-3xl bg-white p-0 text-foreground shadow-lift backdrop:bg-ink-950/50 backdrop:backdrop-blur-sm sm:m-auto sm:max-w-md sm:rounded-3xl"
        >
            <div className="p-6 sm:p-8">
                <h2 id={titleId} className="text-xl font-bold">
                    {title}
                </h2>
                {description && <p className="mt-1.5 text-sm text-muted">{description}</p>}
                <div className="mt-6">{children}</div>
            </div>
        </dialog>
    );
}
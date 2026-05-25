"use client";

import { useEffect, useCallback, type ReactNode } from "react";
import { createPortal } from "react-dom";

type VideoModalProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  label: string;
  children: ReactNode;
};

export function VideoModal({ open, onClose, title, label, children }: VideoModalProps) {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose],
  );

  useEffect(() => {
    if (!open) return;
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [open, handleKeyDown]);

  if (!open) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[9999] grid place-items-center bg-slate-950/90 px-4 backdrop-blur"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        className="w-full max-w-5xl rounded-[2rem] border border-white/10 bg-slate-950 p-4 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between gap-4 px-2">
          <div>
            <p className="text-sm text-cyan-300">{label}</p>
            <h3 className="text-xl font-semibold text-white">{title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-white/15 px-4 py-2 text-sm text-white transition hover:bg-white/10"
            aria-label="关闭视频"
          >
            关闭
          </button>
        </div>
        {children}
      </div>
    </div>,
    document.body,
  );
}

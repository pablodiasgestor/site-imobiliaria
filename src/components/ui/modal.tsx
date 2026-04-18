"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

interface ModalProps {
  open: boolean;
  title?: string;
  description?: string;
  onClose: () => void;
  children: ReactNode;
}

export function Modal({ open, title, description, onClose, children }: ModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/40 px-4 backdrop-blur-sm">
      <div className="w-full max-w-2xl rounded-[28px] border border-stone/50 bg-warm p-6 shadow-subtle">
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            {title ? <h3 className="text-3xl text-charcoal">{title}</h3> : null}
            {description ? <p className="mt-2 text-sm leading-6 text-graphite">{description}</p> : null}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-stone/50 px-3 py-1 text-sm text-graphite transition hover:border-charcoal hover:text-charcoal"
          >
            Fechar
          </button>
        </div>

        <div className={cn("text-sm text-charcoal")}>{children}</div>
      </div>
    </div>
  );
}
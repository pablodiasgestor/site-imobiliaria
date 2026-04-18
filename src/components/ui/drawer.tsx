"use client";

import { ReactNode } from "react";

interface DrawerProps {
  open: boolean;
  title?: string;
  onClose: () => void;
  children: ReactNode;
}

export function Drawer({ open, title, onClose, children }: DrawerProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-charcoal/35 backdrop-blur-sm lg:hidden">
      <div className="ml-auto flex h-full w-full max-w-sm flex-col bg-warm shadow-subtle">
        <div className="flex items-center justify-between border-b border-stone/50 px-5 py-4">
          <h3 className="text-2xl text-charcoal">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-stone/50 px-3 py-1 text-sm text-graphite"
          >
            Fechar
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">{children}</div>
      </div>
    </div>
  );
}
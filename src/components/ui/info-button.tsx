"use client";

import { useDemo } from "@/features/cart/demo-provider";
import type { ReactNode } from "react";

export function InfoButton({
  title,
  description,
  children,
  className = "text-link",
}: {
  title: string;
  description: string;
  children: ReactNode;
  className?: string;
}) {
  const { openPanel } = useDemo();
  return (
    <button
      className={className}
      type="button"
      aria-haspopup="dialog"
      onClick={() => openPanel({ title, description })}
    >
      {children}
    </button>
  );
}

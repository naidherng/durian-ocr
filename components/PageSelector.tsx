"use client";

import { useState } from "react";

interface PageSelectorProps {
  onPagesChange: (pages: number[] | null) => void;
  disabled?: boolean;
}

export default function PageSelector({ onPagesChange, disabled }: PageSelectorProps) {
  const [input, setInput] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleChange = (value: string) => {
    setInput(value);
    setError(null);

    if (!value.trim()) {
      onPagesChange(null);
      return;
    }

    const parts = value.split(",");
    const pages: number[] = [];
    for (const part of parts) {
      const trimmed = part.trim();
      if (!trimmed) continue;

      if (trimmed.includes("-")) {
        const [startStr, endStr] = trimmed.split("-");
        const start = parseInt(startStr, 10);
        const end = parseInt(endStr, 10);
        if (isNaN(start) || isNaN(end) || start < 1 || end < start) {
          setError("รูปแบบเลขหน้าไม่ถูกต้อง");
          onPagesChange(null);
          return;
        }
        for (let i = start; i <= end; i++) pages.push(i);
      } else {
        const num = parseInt(trimmed, 10);
        if (isNaN(num) || num < 1) {
          setError("รูปแบบเลขหน้าไม่ถูกต้อง");
          onPagesChange(null);
          return;
        }
        pages.push(num);
      }
    }

    if (pages.length === 0) {
      onPagesChange(null);
      return;
    }

    const uniquePages = [...new Set(pages)].sort((a, b) => a - b);
    onPagesChange(uniquePages);
  };

  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-medium text-durian-800">
        เลขหน้า PDF (ไม่ระบุ = ทุกหน้า)
      </label>
      <input
        type="text"
        value={input}
        onChange={(e) => handleChange(e.target.value)}
        disabled={disabled}
        placeholder="เช่น 1,3,5-8"
        className="rounded-lg border border-durian-400/40 bg-white/80 px-3 py-2 text-sm text-durian-900 placeholder:text-durian-500/60 focus:border-durian-500 focus:ring-2 focus:ring-durian-300/30 focus:outline-none disabled:opacity-50"
      />
      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
}

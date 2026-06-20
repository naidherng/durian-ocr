"use client";

import Image from "next/image";
import { useMemo } from "react";

interface FilePreviewProps {
  file: File;
  onRemove: () => void;
}

export default function FilePreview({ file, onRemove }: FilePreviewProps) {
  const isPdf = file.type === "application/pdf";

  const thumbnailUrl = useMemo(() => {
    if (isPdf) return null;
    return URL.createObjectURL(file);
  }, [file, isPdf]);

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  return (
    <div className="flex items-center gap-4 rounded-xl bg-white/80 border border-durian-300/40 px-4 py-3 shadow-sm">
      <div className="relative flex h-16 w-16 flex-shrink-0 items-center justify-center overflow-hidden rounded-lg bg-durian-100">
        {isPdf ? (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            viewBox="0 0 24 24"
            className="h-10 w-10 text-durian-700"
          >
            <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6zm-1 2l5 5h-5V4zM6 20V4h5v7h7v9H6z" />
            <text x="7" y="16" fontSize="5" fontWeight="bold" fill="currentColor">
              PDF
            </text>
          </svg>
        ) : thumbnailUrl ? (
          <Image
            src={thumbnailUrl}
            alt="preview"
            fill
            unoptimized
            className="object-cover"
          />
        ) : null}
      </div>

      <div className="flex flex-1 flex-col min-w-0">
        <p className="truncate text-sm font-semibold text-durian-900">
          {file.name}
        </p>
        <p className="text-xs text-durian-600">
          {isPdf ? "PDF" : file.type === "image/jpeg" ? "JPEG" : "PNG"} &middot;{" "}
          {formatSize(file.size)}
        </p>
      </div>

      <button
        onClick={onRemove}
        className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full text-durian-500 transition-colors hover:bg-durian-200 hover:text-durian-800"
        title="ลบไฟล์"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
          className="h-5 w-5"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>
    </div>
  );
}

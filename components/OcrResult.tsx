"use client";

import { useState } from "react";

interface OcrResultProps {
  text: string;
}

export default function OcrResult({ text }: OcrResultProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "ocr-result.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-durian-900">ผลลัพธ์</h2>
        <div className="flex gap-2">
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 rounded-lg bg-durian-600 px-3 py-1.5 text-sm font-medium text-white transition-colors hover:bg-durian-700"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="h-4 w-4"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d={
                  copied
                    ? "M4.5 12.75l6 6 9-13.5"
                    : "M15.666 3.888A2.25 2.25 0 0013.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a.75.75 0 01-.75.75H9.75a.75.75 0 01-.75-.75v0c0-.212.03-.418.084-.612m7.332 0c.446.16.852.396 1.2.704M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                }
              />
            </svg>
            {copied ? "คัดลอกแล้ว" : "คัดลอก"}
          </button>
          <button
            onClick={handleDownload}
            className="flex items-center gap-1.5 rounded-lg bg-durian-300 px-3 py-1.5 text-sm font-medium text-durian-900 transition-colors hover:bg-durian-400"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="h-4 w-4"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3"
              />
            </svg>
            ดาวน์โหลด .txt
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-durian-300/40 bg-white/90 shadow-sm">
        <pre className="max-h-[60vh] overflow-auto whitespace-pre-wrap break-words p-4 text-sm leading-relaxed text-durian-900 font-mono">
          {text}
        </pre>
      </div>
    </div>
  );
}

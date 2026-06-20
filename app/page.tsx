"use client";

import { useState } from "react";
import Header from "@/components/Header";
import DropZone from "@/components/DropZone";
import FilePreview from "@/components/FilePreview";
import PageSelector from "@/components/PageSelector";
import OcrResult from "@/components/OcrResult";

type OcrState = "idle" | "loading" | "success" | "error";

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [pages, setPages] = useState<number[] | null>(null);
  const [state, setState] = useState<OcrState>("idle");
  const [result, setResult] = useState<string>("");
  const [errorMsg, setErrorMsg] = useState<string>("");

  const isPdf = file?.type === "application/pdf";

  const handleSubmit = async () => {
    if (!file) return;

    setState("loading");
    setResult("");
    setErrorMsg("");

    try {
      const formData = new FormData();
      formData.append("file", file);
      if (pages && isPdf) {
        formData.append("pages", JSON.stringify(pages));
      }

      const res = await fetch("/api/ocr", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        setState("error");
        setErrorMsg(data.error || "เกิดข้อผิดพลาดที่ไม่ทราบสาเหตุ");
        return;
      }

      if (data.text) {
        setState("success");
        setResult(data.text);
      } else {
        setState("error");
        setErrorMsg("ไม่พบข้อความในไฟล์");
      }
    } catch {
      setState("error");
      setErrorMsg("ไม่สามารถเชื่อมต่อกับเซิร์ฟเวอร์ได้");
    }
  };

  const handleReset = () => {
    setFile(null);
    setPages(null);
    setState("idle");
    setResult("");
    setErrorMsg("");
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-8 px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Left: Upload Section */}
          <div className="flex flex-col gap-5">
            <div className="rounded-2xl border border-durian-300/30 bg-white/60 p-5 shadow-sm backdrop-blur-sm">
              <h2 className="mb-4 text-lg font-bold text-durian-900">
                อัปโหลดไฟล์
              </h2>

              {!file ? (
                <DropZone
                  onFileSelect={(f) => {
                    setFile(f);
                    setPages(null);
                    setState("idle");
                    setResult("");
                    setErrorMsg("");
                  }}
                  disabled={state === "loading"}
                />
              ) : (
                <div className="flex flex-col gap-4">
                  <FilePreview
                    file={file}
                    onRemove={() => {
                      setFile(null);
                      setPages(null);
                      setState("idle");
                      setResult("");
                      setErrorMsg("");
                    }}
                  />

                  {isPdf && (
                    <PageSelector
                      onPagesChange={setPages}
                      disabled={state === "loading"}
                    />
                  )}

                  <div className="flex gap-3">
                    <button
                      onClick={handleSubmit}
                      disabled={state === "loading"}
                      className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-durian-700 px-6 py-3 font-semibold text-white transition-all hover:bg-durian-800 hover:shadow-lg active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {state === "loading" ? (
                        <>
                          <svg
                            className="h-5 w-5 animate-spin-slow"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                          >
                            <circle
                              className="opacity-25"
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="4"
                            />
                            <path
                              className="opacity-75"
                              fill="currentColor"
                              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                            />
                          </svg>
                          กำลังสกัดข้อความ...
                        </>
                      ) : (
                        <>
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
                              d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m5.231 13.481L15 17.25m-4.5-15H5.625c-.621 0-1.125.504-1.125 1.125v16.5c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9zm3.75 11.625a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z"
                            />
                          </svg>
                          สกัดข้อความ
                        </>
                      )}
                    </button>

                    {state !== "loading" && (
                      <button
                        onClick={handleReset}
                        className="rounded-xl border border-durian-400/40 bg-white/80 px-4 py-3 font-medium text-durian-700 transition-colors hover:bg-durian-100"
                      >
                        ล้าง
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right: Result Section */}
          <div className="flex flex-col gap-5">
            <div className="rounded-2xl border border-durian-300/30 bg-white/60 p-5 shadow-sm backdrop-blur-sm">
              {state === "idle" && !result && (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1}
                    stroke="currentColor"
                    className="mb-4 h-16 w-16 text-durian-400/60"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h8.25m-8.25 0H5.625c-.621 0-1.125-.504-1.125-1.125V6.375c0-.621.504-1.125 1.125-1.125h4.5m4.5 0h4.5c.621 0 1.125.504 1.125 1.125v9.75"
                    />
                  </svg>
                  <p className="text-base font-medium text-durian-600/70">
                    ผลลัพธ์จะแสดงที่นี่
                  </p>
                  <p className="mt-1 text-sm text-durian-500/60">
                    อัปโหลดไฟล์แล้วกด &ldquo;สกัดข้อความ&rdquo;
                  </p>
                </div>
              )}

              {state === "loading" && (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-durian-200">
                    <svg
                      className="h-8 w-8 animate-spin-slow text-durian-700"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                      />
                    </svg>
                  </div>
                  <p className="text-base font-medium text-durian-700 animate-pulse-soft">
                    กำลังประมวลผล...
                  </p>
                  <p className="mt-1 text-sm text-durian-500">
                    อาจใช้เวลาสักครู่
                  </p>
                </div>
              )}

              {state === "error" && (
                <div className="flex flex-col items-center justify-center py-10 text-center">
                  <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-red-100">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={2}
                      stroke="currentColor"
                      className="h-7 w-7 text-red-600"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z"
                      />
                    </svg>
                  </div>
                  <p className="text-base font-semibold text-red-700">
                    เกิดข้อผิดพลาด
                  </p>
                  <p className="mt-1 text-sm text-red-600">{errorMsg}</p>
                  <button
                    onClick={handleSubmit}
                    className="mt-4 rounded-lg bg-durian-700 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-durian-800"
                  >
                    ลองอีกครั้ง
                  </button>
                </div>
              )}

              {state === "success" && result && (
                <OcrResult text={result} />
              )}
            </div>
          </div>
        </div>
      </main>

      <footer className="mt-auto border-t border-durian-300/30 bg-white/40 py-4 text-center text-xs text-durian-600">
        ขับเคลื่อนด้วย Typhoon OCR &middot; สร้างด้วย Next.js + Tailwind CSS
      </footer>
    </div>
  );
}

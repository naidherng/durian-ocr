import { NextRequest, NextResponse } from "next/server";

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "application/pdf"];

export async function POST(request: NextRequest) {
  const apiKey = process.env.TYPHOON_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "API key ยังไม่ถูกกำหนด กรุณาตั้งค่า TYPHOON_API_KEY ใน .env.local" },
      { status: 500 }
    );
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;
    const pagesStr = formData.get("pages") as string | null;

    if (!file) {
      return NextResponse.json({ error: "กรุณาเลือกไฟล์" }, { status: 400 });
    }

    if (!ALLOWED_TYPES.includes(file.type)) {
      return NextResponse.json(
        { error: "รองรับเฉพาะไฟล์ JPEG, PNG และ PDF เท่านั้น" },
        { status: 400 }
      );
    }

    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { error: "ขนาดไฟล์เกิน 5 MB" },
        { status: 400 }
      );
    }

    const apiFormData = new FormData();
    apiFormData.append("file", file);
    apiFormData.append("model", "typhoon-ocr");
    apiFormData.append("task_type", "default");
    apiFormData.append("max_tokens", "16384");
    apiFormData.append("temperature", "0.1");
    apiFormData.append("top_p", "0.6");
    apiFormData.append("repetition_penalty", "1.2");

    if (pagesStr) {
      try {
        const pages = JSON.parse(pagesStr);
        if (Array.isArray(pages) && pages.length > 0) {
          apiFormData.append("pages", JSON.stringify(pages));
        }
      } catch {
        return NextResponse.json(
          { error: "รูปแบบเลขหน้าไม่ถูกต้อง" },
          { status: 400 }
        );
      }
    }

    const response = await fetch("https://api.opentyphoon.ai/v1/ocr", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
      },
      body: apiFormData,
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Typhoon API error:", response.status, errorText);
      return NextResponse.json(
        { error: `เกิดข้อผิดพลาดจาก API: ${response.status}` },
        { status: response.status }
      );
    }

    const result = await response.json();

    const extractedTexts: string[] = [];
    for (const pageResult of result.results || []) {
      if (pageResult.success && pageResult.message) {
        let content = pageResult.message.choices[0].message.content;
        try {
          const parsedContent = JSON.parse(content);
          content = parsedContent.natural_text || content;
        } catch {
          // Use content as-is if not JSON
        }
        extractedTexts.push(content);
      } else if (!pageResult.success) {
        console.error(
          `Error processing ${pageResult.filename || "unknown"}: ${pageResult.error || "Unknown error"}`
        );
      }
    }

    return NextResponse.json({
      text: extractedTexts.join("\n"),
      pages: result.results?.length || 0,
    });
  } catch (error) {
    console.error("OCR API error:", error);
    return NextResponse.json(
      { error: "เกิดข้อผิดพลาดภายในเซิร์ฟเวอร์" },
      { status: 500 }
    );
  }
}

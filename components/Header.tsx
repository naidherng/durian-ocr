export default function Header() {
  return (
    <header className="bg-durian-800 text-durian-50 shadow-lg">
      <div className="mx-auto max-w-6xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-durian-300 text-durian-900 text-xl">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-6 w-6"
            >
              <path d="M12 2C9.5 2 7.5 3 6 4.5 4 3.5 2 4 1 5.5c-1 1.5-.5 3.5.5 5C1 12 1 14 2 15.5 3 17 5 18 7 18c1 1.5 3 2 5 2s4-.5 5-2c2 0 4-1 5-2.5 1-1.5 1-3.5.5-5 1-1.5 1.5-3.5.5-5C22 4 20 3.5 18 4.5 16.5 3 14.5 2 12 2z" />
              <circle
                cx="9"
                cy="10"
                r="1.5"
                fill="currentColor"
                opacity="0.6"
              />
              <circle
                cx="15"
                cy="10"
                r="1.5"
                fill="currentColor"
                opacity="0.6"
              />
              <circle
                cx="12"
                cy="14"
                r="1.5"
                fill="currentColor"
                opacity="0.6"
              />
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-bold sm:text-2xl">Durian OCR</h1>
            <p className="text-sm text-durian-200">
              สกัดข้อความจากรูปภาพและ PDF
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}

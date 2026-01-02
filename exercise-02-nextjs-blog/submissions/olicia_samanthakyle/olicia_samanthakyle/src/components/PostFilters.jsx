"use client";

import { useEffect, useRef, useState } from "react";

export default function PostFilters({ query, setQuery, tag, setTag, tags }) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    function onMouseDown(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) setIsOpen(false);
    }
    function onKeyDown(e) {
      if (e.key === "Escape") setIsOpen(false);
    }

    document.addEventListener("mousedown", onMouseDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  function handleSelect(nextTag) {
    setTag(nextTag);
    setIsOpen(false);
  }

  return (
    <div className="mx-auto mt-6 flex max-w-5xl items-center gap-4 rounded-xl">
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search..."
        className="w-full rounded-md bg-neutral-100 px-6 py-4 text-lg font-semibold outline-none placeholder:text-neutral-700"
      />

      <div className="relative z-50" ref={menuRef}>
        <button
          type="button"
          onClick={() => setIsOpen((p) => !p)}
          className="flex items-center justify-center rounded-md border border-neutral-400 bg-white px-3 py-3"
          aria-haspopup="menu"
          aria-expanded={isOpen}
          aria-label="Filter by tag"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" className="text-blue-900">
            <path
              fill="currentColor"
              d="M10 6h10v2H10V6M4 7a2 2 0 1 1 4 0a2 2 0 0 1-4 0m6 9h10v2H10v-2M4 17a2 2 0 1 1 4 0a2 2 0 0 1-4 0m8-6h8v2h-8v-2M4 12a2 2 0 1 1 4 0a2 2 0 0 1-4 0"
            />
          </svg>
        </button>

        {isOpen && (
          <div
            role="menu"
            className="absolute right-0 top-full z-50 mt-2 w-64 overflow-hidden border border-neutral-300 bg-white shadow-md"
          >
            <div className="px-4 py-3 text-sm font-semibold text-neutral-700">
              Filter by tag
            </div>

            <div className="max-h-60 overflow-y-auto py-1">
              {tags.map((t) => (
                <button
                  key={t}
                  type="button"
                  role="menuitem"
                  onClick={() => handleSelect(t)}
                  className={`w-full px-4 py-2 text-left text-sm hover:bg-neutral-100 ${
                    tag === t ? "bg-neutral-100 font-semibold" : ""
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

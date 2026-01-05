"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();

  const isBlog = pathname === "/" || pathname.startsWith("/posts");
  const isAbout = pathname.startsWith("/about");

  const baseBtn =
  "px-8 py-3 font-semibold border border-neutral-300 bg-neutral-100 shadow-sm";
const activeBtn =
  "bg-blue-500 border-blue-900 text-blue-900 shadow-[6px_6px_0px_rgba(0,0,0,0.25)]";

  return (
    <header className="w-full border-b border-neutral-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <Link
          href="/"
          className="text-4xl font-extrabold tracking-wide text-blue-900 hover:opacity-90"
        >
          THE CASUAL ARCHIVE
        </Link>

        <nav className="flex gap-4">
          <Link className={`${baseBtn} ${isBlog ? activeBtn : ""}`} href="/">
            Blog
          </Link>
          <Link className={`${baseBtn} ${isAbout ? activeBtn : ""}`} href="/about">
            About
          </Link>
        </nav>
      </div>
    </header>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/community", label: "커뮤니티" },
  { href: "/store", label: "스토어" },
  { href: "/about", label: "소개" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-amber-100">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <span className="text-2xl">☕</span>
          <span className="font-bold text-amber-900 text-lg tracking-tight group-hover:text-amber-700 transition-colors">
            Min&apos;s Coffee in Aus
          </span>
        </Link>
        <div className="flex gap-1">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                pathname === href
                  ? "bg-amber-800 text-white"
                  : "text-gray-600 hover:bg-amber-50 hover:text-amber-800"
              }`}
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}

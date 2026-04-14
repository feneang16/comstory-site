 "use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

const menuItems = [
  { label: "首頁", href: "/" },
  { label: "解決方案", href: "/solutions" },
  { label: "產業應用", href: "/industries" },
  { label: "成功案例", href: "/cases" },
  { label: "關於我們", href: "/about" },
  { label: "聯絡我們", href: "/contact" },
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-800 bg-[#0f172a]/95 backdrop-blur">
      <Container className="flex items-center justify-between py-4">
        <Link
          href="/"
          className="text-base font-semibold tracking-wide text-white"
        >
          資治資訊
        </Link>

        <nav className="hidden items-center gap-6 text-sm text-gray-300 md:flex">
          {menuItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-2 py-1 transition-all duration-200 hover:bg-gray-800/60 hover:text-blue-400"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Button
          type="button"
          aria-label="Open menu"
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((prev) => !prev)}
          variant="secondary"
          size="sm"
          className="md:hidden"
        >
          ☰
        </Button>
      </Container>

      {isMenuOpen && (
        <nav className="border-t border-gray-800 bg-[#0f172a] px-6 py-3 md:hidden">
          <Container className="flex flex-col gap-2 px-0 lg:px-0">
            {menuItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className="rounded-md px-2 py-2 text-sm text-gray-300 transition-all duration-200 hover:bg-gray-800 hover:text-blue-400"
              >
                {item.label}
              </Link>
            ))}
          </Container>
        </nav>
      )}
    </header>
  );
}

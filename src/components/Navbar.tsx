"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faXmark } from "@fortawesome/free-solid-svg-icons";

const navItems = [
  { href: "/", label: "首頁" },
  { href: "/menu", label: "菜單" },
  { href: "/about", label: "關於" },
  { href: "/gallery", label: "畫廊" },
  { href: "/reservations", label: "訂位" },
  { href: "/contact", label: "聯絡" },
];

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-amber-500/20 bg-[#0B0F14]/90 backdrop-blur-xl">
      <nav className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        <Link href="/" className="font-heading text-2xl text-white">
          Ember <span className="text-amber-400">&</span> Oak
        </Link>

        <button
          type="button"
          className="rounded-md border border-white/15 px-3 py-2 text-white md:hidden"
          aria-label="切換導覽選單"
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <FontAwesomeIcon icon={isOpen ? faXmark : faBars} />
        </button>

        <ul className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => {
            const isActive = pathname === item.href;

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`text-sm uppercase tracking-[0.18em] transition-colors duration-300 ${
                    isActive
                      ? "text-amber-300"
                      : "text-white/80 hover:text-amber-200"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {isOpen ? (
        <ul className="border-t border-amber-500/20 bg-[#0B0F14] px-6 py-4 md:hidden">
          {navItems.map((item) => {
            const isActive = pathname === item.href;

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`block py-3 text-sm uppercase tracking-[0.16em] ${
                    isActive ? "text-amber-300" : "text-white/85"
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      ) : null}
    </header>
  );
}

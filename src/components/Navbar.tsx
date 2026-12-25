"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/about", label: "About" },
  { href: "/work", label: "Work" },
  { href: "/writing", label: "Writing" },
  { href: "/speaking", label: "Speaking" },
  { href: "/now", label: "Now" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <nav
      aria-label="Main"
      className="wrap flex flex-wrap items-center justify-between gap-x-8 py-4 md:py-5"
    >
      <Link
        href="/"
        onClick={() => setIsOpen(false)}
        className="py-2.5 text-xl font-bold hover:text-accent"
      >
        Mark Woods
      </Link>

      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-controls="main-menu"
        className="cursor-pointer py-2.5 font-semibold text-accent md:hidden"
      >
        {isOpen ? "Close" : "Menu"}
      </button>

      <div
        id="main-menu"
        className={`${isOpen ? "flex" : "hidden"} w-full flex-col pb-4 md:flex md:w-auto md:flex-row md:gap-7 md:pb-0`}
      >
        {links.map((link) => {
          const current = pathname === link.href || pathname.startsWith(`${link.href}/`);
          return (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              aria-current={current ? "page" : undefined}
              className={`py-2.5 text-xl underline-offset-[0.3em] hover:text-accent md:text-[17px] ${
                current ? "text-accent underline decoration-2" : ""
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

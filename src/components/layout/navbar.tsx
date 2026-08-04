"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/about", label: "About" },
  { href: "/#segments", label: "Products" },
  { href: "/#segments", label: "Focus Areas" },
  { href: "/#ingredients", label: "Ingredients" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b border-[#0c102c]/10 bg-[#fbfaf8] transition-shadow duration-300",
        isScrolled && "shadow-[0_8px_24px_rgba(12,16,44,0.06)]"
      )}
    >
      <div className="mx-auto max-w-[1416px] px-6 sm:px-10 xl:px-0">
        <div className="flex h-[88px] items-center justify-between md:h-[110px]">
          <Link
            href="/"
            className="flex items-center gap-3 text-[#0c102c]"
          >
            <span className="font-sans text-[1.35rem] font-semibold tracking-[-0.12em]">
              INVAR
            </span>
            <span className="hidden h-6 w-px bg-[#0c102c]/20 sm:block" />
            <span className="hidden max-w-[190px] text-[12px] leading-tight tracking-[0.01em] text-[#0c102c]/75 sm:block">
              Invar Pharmaceutical Pvt Ltd
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-9">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-[13px] uppercase tracking-[0.14em] text-[#0c102c]/75 transition-colors hover:text-[#0c102c]"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="rounded-full bg-[#cbdabf] px-6 py-3 text-[13px] font-medium text-[#0c102c] transition-colors hover:bg-[#b9ccaa]"
            >
              Contact us
            </Link>
          </div>

          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild className="md:hidden">
              <button
                aria-label="Open menu"
                className="rounded-full p-2 text-[#0c102c] hover:bg-[#0c102c]/5"
              >
                <Menu className="h-6 w-6" />
              </button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[300px] border-[#0c102c]/10 bg-[#fbfaf8]"
            >
              <SheetTitle className="sr-only">Navigation</SheetTitle>
              <div className="flex flex-col gap-8 mt-10 px-2">
                <Link
                  href="/"
                  className="font-sans text-2xl font-semibold tracking-[-0.12em] text-[#0c102c]"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  invar
                </Link>
                <nav className="flex flex-col gap-5">
                  {navLinks.map((link) => (
                    <Link
                      key={link.label}
                      href={link.href}
                      className="font-[family-name:var(--font-invar-serif)] text-xl text-[#0c102c]/85 hover:text-[#0c102c]"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
                <Link
                  href="/contact"
                  className="rounded-full bg-[#cbdabf] px-6 py-3 text-center text-sm font-medium text-[#0c102c]"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Contact us
                </Link>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}

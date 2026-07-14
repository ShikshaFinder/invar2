"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/#segments", label: "Products" },
  { href: "/#science", label: "Our Approach" },
  { href: "/about", label: "About" },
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
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-[#F7F4EC]/90 backdrop-blur-sm",
        isScrolled && "border-b border-[#22302B]/10"
      )}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex h-16 md:h-20 items-center justify-between">
          <Link
            href="/"
            className="font-[family-name:var(--font-invar-serif)] text-2xl md:text-[1.7rem] tracking-tight text-[#22302B]"
          >
            invar
            <span className="align-super text-[0.55em] text-[#6F8A68] ml-0.5">
              pharma
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-9">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[13px] uppercase tracking-[0.14em] text-[#22302B]/70 hover:text-[#22302B] transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="rounded-full bg-[#CBDABF] px-6 py-2.5 text-[13px] font-medium uppercase tracking-[0.12em] text-[#22302B] transition-colors hover:bg-[#BCCFAD]"
            >
              Contact us
            </Link>
          </div>

          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild className="md:hidden">
              <button
                aria-label="Open menu"
                className="rounded-full p-2 text-[#22302B] hover:bg-[#22302B]/5"
              >
                <Menu className="h-6 w-6" />
              </button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[300px] bg-[#F7F4EC] border-[#22302B]/10"
            >
              <SheetTitle className="sr-only">Navigation</SheetTitle>
              <div className="flex flex-col gap-8 mt-10 px-2">
                <Link
                  href="/"
                  className="font-[family-name:var(--font-invar-serif)] text-3xl text-[#22302B]"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  invar
                </Link>
                <nav className="flex flex-col gap-5">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="font-[family-name:var(--font-invar-serif)] text-xl text-[#22302B]/85 hover:text-[#22302B]"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
                <Link
                  href="/contact"
                  className="rounded-full bg-[#CBDABF] px-6 py-3 text-center text-sm font-medium uppercase tracking-[0.12em] text-[#22302B]"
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

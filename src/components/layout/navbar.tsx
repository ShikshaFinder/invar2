"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/csr", label: "For CSR Teams" },
  { href: "/restaurants", label: "For Food Partners" },
  { href: "/partners", label: "Our Partners" },
  { href: "/#impact", label: "Our Impact" },
  { href: "/about", label: "About Trust" },
  { href: "/signup?role=CSR&next=/dashboard/csr/setup", label: "Get Started" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-white/95 backdrop-blur-sm border-b border-border shadow-sm"
          : "bg-white/80 backdrop-blur-sm"
      )}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 md:h-20 items-center justify-between">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <Link
              href="/"
              className="flex items-center space-x-2 text-xl md:text-2xl font-bold text-[var(--bhamasha-primary-vibrant)] hover:text-[var(--bhamasha-primary-deep)] transition-colors"
            >
              <span>Bhamasha Trust</span>
            </Link>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6 lg:gap-8">
            {navLinks.map((link) => (
              <motion.div
                key={link.href}
                whileHover={{ y: -1 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
              >
                <Link
                  href={link.href}
                  className="relative text-sm font-medium text-foreground/80 hover:text-foreground transition-colors group"
                >
                  {link.label}
                  <motion.div
                    className="absolute bottom-0 left-0 h-0.5 bg-[var(--bhamasha-primary-vibrant)]"
                    initial={{ width: 0 }}
                    whileHover={{ width: "100%" }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                  />
                </Link>
              </motion.div>
            ))}
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
            >
              <Button
                asChild
                variant="outline"
                className="border-[var(--bhamasha-accent-vibrant)] text-[var(--bhamasha-accent-vibrant)] hover:bg-[var(--bhamasha-accent-soft)] font-semibold"
              >
                <Link href="/signup?role=RESTAURANT&next=/dashboard/restaurant/setup">
                  Food Partner Signup
                </Link>
              </Button>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
            >
              <Button
                asChild
                className="bg-gradient-to-r from-[var(--bhamasha-primary-vibrant)] to-[var(--bhamasha-blue)] hover:from-[var(--bhamasha-primary-deep)] hover:to-[var(--bhamasha-blue)] text-white shadow-lg"
              >
                <Link href="/signup?role=CSR&next=/dashboard/csr/setup">
                  CSR Signup
                </Link>
              </Button>
            </motion.div>
          </div>

          {/* Mobile Menu Button */}
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild className="md:hidden">
              <motion.div
                whileTap={{ scale: 0.9 }}
              >
                <Button variant="ghost" size="icon">
                  <AnimatePresence mode="wait">
                    {isMobileMenuOpen ? (
                      <motion.div
                        key="close"
                        initial={{ rotate: -45, opacity: 0 }}
                        animate={{ rotate: 0, opacity: 1 }}
                        exit={{ rotate: 45, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                      >
                        <X className="h-6 w-6" />
                      </motion.div>
                    ) : (
                      <motion.div
                        key="menu"
                        initial={{ rotate: 45, opacity: 0 }}
                        animate={{ rotate: 0, opacity: 1 }}
                        exit={{ rotate: -45, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                      >
                        <Menu className="h-6 w-6" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                  <span className="sr-only">Open menu</span>
                </Button>
              </motion.div>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <motion.div
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="flex flex-col gap-6 mt-8"
              >
                <Link
                  href="/"
                  className="text-2xl font-bold text-[var(--bhamasha-primary-vibrant)]"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Bhamasha Trust
                </Link>
                <nav className="flex flex-col gap-4">
                  {navLinks.map((link, index) => (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.15, duration: 0.4, ease: "easeInOut" }}
                    >
                      <Link
                        href={link.href}
                        className="text-lg font-medium text-foreground hover:text-[var(--bhamasha-primary-vibrant)] transition-colors"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {link.label}
                      </Link>
                    </motion.div>
                  ))}
                </nav>
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.4, ease: "easeInOut" }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex flex-col gap-3"
                >
                  <Button
                    asChild
                    variant="outline"
                    className="border-[var(--bhamasha-accent-vibrant)] text-[var(--bhamasha-accent-vibrant)] hover:bg-[var(--bhamasha-accent-soft)] font-semibold w-full"
                  >
                    <Link
                      href="/signup?role=RESTAURANT&next=/dashboard/restaurant/setup"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Food Partner Signup
                    </Link>
                  </Button>
                  <Button
                    asChild
                    className="bg-gradient-to-r from-[var(--bhamasha-primary-vibrant)] to-[var(--bhamasha-blue)] hover:from-[var(--bhamasha-primary-deep)] hover:to-[var(--bhamasha-blue)] text-white w-full shadow-lg"
                  >
                    <Link
                      href="/signup?role=CSR&next=/dashboard/csr/setup"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      CSR Signup
                    </Link>
                  </Button>
                </motion.div>
              </motion.div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}


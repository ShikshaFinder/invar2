import Link from "next/link";

const footerLinks = [
  { href: "/#segments", label: "Products" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="bg-[#22302B] text-[#F7F4EC]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 md:py-20">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-10">
          <div className="max-w-md space-y-4">
            <p className="font-[family-name:var(--font-invar-serif)] text-3xl tracking-tight">
              invar
              <span className="align-super text-[0.55em] text-[#CBDABF] ml-0.5">
                pharma
              </span>
            </p>
            <p className="text-sm leading-relaxed text-[#F7F4EC]/65">
              Invar Pharmaceutical Pvt Ltd. Innovating nutritional support for
              specialized health: science-based protein nutrition for cardiac
              care, diabetic management, and pregnancy.
            </p>
          </div>
          <nav className="flex gap-8">
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[13px] uppercase tracking-[0.14em] text-[#F7F4EC]/70 hover:text-[#F7F4EC] transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="mt-14 border-t border-[#F7F4EC]/15 pt-6 flex flex-col sm:flex-row justify-between gap-3">
          <p className="text-xs text-[#F7F4EC]/50">
            © {new Date().getFullYear()} Invar Pharmaceutical Pvt Ltd. All
            rights reserved.
          </p>
          <p className="text-xs text-[#F7F4EC]/50">
            Directors: Dhaval Dalwadi, Mahendra Patel
          </p>
        </div>
      </div>
    </footer>
  );
}

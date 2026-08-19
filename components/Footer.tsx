"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Footer() {
  const pathname = usePathname();
  if (pathname === "/") return null;

  return (
    <footer className="border-t border-black/10 bg-bone">
      <div className="shell flex flex-col gap-5 py-10 text-sm sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-serif text-2xl">CROWN &amp; CLAY</p>
          <p className="mt-1 text-ink/55">Naresh Nayak</p>
        </div>
        <div className="flex flex-wrap gap-5 text-ink/65">
          <Link href="/services" className="hover:text-clay">Services</Link>
          <Link href="/contact" className="hover:text-clay">Contact</Link>
          <a href="mailto:banothbanothsathish@gmail.com" className="hover:text-clay">banothbanothsathish@gmail.com</a>
        </div>
      </div>
    </footer>
  );
}

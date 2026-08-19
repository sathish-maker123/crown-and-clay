"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links=[{href:"/services",label:"Services"},{href:"/#studio",label:"Studio"},{href:"/contact",label:"Contact"}];

export default function Header(){
  const pathname=usePathname();
  const [open,setOpen]=useState(false);
  if(pathname === "/") return null;
  return <header className="absolute z-50 w-full bg-ink/90 text-bone backdrop-blur-sm"><div className="shell flex h-24 items-center justify-between"><Link href="/" className="font-serif text-3xl tracking-tight">CROWN & CLAY</Link><nav className="hidden items-center gap-8 md:flex">{links.map(l=><Link key={l.href} href={l.href} className="eyebrow transition-colors hover:text-sand">{l.label}</Link>)}<Link href="/contact" className="button-primary bg-bone text-ink hover:bg-clay hover:text-bone">Begin a project</Link></nav><button className="eyebrow md:hidden" onClick={()=>setOpen(!open)}>{open?"Close":"Menu"}</button></div>{open&&<nav className="border-t border-white/15 bg-ink px-6 py-8 md:hidden"><div className="flex flex-col gap-6">{links.map(l=><Link key={l.href} href={l.href} className="font-serif text-4xl" onClick={()=>setOpen(false)}>{l.label}</Link>)}</div></nav>}</header>
}

"use client";
import { useEffect, useState } from "react";
import { Menu, X, ArrowUp } from "lucide-react";

const items = ["Home", "About", "Skills", "Projects", "Experience", "Education", "Contact"];
export default function Nav() {
  const [open, setOpen] = useState(false);
  const [down, setDown] = useState(false);
  useEffect(() => {
    const f = () => setDown(window.scrollY > 500);
    addEventListener("scroll", f, { passive: true });
    return () => removeEventListener("scroll", f);
  }, []);
  return (<>
    <header className="sticky top-0 z-20 border-b border-white/10 bg-[#050505]/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between px-5 py-4">
        <a href="#home" className="text-xl font-extrabold">AS<span className="text-[#38BDF8]">.</span></a>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
        <ul className={`${open ? "flex" : "hidden"} w-full flex-col gap-4 pt-4 md:flex md:w-auto md:flex-row md:pt-0`}>
          {items.map(i => <li key={i}><a className="text-sm text-slate-300 hover:text-[#38BDF8]" href={`#${i.toLowerCase()}`} onClick={() => setOpen(false)}>{i}</a></li>)}
        </ul>
      </nav>
    </header>
    {down && <a href="#home" aria-label="Back to top" className="btn primary fixed right-5 bottom-5 z-20 !p-3"><ArrowUp /></a>}
  </>);
}

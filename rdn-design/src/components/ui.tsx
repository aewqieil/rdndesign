"use client";

import {
  useState,
  useRef,
  type ReactNode,
  type TouchEvent,
  type MouseEvent
} from "react";

import Link from "next/link";
import Image from "next/image";
import {usePathname} from "next/navigation";
import {motion, AnimatePresence, useReducedMotion} from "framer-motion";
import {useCopy, LanguageSwitcher} from "./locale";
import {Menu, X, Plus, Minus} from "lucide-react";
import {projects as baseProjects} from "../data/site";


export function Header(){
  const {pl, editorial, extra} = useCopy();
  const [open, setOpen] = useState(false);
  const path = usePathname();

  return (
    <header className="header">
      <Link href="/" className="logo" aria-label={editorial.t104}>
        <Image
          src={(process.env.NEXT_PUBLIC_BASE_PATH || "") + "/icon.svg"}
          alt=""
          width={36}
          height={36}
        />
        <span className="logo-name">
          {editorial.t90}
          <span>{editorial.t91}</span>
        </span>
      </Link>

      <nav
        id="main-navigation"
        aria-label={editorial.t105}
        className={open ? "navigation open" : "navigation"}
      >
        {pl.nav.map(([name, url]) => (
          <Link
            key={url}
            href={url}
            className={url === "/kontakt" ? "nav-contact" : undefined}
            aria-current={path.startsWith(url) ? "page" : undefined}
            onClick={() => setOpen(false)}
          >
            {name}
          </Link>
        ))}

        <LanguageSwitcher />
      </nav>

      <button
        className="menu-toggle"
        aria-expanded={open}
        aria-controls="main-navigation"
        aria-label={open ? extra.close : extra.open}
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>

      <span id="mobile-note" className="sr-only">
        {editorial.t96}
      </span>
    </header>
  );
}


export function Photo({
  src,
  alt,
  className = "",
  priority = false
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}){
  return (
    <div className={"photo " + className}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 700px) 100vw, (max-width: 1200px) 80vw, 1400px"
        priority={priority}

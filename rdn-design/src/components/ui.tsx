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
      />
    </div>
  );
}


export function Reveal({
  children,
  className = ""
}: {
  children: ReactNode;
  className?: string;
}){
  const reduced = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduced ? false : {opacity: 0, y: 22}}
      whileInView={{opacity: 1, y: 0}}
      viewport={{once: true, amount: 0.12}}
      transition={{duration: 0.65}}
    >
      {children}
    </motion.div>
  );
}


export function ProjectCard({
  project,
  index = 0
}: {
  project: typeof baseProjects[number];
  index?: number;
}){
  const {pl, extra} = useCopy();

  const images = [project.image, project.second].filter(
    (src): src is string => Boolean(src)
  );

  const [current, setCurrent] = useState(0);

  const touchStart = useRef<{x: number; y: number} | null>(null);
  const ignoreClick = useRef(false);

  const next = () => {
    setCurrent(v => (v + 1) % images.length);
  };

  const previous = () => {
    setCurrent(v => (v - 1 + images.length) % images.length);
  };

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStart.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY
    };
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (!touchStart.current) return;

    const diffX = e.changedTouches[0].clientX - touchStart.current.x;
    const diffY = e.changedTouches[0].clientY - touchStart.current.y;

    if (Math.abs(diffX) > 45 && Math.abs(diffX) > Math.abs(diffY)) {
      if (diffX < 0) {
        next();
      } else {
        previous();
      }

      ignoreClick.current = true;
    }

    touchStart.current = null;
  };

  const handleClickCapture = (e: MouseEvent<HTMLAnchorElement>) => {
    if (ignoreClick.current) {
      e.preventDefault();
      e.stopPropagation();
      ignoreClick.current = false;
    }
  };

  return (
    <div className={"project-card project-" + index}>

      <div
        style={{
          position: "relative",
          overflow: "hidden",
          touchAction: "pan-y"
        }}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >

        <Link
          href={"/projekty/" + project.slug}
          onClickCapture={handleClickCapture}
          aria-label={project.name}
          style={{display: "block"}}
        >
          <Photo
            src={images[current] || project.image}
            alt={project.name + " — " + extra.reference}
          />
        </Link>

        {images.length > 1 && (
          <>

            <button
              type="button"
              onClick={e => {
                e.preventDefault();
                e.stopPropagation();
                previous();
              }}
              aria-label="Previous photo"
              style={{
                position: "absolute",
                left: 12,
                top: "50%",
                transform: "translateY(-50%)",
                zIndex: 5,
                border: "none",
                outline: "none",
                background: "transparent",
                color: "white",
                fontSize: 38,
                fontWeight: 300,
                cursor: "pointer",
                padding: 0,
                textShadow: "0 1px 8px rgba(0,0,0,.7)"
              }}
            >
              ‹
            </button>


            <button
              type="button"
              onClick={e => {
                e.preventDefault();
                e.stopPropagation();
                next();
              }}
              aria-label="Next photo"
              style={{
                position: "absolute",
                right: 12,
                top: "50%",
                transform: "translateY(-50%)",
                zIndex: 5,
                border: "none",
                outline: "none",
                background: "transparent",
                color: "white",
                fontSize: 38,
                fontWeight: 300,
                cursor: "pointer",
                padding: 0,
                textShadow: "0 1px 8px rgba(0,0,0,.7)"
              }}
            >
              ›
            </button>


            <span
              style={{
                position: "absolute",
                bottom: 12,
                right: 12,
                zIndex: 5,
                background: "transparent",
                color: "white",
                padding: 0,
                fontSize: 12,
                letterSpacing: 2,
                pointerEvents: "none",
                textShadow: "0 1px 8px rgba(0,0,0,.7)"
              }}
            >
              {String(current + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
            </span>

          </>
        )}

      </div>


      <Link
        href={"/projekty/" + project.slug}
        className="project-caption"
      >
        <h3>{project.name}</h3>
        <span>
          {pl.categories[project.category as keyof typeof pl.categories]} · {project.year}
        </span>
      </Link>

    </div>
  );
}


export function Portfolio(){
  const {pl, editorial, projects} = useCopy();
  const [filter, setFilter] = useState("All");
  const reduced = useReducedMotion();

  return (
    <>
      <div className="filters" role="group" aria-label={editorial.t108}>
        {Object.entries(pl.categories)
          .filter(([key]) => key !== "Hospitality")
          .map(([key, label]) => (
            <button
              key={key}
              aria-pressed={filter === key}
              onClick={() => setFilter(key)}
            >
              {label}
            </button>
          ))}
      </div>

      <motion.div layout className="project-grid">
        <AnimatePresence mode="popLayout">
          {projects
            .filter(p => filter === "All" || p.category === filter)
            .map((p, i) => (
              <motion.div
                layout
                key={p.slug}
                initial={{opacity: 0}}
                animate={{opacity: 1}}
                exit={{opacity: 0}}
                transition={{duration: reduced ? 0 : 0.3}}
              >
                <ProjectCard project={p} index={i} />
              </motion.div>
            ))}
        </AnimatePresence>
      </motion.div>

      <p className="demo-note">{pl.demo}</p>
    </>
  );
}


export function ServiceList(){
  const {pl} = useCopy();
  const [active, setActive] = useState<number | null>(0);

  return (
    <div className="service-list">
      {pl.services.map((s, i) => (
        <div className="service-row" key={s.name}>
          <button
            aria-expanded={active === i}
            aria-controls={"service-" + i}
            onClick={() => setActive(active === i ? null : i)}
          >
            <span>{s.name}</span>
            {active === i ? <Minus size={22} /> : <Plus size={22} />}
          </button>

          {active === i && (
            <p id={"service-" + i}>{s.text}</p>
          )}
        </div>
      ))}
    </div>
  );
}


export function ContactForm(){
  const {pl, editorial, extra} = useCopy();
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const c = pl.contact;

  return (
    <form
      className="contact-form"
      onSubmit={async e => {
        e.preventDefault();
        setStatus("");

        const form = e.currentTarget;

        if (!form.reportValidity()) return;

        const endpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;

        if (!endpoint) {
          setStatus(c.unavailable);
          return;
        }

        setBusy(true);

        try {
          const response = await fetch(endpoint, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json"
            },
            body: JSON.stringify(Object.fromEntries(new FormData(form)))
          });

          if (!response.ok) throw Error();

          setStatus(c.success);
          form.reset();

        } catch {
          setStatus(c.error);

        } finally {
          setBusy(false);
        }
      }}
    >

      <div className="form-pair">
        <label>
          {c.name}
          <input name="name" autoComplete="name" required maxLength={120} />
        </label>

        <label>
          {c.email}
          <input name="email" type="email" autoComplete="email" required maxLength={254} />
        </label>
      </div>


      <div className="form-pair">
        <label>
          {c.type}
          <select name="projectType" required defaultValue="">
            <option value="" disabled>{editorial.t99}</option>

            {Object.entries(pl.categories)
              .filter(([k]) => k !== "All")
              .map(([k, v]) => (
                <option key={k} value={k}>{v}</option>
              ))}
          </select>
        </label>

        <label>
          {c.area}
          <input name="area" type="number" min="1" max="1000000" />
        </label>
      </div>


      <label>
        {c.message}
        <textarea name="message" required minLength={10} maxLength={5000} rows={4} />
      </label>


      <label className="consent">
        <input type="checkbox" name="consent" required />
        <span>
          {editorial.t100}
          <Link href="/prywatnosc">{editorial.t101}</Link>
          {editorial.t102}
        </span>
      </label>

      <p className="form-notice">{editorial.t103}</p>

      <button className="button" disabled={busy}>
        {busy ? extra.sending : c.send}
      </button>

      <p role="status" aria-live="polite">{status}</p>

    </form>
  );
}

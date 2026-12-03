"use client";

import { useState, useRef } from "react";
import { useCopy } from "../../../components/locale";
import Link from "next/link";
import { PageTitle, CTA } from "../../../components/shared";
import { Photo } from "../../../components/ui";

function ProjectGallery({ images, name, alt }: {
  images: string[];
  name: string;
  alt: string;
}) {
  const [current, setCurrent] = useState(0);
  const touchStart = useRef<number | null>(null);

  const previous = () => {
    setCurrent((value) => (value - 1 + images.length) % images.length);
  };

  const next = () => {
    setCurrent((value) => (value + 1) % images.length);
  };

  return (
    <div
      className="detail-gallery"
      style={{ position: "relative", display: "block" }}
      onTouchStart={(e) => {
        touchStart.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchStart.current === null) return;

        const difference = e.changedTouches[0].clientX - touchStart.current;

        if (Math.abs(difference) > 50) {
          difference > 0 ? previous() : next();
        }

        touchStart.current = null;
      }}
    >
      <Photo
        src={images[current]}
        alt={`${name} — ${alt}`}
      />

      <button
        type="button"
        onClick={previous}
        aria-label="Previous photo"
        style={{
          position: "absolute",
          left: "16px",
          top: "50%",
          transform: "translateY(-50%)",
          width: "44px",
          height: "44px",
          borderRadius: "50%",
          border: "1px solid rgba(255,255,255,0.5)",
          background: "rgba(0,0,0,0.45)",
          color: "white",
          fontSize: "24px",
          cursor: "pointer",
          zIndex: 2,
        }}
      >
        ‹
      </button>

      <button
        type="button"
        onClick={next}
        aria-label="Next photo"
        style={{
          position: "absolute",
          right: "16px",
          top: "50%",
          transform: "translateY(-50%)",
          width: "44px",
          height: "44px",
          borderRadius: "50%",
          border: "1px solid rgba(255,255,255,0.5)",
          background: "rgba(0,0,0,0.45)",
          color: "white",
          fontSize: "24px",
          cursor: "pointer",
          zIndex: 2,
        }}
      >
        ›
      </button>

      <div
        style={{
          position: "absolute",
          bottom: "16px",
          right: "16px",
          padding: "7px 12px",
          background: "rgba(0,0,0,0.55)",
          color: "white",
          fontSize: "12px",
          letterSpacing: "2px",
          zIndex: 2,
        }}
      >
        {String(current + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
      </div>
    </div>
  );
}

export default function Project({ slug }: { slug: string }) {
  const { pl, editorial, extra, projects } = useCopy();

  const index = projects.findIndex((p) => p.slug === slug);

  if (index < 0) return null;

  const p = projects[index];

  return (
    <>
      <PageTitle label={editorial.t75} title={p.name.toUpperCase()} />

      <section className="section project-detail">

        <div className="project-meta">
          <span>{pl.categories[p.category as keyof typeof pl.categories]}</span>
          <span>{p.year}</span>
          <span>{editorial.t68}</span>
        </div>

        <Photo
          src={p.image}
          alt={p.name + " — " + extra.reference}
          priority
        />

        <div className="editorial-copy">
          <h2>{editorial.t69}</h2>

          <div>
            <p>{p.description}</p>
            <p>{editorial.t70}</p>
            <h3>{editorial.t71}</h3>
            <p>{p.materials}.</p>
          </div>
        </div>

        <ProjectGallery
          images={[p.second, p.image]}
          name={p.name}
          alt={editorial.t76}
        />

        <p className="demo-note">
          {pl.demo} {extra.photoNotice}
        </p>

        <nav className="project-pagination" aria-label={editorial.t78}>
          <Link href={"/projekty/" + projects[(index + projects.length - 1) % projects.length].slug}>
            {editorial.t72}
            <br />
            <strong>{projects[(index + projects.length - 1) % projects.length].name}</strong>
          </Link>

          <Link href="/projekty">
            {editorial.t73}
          </Link>

          <Link href={"/projekty/" + projects[(index + 1) % projects.length].slug}>
            {editorial.t74}
            <br />
            <strong>{projects[(index + 1) % projects.length].name}</strong>
          </Link>
        </nav>

      </section>

      <CTA />
    </>
  );
}

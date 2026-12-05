"use client";

import { useState, useRef } from "react";
import { useCopy } from "../../../components/locale";
import Link from "next/link";
import { PageTitle, CTA } from "../../../components/shared";
import { Photo } from "../../../components/ui";

function ProjectGallery({
  images,
  name,
  alt,
}: {
  images: string[];
  name: string;
  alt: string;
}) {
  const [current, setCurrent] = useState(0);
  const touchStart = useRef<number | null>(null);

  if (!images || images.length === 0) return null;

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

        const difference =
          e.changedTouches[0].clientX - touchStart.current;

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

      {images.length > 1 && (
        <>
          <button
            type="button"
            onClick={previous}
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
              textShadow: "0 1px 8px rgba(0,0,0,.7)",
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
              textShadow: "0 1px 8px rgba(0,0,0,.7)",
            }}
          >
            ›
          </button>

          <div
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
              textShadow: "0 1px 8px rgba(0,0,0,.7)",
            }}
          >
            {String(current + 1).padStart(2, "0")} /{" "}
            {String(images.length).padStart(2, "0")}
          </div>
        </>
      )}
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
      <PageTitle
        label={editorial.t75}
        title={p.name.toUpperCase()}
      />

      <section className="section project-detail">
        <div className="project-meta">
          <span>
            {pl.categories[p.category as keyof typeof pl.categories]}
          </span>
          <span>{p.year}</span>
          <span>{editorial.t68}</span>
        </div>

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
          images={p.gallery}
          name={p.name}
          alt={editorial.t76}
        />

        <p className="demo-note">
          {pl.demo} {extra.photoNotice}
        </p>

        <nav
          className="project-pagination"
          aria-label={editorial.t78}
        >
          <Link
            href={
              "/projekty/" +
              projects[
                (index + projects.length - 1) % projects.length
              ].slug
            }
          >
            {editorial.t72}
            <br />
            <strong>
              {
                projects[
                  (index + projects.length - 1) % projects.length
                ].name
              }
            </strong>
          </Link>

          <Link href="/projekty">
            {editorial.t73}
          </Link>

          <Link
            href={
              "/projekty/" +
              projects[(index + 1) % projects.length].slug
            }
          >
            {editorial.t74}
            <br />
            <strong>
              {projects[(index + 1) % projects.length].name}
            </strong>
          </Link>
        </nav>
      </section>

      <CTA />
    </>
  );
}
'use client';

import { useState, useEffect, useMemo } from "react";
import "./HeroSection.css";

export default function HeroSection({
  slides = [],
}) {
  const banners = useMemo(() => {
    return slides
      .filter((item) => item.isActive !== false)
      .sort(
        (a, b) =>
          (a.sortOrder ?? 0) - (b.sortOrder ?? 0)
      );
  }, [slides]);

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [loadedSlides, setLoadedSlides] = useState(() => new Set([0]));

  const totalSlides = banners.length;

  // Keep slide index valid
  useEffect(() => {
    setCurrentSlide((prev) =>
      totalSlides > 0 ? prev % totalSlides : 0
    );
  }, [totalSlides]);

  // Only load inactive slides after initial paint so LCP gets full bandwidth
  useEffect(() => {
    if (totalSlides <= 1) return;
    const nextIdx = (currentSlide + 1) % totalSlides;
    const preloadTimer = setTimeout(() => {
      setLoadedSlides((prev) => {
        if (prev.has(currentSlide) && prev.has(nextIdx)) return prev;
        const next = new Set(prev);
        next.add(currentSlide);
        next.add(nextIdx);
        return next;
      });
    }, currentSlide === 0 ? 3500 : 150);
    return () => clearTimeout(preloadTimer);
  }, [currentSlide, totalSlides]);

  // Current banner display duration
  const currentDuration =
    banners[currentSlide]?.durationMs;

  const slideDuration =
    Number.isFinite(Number(currentDuration)) &&
      Number(currentDuration) > 0
      ? Number(currentDuration)
      : 4500;

  // Automatic slider - duration from banner data
  useEffect(() => {
    if (totalSlides <= 1 || isPaused) return;

    const sliderTimer = setTimeout(() => {
      setCurrentSlide(
        (prev) => (prev + 1) % totalSlides
      );
    }, slideDuration);

    return () => clearTimeout(sliderTimer);
  }, [
    currentSlide,
    isPaused,
    totalSlides,
    slideDuration,
  ]);

  // Next slide
  const nextSlide = () => {
    if (totalSlides <= 1) return;

    setCurrentSlide(
      (prev) => (prev + 1) % totalSlides
    );
  };

  // Previous slide
  const previousSlide = () => {
    if (totalSlides <= 1) return;

    setCurrentSlide(
      (prev) =>
        (prev - 1 + totalSlides) % totalSlides
    );
  };

  if (totalSlides === 0) return null;

  return (
    <section
      className="hp-hero"
      id="hp-hero"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-label="Home Pride promotional banners"
    >
      {/* RESPONSIVE BANNERS */}
      {banners.map((slide, index) => (
        <div
          className={`hp-slide ${index === currentSlide
              ? "hp-active"
              : ""
            }`}
          key={slide.id}
          aria-hidden={index !== currentSlide}
        >
          {(index === currentSlide || loadedSlides.has(index)) && (
            <picture>
              {/* Mobile */}
              <source
                media="(max-width: 760px)"
                srcSet={
                  slide.mobile ||
                  slide.tablet ||
                  slide.desktop
                }
              />

              {/* Tablet */}
              <source
                media="(max-width: 1024px)"
                srcSet={
                  slide.tablet || slide.desktop
                }
              />

              {/* Desktop */}
              <img
                src={slide.desktop}
                alt={
                  index === currentSlide
                    ? slide.alt
                    : ""
                }
                width="1920"
                height="700"
                draggable="false"
                fetchPriority={
                  index === 0 ? "high" : "auto"
                }
                loading={index === 0 ? "eager" : "lazy"}
                decoding={index === 0 ? "sync" : "async"}
              />
            </picture>
          )}
        </div>
      ))}

      {/* SLIDER CONTROLS */}
      {totalSlides > 1 && (
        <>
          {/* Previous */}
          <button
            className="hp-slider-arrow hp-prev"
            id="hp-prev"
            onClick={previousSlide}
            aria-label="Previous slide"
            type="button"
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          {/* Next */}
          <button
            className="hp-slider-arrow hp-next"
            id="hp-next"
            onClick={nextSlide}
            aria-label="Next slide"
            type="button"
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </>
      )}
    </section>
  );
}

'use client';

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import "./OurBlogs.css";

const OurBlogs = ({ blogs = [] }) => {
  const sectionRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const prevButtonRef = useRef(null);
  const nextButtonRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    const previousButton = prevButtonRef.current;
    const nextButton = nextButtonRef.current;

    if (!section || !viewport || !track) return;

    const cards = Array.from(section.querySelectorAll(".hp-blog-card"));
    if (cards.length === 0) return;

    const settings = {
      autoScroll: true,
      interval: 3000,
      stepCards: 1,
      pauseOnHover: true,
      pauseAfterInteraction: 4500,
      dragThreshold: 5
    };

    let autoTimer = null;
    let resumeTimer = null;
    let pointerDown = false;
    let dragging = false;
    let startX = 0;
    let startScrollLeft = 0;
    let activePointerId = null;
    let interactionPaused = false;

    const canScroll = () => viewport.scrollWidth > viewport.clientWidth + 2;

    const getGap = () => {
      const styles = window.getComputedStyle(track);
      return parseFloat(styles.columnGap || styles.gap) || 0;
    };

    const getStepDistance = () => {
      const cardWidth = cards[0].getBoundingClientRect().width;
      return (cardWidth + getGap()) * settings.stepCards;
    };

    const getMaxScroll = () =>
      Math.max(0, viewport.scrollWidth - viewport.clientWidth);

    const stopAutoScroll = () => {
      if (autoTimer !== null) {
        window.clearInterval(autoTimer);
        autoTimer = null;
      }
    };

    const clearResumeTimer = () => {
      if (resumeTimer !== null) {
        window.clearTimeout(resumeTimer);
        resumeTimer = null;
      }
    };

    const startAutoScroll = () => {
      stopAutoScroll();
      if (!settings.autoScroll || !canScroll()) return;

      autoTimer = window.setInterval(() => {
        if (document.hidden || pointerDown) return;
        if (settings.pauseOnHover && section.matches(":hover")) return;
        if (interactionPaused) return;

        const maxScroll = getMaxScroll();
        if (viewport.scrollLeft >= maxScroll - 3) {
          viewport.scrollTo({ left: 0, behavior: "smooth" });
        } else {
          viewport.scrollBy({ left: getStepDistance(), behavior: "smooth" });
        }
      }, Math.max(500, settings.interval));
    };

    const pauseAfterManualAction = () => {
      interactionPaused = true;
      clearResumeTimer();
      resumeTimer = window.setTimeout(() => {
        interactionPaused = false;
      }, settings.pauseAfterInteraction);
    };

    const scrollByCard = (direction) => {
      viewport.scrollBy({
        left: getStepDistance() * direction,
        behavior: "smooth"
      });
      pauseAfterManualAction();
    };

    const handlePrevClick = () => scrollByCard(-1);
    const handleNextClick = () => scrollByCard(1);

    const handlePointerDown = (event) => {
      if (event.pointerType === "touch") return;
      if (event.button !== 0) return;

      pointerDown = true;
      dragging = false;
      startX = event.clientX;
      startScrollLeft = viewport.scrollLeft;
      activePointerId = event.pointerId;
    };

    const handlePointerMove = (event) => {
      if (!pointerDown || event.pointerId !== activePointerId) return;

      const difference = event.clientX - startX;

      if (!dragging && Math.abs(difference) >= settings.dragThreshold) {
        dragging = true;
        viewport.classList.add("hp-blog-dragging");
        viewport.setPointerCapture(event.pointerId);
        stopAutoScroll();
      }

      if (dragging) {
        event.preventDefault();
        viewport.scrollLeft = startScrollLeft - difference;
      }
    };

    const finishPointerDrag = (event) => {
      if (
        !pointerDown ||
        (event && activePointerId !== null && event.pointerId !== activePointerId)
      ) {
        return;
      }

      const wasDragging = dragging;
      pointerDown = false;
      dragging = false;
      activePointerId = null;

      viewport.classList.remove("hp-blog-dragging");

      if (wasDragging) {
        pauseAfterManualAction();
        viewport.dataset.hpDragged = "true";
      }

      startAutoScroll();
    };

    const handleLostPointerCapture = () => {
      if (pointerDown) finishPointerDrag();
    };

    // Capture-phase click handler to prevent accidental navigation after drag
    const handleCaptureClick = (event) => {
      if (viewport.dataset.hpDragged === "true") {
        event.preventDefault();
        event.stopPropagation();
        viewport.dataset.hpDragged = "false";
      }
    };

    const handleMouseEnter = () => {
      if (settings.pauseOnHover) stopAutoScroll();
    };

    const handleMouseLeave = () => startAutoScroll();

    const handleKeydown = (event) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        scrollByCard(1);
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        scrollByCard(-1);
      }
    };

    const handleVisibility = () => {
      if (document.hidden) stopAutoScroll();
      else startAutoScroll();
    };

    // Attach listeners
    if (previousButton) previousButton.addEventListener("click", handlePrevClick);
    if (nextButton) nextButton.addEventListener("click", handleNextClick);

    viewport.addEventListener("pointerdown", handlePointerDown);
    viewport.addEventListener("pointermove", handlePointerMove);
    viewport.addEventListener("pointerup", finishPointerDrag);
    viewport.addEventListener("pointercancel", finishPointerDrag);
    viewport.addEventListener("lostpointercapture", handleLostPointerCapture);
    viewport.addEventListener("click", handleCaptureClick, true);
    viewport.addEventListener("keydown", handleKeydown);

    section.addEventListener("mouseenter", handleMouseEnter);
    section.addEventListener("mouseleave", handleMouseLeave);

    document.addEventListener("visibilitychange", handleVisibility);

    let resizeObserver;
    if ("ResizeObserver" in window) {
      resizeObserver = new ResizeObserver(() => startAutoScroll());
      resizeObserver.observe(viewport);
      resizeObserver.observe(track);
    }

    startAutoScroll();

    return () => {
      stopAutoScroll();
      clearResumeTimer();
      if (previousButton) previousButton.removeEventListener("click", handlePrevClick);
      if (nextButton) nextButton.removeEventListener("click", handleNextClick);
      viewport.removeEventListener("pointerdown", handlePointerDown);
      viewport.removeEventListener("pointermove", handlePointerMove);
      viewport.removeEventListener("pointerup", finishPointerDrag);
      viewport.removeEventListener("pointercancel", finishPointerDrag);
      viewport.removeEventListener("lostpointercapture", handleLostPointerCapture);
      viewport.removeEventListener("click", handleCaptureClick, true);
      viewport.removeEventListener("keydown", handleKeydown);
      section.removeEventListener("mouseenter", handleMouseEnter);
      section.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("visibilitychange", handleVisibility);
      if (resizeObserver) {
        resizeObserver.disconnect();
      }
    };
  }, []);

  return (
    <>
      {/* start blog section */}
      <section
        className="hp-blog-section"
        aria-labelledby="hp-blog-title"
        ref={sectionRef}
      >
        <div className="hp-blog-container">
          <div className="hp-blog-header">
            <span className="hp-blog-eyebrow">OUR BLOG</span>
            <h2 className="hp-blog-title" id="hp-blog-title">
              Read Our Latest Tile Adhesive News
            </h2>
            <span className="hp-blog-divider"></span>
          </div>
          <div
            className="hp-blog-viewport"
            tabIndex={0}
            aria-label="Latest blog posts. Drag or scroll to explore."
            ref={viewportRef}
          >
            <div className="hp-blog-track" ref={trackRef}>
              {blogs.map((blog) => {
                const leafCat = String(blog.categorySlug || 'tile-adhesive').split('/').filter(Boolean).pop() || 'tile-adhesive';
                const blogHref = `/${leafCat}/${blog.slug}`;
                return (
                  <article className="hp-blog-card" key={blog.id || blog.slug}>
                    <Link
                      href={blogHref}
                      className="hp-blog-image-link"
                      aria-label={`Read ${blog.title}`}
                    >
                      <img
                        className="hp-blog-image"
                        src={blog.image}
                        alt={blog.alt || blog.title}
                        loading="lazy"
                        draggable="false"
                       decoding="async"/>
                    </Link>
                    <div className="hp-blog-content">
                      <h3 className="hp-blog-card-title">
                        <Link href={blogHref}>{blog.title}</Link>
                      </h3>
                      <p className="hp-blog-excerpt">{blog.excerpt}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
          {/* Navigation Arrows */}
          <div className="hp-blog-controls">
            <button
              className="hp-blog-nav hp-blog-prev"
              type="button"
              aria-label="Previous blog posts"
              ref={prevButtonRef}
            >
              &#8592;
            </button>
            <button
              className="hp-blog-nav hp-blog-next"
              type="button"
              aria-label="Next blog posts"
              ref={nextButtonRef}
            >
              &#8594;
            </button>
          </div>
        </div>
      </section>
      {/* end blog section */}
    </>
  );
};

export default OurBlogs; 
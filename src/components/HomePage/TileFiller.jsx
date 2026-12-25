'use client';

import React, { useEffect, useRef, useState } from "react";
import "./TileFiller.css";
import Link from "next/link";

const COLORS = [
    { name: "Tile Brown", value: "#907247" },
    { name: "Slate Blue", value: "#718293" },
    { name: "Warm Greige", value: "#a99a84" },
    { name: "Charcoal", value: "#292929" },
    { name: "Dark Taupe", value: "#50473f" },
    { name: "Sand Beige", value: "#d1bda0" },
    { name: "Soft Grey", value: "#b8bfc3" },
    { name: "Olive", value: "#777b5b" }
];

const COUNT = COLORS.length;
const AUTO_DELAY = 3000;
// Render 5 copies of the palette so the carousel can loop seamlessly.
const RENDER_COLORS = Array.from({ length: 5 }, () => COLORS);

const TileFiller = () => {
    const sectionRef = useRef(null);
    const trackRef = useRef(null);
    const viewportRef = useRef(null);
    const carouselRef = useRef(null);
    const visualStageRef = useRef(null);

    const indexRef = useRef(COUNT * 2 + 2); // selected swatch's index in the repeated track
    const timerRef = useRef(null);
    const isDraggingRef = useRef(false);
    const startXRef = useRef(0);
    const dragXRef = useRef(0);
    const startTranslateRef = useRef(0);
    const movedRef = useRef(false);
    const suppressClickRef = useRef(false);

    const [trackTransform, setTrackTransform] = useState(0);
    const [noTransition, setNoTransition] = useState(false);
    const [activeColorIndex, setActiveColorIndex] = useState(indexRef.current);
    const [selectedBg, setSelectedBg] = useState(COLORS[2].value);
    const [circleSize, setCircleSize] = useState("48px");
    const [circleGap, setCircleGap] = useState("8px");
    const [draggingClass, setDraggingClass] = useState(false);

    /* ===== Helpers ===== */
    const getStep = () => {
        const track = trackRef.current;
        if (!track) return 80;
        const item = track.querySelector(".FILLER-hp-tilematch-color-item");
        if (!item) return 80;
        const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
        return item.getBoundingClientRect().width + gap;
    };

    const getTranslate = () => {
        const step = getStep();
        return -((indexRef.current - 2) * step);
    };

    const fitSixSwatches = () => {
        const viewport = viewportRef.current;
        const section = sectionRef.current;
        if (!viewport || !section || !viewport.clientWidth) return;
        const isMobile = window.matchMedia("(max-width: 575.98px)").matches;
        const gap = isMobile ? 5 : 8;
        const size = Math.max(18, Math.floor((viewport.clientWidth - gap * 4) / 5));
        setCircleSize(`${size}px`);
        setCircleGap(`${gap}px`);
    };

    const selectedColor = () => {
        return COLORS[((indexRef.current % COUNT) + COUNT) % COUNT];
    };

    const updateTrack = (animate = true) => {
        fitSixSwatches();
        setNoTransition(!animate);
        const translate = getTranslate();
        setTrackTransform(translate);
        const color = selectedColor();
        setSelectedBg(color.value);
        setActiveColorIndex(indexRef.current);
        if (!animate) {
            requestAnimationFrame(() => setNoTransition(false));
        }
    };

    const normalizeIndex = () => {
        if (indexRef.current >= COUNT * 4) {
            indexRef.current -= COUNT * 2;
            updateTrack(false);
        } else if (indexRef.current < COUNT) {
            indexRef.current += COUNT * 2;
            updateTrack(false);
        }
    };

    const move = (direction) => {
        indexRef.current += direction;
        updateTrack(true);
    };

    const goToColor = (logicalIndex) => {
        const candidates = [];
        for (let copy = 0; copy < 5; copy++) {
            candidates.push(logicalIndex + copy * COUNT);
        }
        const currentIdx = indexRef.current;
        indexRef.current = candidates.reduce((best, candidate) =>
            Math.abs(candidate - currentIdx) < Math.abs(best - currentIdx) ? candidate : best
        );
        updateTrack(true);
    };

    /* ===== Autoplay ===== */
    const stopAutoplay = () => {
        if (timerRef.current) {
            clearInterval(timerRef.current);
            timerRef.current = null;
        }
    };

    const startAutoplay = () => {
        stopAutoplay();
        timerRef.current = setInterval(() => {
            if (!isDraggingRef.current) move(1);
        }, AUTO_DELAY);
    };

    const restartAutoplay = () => startAutoplay();

    /* ===== Main effect: set up listeners ===== */
    useEffect(() => {
        const track = trackRef.current;
        const viewport = viewportRef.current;
        const carousel = carouselRef.current;
        if (!track || !viewport || !carousel) return;

        fitSixSwatches();
        updateTrack(false);
        startAutoplay();

        const handleTrackClick = (event) => {
            const button = event.target.closest(".FILLER-hp-tilematch-color-item");
            if (!button || suppressClickRef.current) return;
            goToColor(Number(button.dataset.colorIndex));
            restartAutoplay();
        };

        const handleTransitionEnd = (event) => {
            if (event.propertyName === "transform") normalizeIndex();
        };

        const handlePrev = (event) => {
            event.preventDefault();
            event.stopPropagation();
            move(-1);
            restartAutoplay();
        };

        const handleNext = (event) => {
            event.preventDefault();
            event.stopPropagation();
            move(1);
            restartAutoplay();
        };

        const handleMouseEnter = () => stopAutoplay();
        const handleMouseLeave = () => startAutoplay();
        const handleFocusIn = () => stopAutoplay();
        const handleFocusOut = (event) => {
            if (!carousel.contains(event.relatedTarget)) startAutoplay();
        };

        const handlePointerDown = (event) => {
            if (event.target.closest(".FILLER-hp-tilematch-slider-arrow")) return;
            if (event.pointerType === "mouse" && event.button !== 0) return;
            isDraggingRef.current = true;
            movedRef.current = false;
            startXRef.current = event.clientX;
            dragXRef.current = 0;
            startTranslateRef.current = getTranslate();
            setDraggingClass(true);
            setNoTransition(true);
            carousel.setPointerCapture(event.pointerId);
            stopAutoplay();
        };

        const handlePointerMove = (event) => {
            if (!isDraggingRef.current) return;
            dragXRef.current = event.clientX - startXRef.current;
            if (Math.abs(dragXRef.current) > 5) movedRef.current = true;
            // During drag, set transform directly via state for smoothness.
            setTrackTransform(startTranslateRef.current + dragXRef.current);
        };

        const endDrag = () => {
            if (!isDraggingRef.current) return;
            isDraggingRef.current = false;
            setDraggingClass(false);
            setNoTransition(false);
            const step = getStep();
            if (Math.abs(dragXRef.current) > step * 0.2) {
                const steps = Math.max(1, Math.round(Math.abs(dragXRef.current) / step));
                indexRef.current -= Math.sign(dragXRef.current) * steps;
            }
            suppressClickRef.current = movedRef.current;
            updateTrack(true);
            restartAutoplay();
            if (movedRef.current) {
                setTimeout(() => { suppressClickRef.current = false; }, 100);
            }
        };

        const handlePointerUp = endDrag;
        const handlePointerCancel = endDrag;

        const handleResize = () => {
            fitSixSwatches();
            updateTrack(false);
        };

        const handleVisibility = () => {
            if (document.hidden) stopAutoplay();
            else startAutoplay();
        };

        track.addEventListener("click", handleTrackClick);
        track.addEventListener("transitionend", handleTransitionEnd);
        carousel.addEventListener("pointerdown", handlePointerDown);
        carousel.addEventListener("pointermove", handlePointerMove);
        carousel.addEventListener("pointerup", handlePointerUp);
        carousel.addEventListener("pointercancel", handlePointerCancel);
        carousel.addEventListener("mouseenter", handleMouseEnter);
        carousel.addEventListener("mouseleave", handleMouseLeave);
        carousel.addEventListener("focusin", handleFocusIn);
        carousel.addEventListener("focusout", handleFocusOut);
        window.addEventListener("resize", handleResize);
        document.addEventListener("visibilitychange", handleVisibility);

        // Prev/next buttons are rendered by React, attach via refs.
        const prevBtn = carousel.querySelector(".FILLER-hp-tilematch-prev-btn");
        const nextBtn = carousel.querySelector(".FILLER-hp-tilematch-next-btn");
        prevBtn && prevBtn.addEventListener("click", handlePrev);
        nextBtn && nextBtn.addEventListener("click", handleNext);

        return () => {
            stopAutoplay();
            track.removeEventListener("click", handleTrackClick);
            track.removeEventListener("transitionend", handleTransitionEnd);
            carousel.removeEventListener("pointerdown", handlePointerDown);
            carousel.removeEventListener("pointermove", handlePointerMove);
            carousel.removeEventListener("pointerup", handlePointerUp);
            carousel.removeEventListener("pointercancel", handlePointerCancel);
            carousel.removeEventListener("mouseenter", handleMouseEnter);
            carousel.removeEventListener("mouseleave", handleMouseLeave);
            carousel.removeEventListener("focusin", handleFocusIn);
            carousel.removeEventListener("focusout", handleFocusOut);
            window.removeEventListener("resize", handleResize);
            document.removeEventListener("visibilitychange", handleVisibility);
            prevBtn && prevBtn.removeEventListener("click", handlePrev);
            nextBtn && nextBtn.removeEventListener("click", handleNext);
        };
    }, []);

    /* Keep section CSS variables in sync with state */
    useEffect(() => {
        const section = sectionRef.current;
        if (!section) return;
        section.style.setProperty("--circle-size", circleSize);
        section.style.setProperty("--circle-gap", circleGap);
    }, [circleSize, circleGap]);

    return (
        <>
            {/* start filling section */}
            <section
                className="FILLER-hp-tilematch-match-section"
                id="FILLER-hp-tilematch-matchSection"
                ref={sectionRef}
            >
                <div className="FILLER-container">
                    <div className="FILLER-row">
                        <div className="FILLER-col">
                            <div className="FILLER-hp-tilematch-match-content">
                                <h2 className="FILLER-hp-tilematch-match-title">
                                    Find The Perfect Match Instantly
                                </h2>
                                <span className="FILLER-hp-tilematch-title-dots" aria-hidden="true"></span>
                                <p className="FILLER-hp-tilematch-match-description">
                                    Selecting the correct product should feel simple. First, identify the tile type. Next,
                                    understand the surface condition. Finally, choose the suitable tile adhesive solution.
                                </p>
                                <p className="FILLER-hp-tilematch-match-description">
                                    Meanwhile, our support team explains coverage and mixing clearly. As a result, errors during
                                    installation decrease.
                                </p>
                                <p className="FILLER-hp-tilematch-match-description">
                                    When people search for tile adhesive manufacturers near me, they expect supply and support.
                                    In contrast to ordinary suppliers, we provide both product strength and technical guidance.
                                </p>
                                <Link href="/grout-filler-joint-visualizer" className="hp-button hp-button--white hp-button--large">
                                    Explore More
                                </Link>
                            </div>
                        </div>
                        <div className="FILLER-col">
                            <div className="FILLER-hp-tilematch-product-card">
                                <div
                                    className="FILLER-hp-tilematch-visual-stage"
                                    id="FILLER-hp-tilematch-visualStage"
                                    ref={visualStageRef}
                                    style={{ backgroundColor: selectedBg }}
                                >
                                    <img
                                        className="FILLER-hp-tilematch-product-image"
                                        id="FILLER-hp-tilematch-tileImage"
                                        src="/uploads/site/d6e1a3-Layer-171.webp"
                                        alt="Tile design preview with colour-changing joints"
                                        draggable="false"
                                     loading="lazy" decoding="async"/>
                                </div>
                                <div className="FILLER-hp-tilematch-color-stage" id="FILLER-hp-tilematch-colorStage">
                                    <div
                                        className="FILLER-hp-tilematch-color-carousel"
                                        id="FILLER-hp-tilematch-colorCarousel"
                                        ref={carouselRef}
                                        aria-label="Choose tile joint colour"
                                    >
                                        <div className="FILLER-hp-tilematch-slider-shell">
                                            <button
                                                className="FILLER-hp-tilematch-slider-arrow FILLER-hp-tilematch-prev-btn"
                                                id="FILLER-hp-tilematch-prevBtn"
                                                type="button"
                                                aria-label="Previous colour"
                                            >
                                                &#8249;
                                            </button>
                                            <div
                                                className="FILLER-hp-tilematch-slider-viewport"
                                                id="FILLER-hp-tilematch-sliderViewport"
                                                ref={viewportRef}
                                            >
                                                <div
                                                    className={
                                                        "FILLER-hp-tilematch-color-track" +
                                                        (noTransition ? " FILLER-hp-tilematch-no-transition" : "") +
                                                        (draggingClass ? " FILLER-hp-tilematch-dragging" : "")
                                                    }
                                                    id="FILLER-hp-tilematch-colorTrack"
                                                    ref={trackRef}
                                                    style={{
                                                        transform: `translateX(${trackTransform}px)`,
                                                        "--circle-gap": circleGap
                                                    }}
                                                >
                                                    {RENDER_COLORS.map((copy, copyIdx) =>
                                                        copy.map((color, logicalIndex) => {
                                                            const absoluteIndex = copyIdx * COUNT + logicalIndex;
                                                            return (
                                                                <button
                                                                    key={`${copyIdx}-${logicalIndex}`}
                                                                    type="button"
                                                                    className={
                                                                        "FILLER-hp-tilematch-color-item" +
                                                                        (absoluteIndex === activeColorIndex ? " FILLER-active" : "")
                                                                    }
                                                                    style={{ "--swatch": color.value, "--circle-size": circleSize }}
                                                                    data-color-index={logicalIndex}
                                                                    aria-label={color.name}
                                                                    title={color.name}
                                                                    aria-pressed={absoluteIndex === activeColorIndex ? "true" : "false"}
                                                                />
                                                            );
                                                        })
                                                    )}
                                                </div>
                                            </div>
                                            <button
                                                className="FILLER-hp-tilematch-slider-arrow FILLER-hp-tilematch-next-btn"
                                                id="FILLER-hp-tilematch-nextBtn"
                                                type="button"
                                                aria-label="Next colour"
                                            >
                                                &#8250;
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* end filling section */}
        </>
    );
};

export default TileFiller;

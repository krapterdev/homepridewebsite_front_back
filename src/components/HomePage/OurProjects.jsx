'use client';

import React, { useState, useEffect, useRef } from "react";
import "./OurProjects.css";

const dpsSchoolImg = "/project/dps-school.webp";
const aimsImg = "/project/aims.webp";
const gtbHospitalImg = "/project/gtb-hospital.webp";
const iitCampusImg = "/project/IIT-CAMPUS.webp";
const nbccImg = "/project/NBCC.webp";
const rpsSchoolImg = "/project/RPS-SCHOOL.webp";

const imgSrc = (img) => (typeof img === "string" ? img : img?.src || "");

/* ===== Default Project data ===== */
const DEFAULT_PROJECTS = [
    { name: "Delhi Public School Delhi", image: dpsSchoolImg, alt: "Delhi Public School Delhi" },
    { name: "AIIMS DELHI", image: aimsImg, alt: "AIIMS DELHI" },
    { name: "Guru Teg Bahadur Hospital", image: gtbHospitalImg, alt: "Hospital building" },
    { name: "IIT CAMPUS", image: iitCampusImg, alt: "IIT CAMPUS" },
    { name: "NBCC", image: nbccImg, alt: "NBCC" },
    { name: "RPS INTERNATIONAL SCHOOL", image: rpsSchoolImg, alt: "RPS INTERNATIONAL SCHOOL" },
    { name: "PREM MANDIR VRINDAVAN", image: rpsSchoolImg, alt: "PREM MANDIR VRINDAVAN" },
    { name: "KALKA JI MANDIR", image: rpsSchoolImg, alt: "KALKA JI MANDIR" },
    { name: "GAIL INDIA LTD.", image: rpsSchoolImg, alt: "GAIL INDIA LTD." },
    { name: "BHAI VIR SINGH SAHITYA SADAN", image: rpsSchoolImg, alt: "BHAI VIR SINGH SAHITYA SADAN" },
    { name: "DMRC", image: rpsSchoolImg, alt: "DMRC" }
];

/* ===== Typing words ===== */
const GTP_WORDS = ["Govt", "Private", "Commercial", "Residential", "Industrial"];

const OurProjects = ({ projects }) => {
    const GTP_PROJECTS = Array.isArray(projects) && projects.length > 0 ? projects : DEFAULT_PROJECTS;
    const GTP_COUNT = GTP_PROJECTS.length;
    const RENDER_PROJECTS = [...GTP_PROJECTS, ...GTP_PROJECTS, ...GTP_PROJECTS];
    /* ----- React state (drives re-render) ----- */
    const [animatedWord, setAnimatedWord] = useState(GTP_WORDS[0]);
    const [galleryOpen, setGalleryOpen] = useState(false);
    const [galleryIndex, setGalleryIndex] = useState(0);
    const [activeDot, setActiveDot] = useState(0);

    /* ----- DOM refs ----- */
    const trackRef = useRef(null);
    const galleryRef = useRef(null);
    const galleryCloseRef = useRef(null);
    const galleryContentRef = useRef(null);
    const lastFocusedRef = useRef(null);

    /* ----- Behaviour refs (read inside long-lived listeners without re-attaching) ----- */
    const draggingRef = useRef(false);
    const dragMovedRef = useRef(false);
    const startXRef = useRef(0);
    const startScrollRef = useRef(0);
    const pointerIdRef = useRef(null);
    const lastScrollTimeRef = useRef(0);
    const clickSuppressionTimerRef = useRef(null);
    const transitioningRef = useRef(false);
    const autoIntervalRef = useRef(null);
    const resumeTimeoutRef = useRef(null);

    /* Mirror state into refs so handlers attached once can read the latest value */
    const galleryOpenRef = useRef(false);
    const galleryIndexRef = useRef(0);
    useEffect(() => { galleryOpenRef.current = galleryOpen; }, [galleryOpen]);
    useEffect(() => { galleryIndexRef.current = galleryIndex; }, [galleryIndex]);

    /* ===== 1. TYPING ANIMATION ===== */
    useEffect(() => {
        let wordIndex = 0;
        let letterIndex = GTP_WORDS[0].length;
        let deleting = false;
        let timer;

        const typeAnimation = () => {
            const word = GTP_WORDS[wordIndex];
            letterIndex += deleting ? -1 : 1;
            setAnimatedWord(word.substring(0, letterIndex));

            let delay = deleting ? 75 : 140;

            if (!deleting && letterIndex >= word.length) {
                deleting = true;
                delay = 1500;
            } else if (deleting && letterIndex <= 0) {
                deleting = false;
                wordIndex = (wordIndex + 1) % GTP_WORDS.length;
                delay = 350;
            }

            timer = setTimeout(typeAnimation, delay);
        };

        timer = setTimeout(typeAnimation, 1500);
        return () => clearTimeout(timer);
    }, []);

    /* ===== Slider helpers ===== */
    const stepSize = () => {
        const track = trackRef.current;
        if (!track) return 0;
        const firstCard = track.querySelector(".gtp-card");
        if (!firstCard) return 0;
        const width = firstCard.getBoundingClientRect().width;
        const gap = parseFloat(getComputedStyle(track).gap) || 0;
        return width + gap;
    };

    const originalStart = () => GTP_COUNT * stepSize();

    const visibleCount = () => {
        const track = trackRef.current;
        if (!track) return 1;
        const step = stepSize();
        if (!step) return 1;
        const gap = parseFloat(getComputedStyle(track).gap) || 0;
        return Math.max(1, Math.round((track.clientWidth + gap) / step));
    };

    const currentIndex = () => {
        const track = trackRef.current;
        if (!track) return 0;
        const step = stepSize();
        if (!step) return 0;
        const raw = Math.round((track.scrollLeft - originalStart()) / step);
        return ((raw % GTP_COUNT) + GTP_COUNT) % GTP_COUNT;
    };

    const updateDots = () => setActiveDot(currentIndex());

    const normaliseScroll = () => {
        const track = trackRef.current;
        if (!track) return;
        const step = stepSize();
        if (!step) return;
        const start = originalStart();
        const end = start + GTP_COUNT * step;
        if (track.scrollLeft < start - step * 0.5) {
            track.scrollLeft += GTP_COUNT * step;
        } else if (track.scrollLeft >= end - 1) {
            track.scrollLeft -= GTP_COUNT * step;
        }
    };

    const goToAbsolute = (index, smooth = true) => {
        const track = trackRef.current;
        if (!track) return;
        const step = stepSize();
        if (!step) return;

        transitioningRef.current = smooth;
        track.scrollTo({ left: index * step, behavior: smooth ? "smooth" : "auto" });

        if (smooth) {
            setTimeout(() => {
                transitioningRef.current = false;
                normaliseScroll();
                updateDots();
            }, 500);
        } else {
            transitioningRef.current = false;
            updateDots();
        }
    };

    const goToOriginal = (index) => goToAbsolute(GTP_COUNT + index, true);

    /* ===== Auto slider ===== */
    const stopAuto = () => {
        if (autoIntervalRef.current) {
            clearInterval(autoIntervalRef.current);
            autoIntervalRef.current = null;
        }
    };

    const startAuto = () => {
        stopAuto();
        if (GTP_PROJECTS.length <= visibleCount()) return;

        autoIntervalRef.current = setInterval(() => {
            if (
                !draggingRef.current &&
                !transitioningRef.current &&
                !galleryOpenRef.current &&
                Date.now() - lastScrollTimeRef.current > 500
            ) {
                const step = stepSize();
                const track = trackRef.current;
                if (!step || !track) return;
                const current = Math.round(track.scrollLeft / step);
                goToAbsolute(current + 1, true);
            }
        }, 3000);
    };

    const restartAuto = () => {
        stopAuto();
        if (resumeTimeoutRef.current) clearTimeout(resumeTimeoutRef.current);
        resumeTimeoutRef.current = setTimeout(() => {
            if (!galleryOpenRef.current) startAuto();
        }, 1800);
    };

    /* ===== Gallery ===== */
    const showGalleryImage = (index) => {
        setGalleryIndex(((index + GTP_COUNT) % GTP_COUNT));
    };

    const openGallery = (index) => {
        if (index < 0 || index >= GTP_COUNT) return;
        lastFocusedRef.current = document.activeElement;
        stopAuto();
        if (resumeTimeoutRef.current) clearTimeout(resumeTimeoutRef.current);
        showGalleryImage(index);
        setGalleryOpen(true);
    };

    const closeGallery = () => {
        setGalleryOpen(false);
        restartAuto();
    };

    const galleryNextImage = () => showGalleryImage(galleryIndexRef.current + 1);
    const galleryPrevImage = () => showGalleryImage(galleryIndexRef.current - 1);

    /* Body lock + focus management when gallery opens/closes */
    useEffect(() => {
        document.body.classList.toggle("gtp-gallery-active", galleryOpen);

        if (galleryOpen) {
            // Move focus into the open gallery after the class flips display to flex.
            const t = setTimeout(() => galleryCloseRef.current?.focus(), 50);
            return () => clearTimeout(t);
        } else {
            // Restore focus to whatever opened the gallery.
            if (lastFocusedRef.current && typeof lastFocusedRef.current.focus === "function") {
                lastFocusedRef.current.focus();
            }
            if (resumeTimeoutRef.current) clearTimeout(resumeTimeoutRef.current);
            restartAuto();
        }
    }, [galleryOpen]);

    /* ===== 2. MAIN SLIDER SETUP (drag, click, scroll, hover, auto) ===== */
    useEffect(() => {
        const track = trackRef.current;
        if (!track) return;

        // Initialise position + start auto after first paint
        const initTimer = requestAnimationFrame(() => {
            goToAbsolute(GTP_COUNT, false);
            updateDots();
            startAuto();
        });

        const handleMouseEnter = () => stopAuto();
        const handleMouseLeave = () => {
            if (!draggingRef.current) restartAuto();
        };
        const handleScroll = () => {
            lastScrollTimeRef.current = Date.now();
            if (!draggingRef.current && !transitioningRef.current) normaliseScroll();
            updateDots();
        };

        const handlePointerDown = (event) => {
            if (event.pointerType === "mouse" && event.button !== 0) return;

            draggingRef.current = true;
            dragMovedRef.current = false;
            pointerIdRef.current = event.pointerId;
            startXRef.current = event.clientX;
            startScrollRef.current = track.scrollLeft;

            if (clickSuppressionTimerRef.current) clearTimeout(clickSuppressionTimerRef.current);
            track.classList.add("gtp-dragging");

            stopAuto();
            if (resumeTimeoutRef.current) clearTimeout(resumeTimeoutRef.current);
        };

        const handlePointerMove = (event) => {
            if (!draggingRef.current || event.pointerId !== pointerIdRef.current) return;

            const distance = event.clientX - startXRef.current;

            if (Math.abs(distance) > 6) dragMovedRef.current = true;

            if (dragMovedRef.current) {
                track.scrollLeft = startScrollRef.current - distance;
                normaliseScroll();
            }
        };

        const endDrag = (event) => {
            if (!draggingRef.current) return;
            if (event && event.pointerId !== pointerIdRef.current) return;

            draggingRef.current = false;
            pointerIdRef.current = null;
            track.classList.remove("gtp-dragging");

            const moved = dragMovedRef.current;

            if (moved) {
                const step = stepSize();
                if (step) {
                    const nearest = Math.round(track.scrollLeft / step);
                    goToAbsolute(nearest, true);
                }
            }

            updateDots();
            restartAuto();

            // Keep the drag flag active briefly after pointerup so a drag never opens the gallery.
            if (clickSuppressionTimerRef.current) clearTimeout(clickSuppressionTimerRef.current);
            clickSuppressionTimerRef.current = setTimeout(() => {
                dragMovedRef.current = false;
            }, 180);
        };

        const handleClick = (event) => {
            const card = event.target.closest(".gtp-card");
            if (!card || !track.contains(card)) return;

            if (dragMovedRef.current) {
                event.preventDefault();
                event.stopPropagation();
                return;
            }

            const index = Number(card.dataset.projectIndex);
            if (Number.isInteger(index)) openGallery(index);
        };

        const handleDragStart = (event) => event.preventDefault();

        track.addEventListener("mouseenter", handleMouseEnter);
        track.addEventListener("mouseleave", handleMouseLeave);
        track.addEventListener("scroll", handleScroll, { passive: true });
        track.addEventListener("pointerdown", handlePointerDown);
        track.addEventListener("pointermove", handlePointerMove);
        track.addEventListener("pointerup", endDrag);
        track.addEventListener("pointercancel", endDrag);
        track.addEventListener("click", handleClick);
        track.addEventListener("dragstart", handleDragStart);

        return () => {
            if (initTimer) cancelAnimationFrame(initTimer);
            stopAuto();
            if (resumeTimeoutRef.current) clearTimeout(resumeTimeoutRef.current);
            if (clickSuppressionTimerRef.current) clearTimeout(clickSuppressionTimerRef.current);
            track.removeEventListener("mouseenter", handleMouseEnter);
            track.removeEventListener("mouseleave", handleMouseLeave);
            track.removeEventListener("scroll", handleScroll);
            track.removeEventListener("pointerdown", handlePointerDown);
            track.removeEventListener("pointermove", handlePointerMove);
            track.removeEventListener("pointerup", endDrag);
            track.removeEventListener("pointercancel", endDrag);
            track.removeEventListener("click", handleClick);
            track.removeEventListener("dragstart", handleDragStart);
        };
    }, []);

    /* ===== 3. KEYBOARD NAVIGATION ===== */
    useEffect(() => {
        const handleKeydown = (event) => {
            if (galleryOpenRef.current) {
                if (event.key === "Escape") {
                    event.preventDefault();
                    closeGallery();
                } else if (event.key === "ArrowRight") {
                    event.preventDefault();
                    galleryNextImage();
                } else if (event.key === "ArrowLeft") {
                    event.preventDefault();
                    galleryPrevImage();
                }
                return;
            }

            // Cards also open with Enter or Space when focused.
            const card = event.target.closest && event.target.closest("#gtp-track .gtp-card");
            if (card && (event.key === "Enter" || event.key === " ")) {
                event.preventDefault();
                openGallery(Number(card.dataset.projectIndex));
            }
        };

        document.addEventListener("keydown", handleKeydown);
        return () => document.removeEventListener("keydown", handleKeydown);
    }, []);

    /* ===== 4. GALLERY TOUCH SWIPE ===== */
    useEffect(() => {
        const content = galleryContentRef.current;
        if (!content) return;

        let touchStartX = 0;

        const handleTouchStart = (event) => {
            if (event.touches.length) touchStartX = event.touches[0].clientX;
        };
        const handleTouchEnd = (event) => {
            if (!event.changedTouches.length) return;
            const distance = event.changedTouches[0].clientX - touchStartX;
            if (Math.abs(distance) < 50) return;
            if (distance < 0) galleryNextImage();
            else galleryPrevImage();
        };

        content.addEventListener("touchstart", handleTouchStart, { passive: true });
        content.addEventListener("touchend", handleTouchEnd, { passive: true });

        return () => {
            content.removeEventListener("touchstart", handleTouchStart);
            content.removeEventListener("touchend", handleTouchEnd);
        };
    }, []);

    /* ===== 5. RESIZE ===== */
    useEffect(() => {
        const handleResize = () => {
            stopAuto();
            const index = currentIndex();
            requestAnimationFrame(() => {
                goToAbsolute(GTP_COUNT + index, false);
                startAuto();
            });
        };

        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    /* ===== 6. GALLERY BACKDROP CLICK ===== */
    const handleGalleryBackdropClick = (event) => {
        if (event.target === galleryRef.current) closeGallery();
    };

    const activeProject = GTP_PROJECTS[galleryIndex] || GTP_PROJECTS[0];

    return (
        <>
            {/* PROJECT SECTION START */}
            {/* ===== OUR TOP PROJECTS ===== */}
            <section className="gtp-section" id="gtp-project-section">
                <div className="container-fluid px-3 px-lg-5">
                    <h2 className="gtp-heading">
                        Our Top  <span style={{ paddingLeft: "5px" }}></span>
                        <span className="gtp-heading-red">{animatedWord}</span>
                        <span className="gtp-cursor"></span>
                        <span style={{ paddingLeft: "5px" }}></span> Projects
                    </h2>

                    <div className="gtp-slider-wrapper">
                        <div className="gtp-slider-track" id="gtp-track" ref={trackRef}>
                            {RENDER_PROJECTS.map((project, i) => {
                                const projectIndex = i % GTP_COUNT;
                                return (
                                    <article
                                        key={i}
                                        className="gtp-card"
                                        data-project-index={String(projectIndex)}
                                        role="button"
                                        tabIndex={0}
                                        aria-label={"View " + project.name}
                                    >
                                        <img
                                            className="gtp-card-img"
                                            src={imgSrc(project.image)}
                                            alt={project.alt || project.name}
                                            draggable={false}
                                            loading="lazy"
                                         decoding="async"/>
                                        <h3 className="gtp-card-title">{project.name}</h3>
                                    </article>
                                );
                            })}
                        </div>
                    </div>

                    <div className="gtp-dots">
                        {GTP_PROJECTS.map((project, index) => (
                            <button
                                key={index}
                                type="button"
                                className={"gtp-dot" + (index === activeDot ? " gtp-dot-active" : "")}
                                aria-label={"View project " + (index + 1) + ": " + project.name}
                                aria-current={index === activeDot ? "true" : undefined}
                                onClick={() => {
                                    goToOriginal(index);
                                    restartAuto();
                                }}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== FULL-SCREEN GALLERY ===== */}
            <div
                id="gtp-gallery"
                ref={galleryRef}
                role="dialog"
                aria-modal="true"
                aria-label="Project image gallery"
                aria-hidden={!galleryOpen}
                tabIndex={-1}
                className={galleryOpen ? "gtp-gallery-open" : ""}
                onClick={handleGalleryBackdropClick}
            >
                <button
                    type="button"
                    className="gtp-gallery-close"
                    ref={galleryCloseRef}
                    aria-label="Close gallery"
                    onClick={closeGallery}
                >
                    &times;
                </button>

                <div className="gtp-gallery-counter">
                    {galleryIndex + 1} / {GTP_COUNT}
                </div>

                <button
                    type="button"
                    className="gtp-gallery-prev"
                    aria-label="Previous image"
                    onClick={galleryPrevImage}
                >
                    &#8249;
                </button>

                <div className="gtp-gallery-content" ref={galleryContentRef}>
                    <img
                        className="gtp-gallery-image"
                        src={imgSrc(activeProject.image)}
                        alt={activeProject.alt || activeProject.name}
                     loading="lazy" decoding="async"/>
                    <div className="gtp-gallery-caption">{activeProject.name}</div>
                </div>

                <button
                    type="button"
                    className="gtp-gallery-next"
                    aria-label="Next image"
                    onClick={galleryNextImage}
                >
                    &#8250;
                </button>
            </div>
            {/* PROJECT SECTION END */}
        </>
    );
};

export default OurProjects;

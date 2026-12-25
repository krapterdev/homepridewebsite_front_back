'use client';

import React, { useEffect, useRef } from "react";
import "./BeforeAfter.css";
const BeforeImg = "/before.webp";
const AfterImg = "/after.webp";

const BeforeAfter = () => {
    const frameRef = useRef(null);
    const canvasRef = useRef(null);
    const fallbackRef = useRef(null);

    useEffect(() => {
        const frame = frameRef.current;
        const canvas = canvasRef.current;
        const fallback = fallbackRef.current;
        if (!frame || !canvas || !fallback) return;

        const ctx = canvas.getContext("2d", { alpha: false });
        if (!ctx) return;

        // IMAGE 1 = BEFORE
        // IMAGE 2 = AFTER
        const before = new Image();
        const after = new Image();

        before.src = BeforeImg.src || BeforeImg;
        after.src = AfterImg.src || AfterImg;

        const PIXEL = 12;
        const TRANSITION_DURATION = 2600;
        const HOLD_DURATION = 1100;

        let width = 0;
        let height = 0;
        let dpr = 1;
        let prepared = false;
        let visible = true;
        let raf = 0;
        let start = 0;
        let cycleDuration = TRANSITION_DURATION + HOLD_DURATION;
        let buffers = [];

        const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

        // Deterministic random value for each pixel.
        function noise(x, y) {
            const n = Math.sin(x * 127.1 + y * 311.7 + 74.7) * 43758.5453;
            return n - Math.floor(n);
        }

        function drawCover(target, image, w, h) {
            const scale = Math.max(w / image.naturalWidth, h / image.naturalHeight);
            const sw = w / scale;
            const sh = h / scale;

            target.drawImage(
                image,
                (image.naturalWidth - sw) / 2,
                (image.naturalHeight - sh) / 2,
                sw, sh,
                0, 0, w, h
            );
        }

        function setup() {
            if (!before.naturalWidth || !after.naturalWidth) return false;

            const rect = frame.getBoundingClientRect();
            if (!rect.width || !rect.height) return false;

            width = rect.width;
            height = rect.height;
            dpr = Math.min(window.devicePixelRatio || 1, 1.5);

            canvas.width = Math.round(width * dpr);
            canvas.height = Math.round(height * dpr);
            canvas.style.width = width + "px";
            canvas.style.height = height + "px";

            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            buffers = [];

            [before, after].forEach(image => {
                const off = document.createElement("canvas");
                off.width = Math.ceil(width);
                off.height = Math.ceil(height);

                const offCtx = off.getContext("2d", { alpha: false });
                drawCover(offCtx, image, off.width, off.height);
                buffers.push(off);
            });

            prepared = true;
            fallback.style.visibility = "hidden";
            drawImage(0);

            return true;
        }

        function drawImage(index) {
            ctx.globalAlpha = 1;
            ctx.imageSmoothingEnabled = true;
            ctx.clearRect(0, 0, width, height);
            ctx.drawImage(buffers[index], 0, 0, width, height);
        }

        function drawTransition(progress, fromIndex, toIndex) {
            const from = buffers[fromIndex];
            const to = buffers[toIndex];

            ctx.globalAlpha = 1;
            ctx.imageSmoothingEnabled = true;
            ctx.clearRect(0, 0, width, height);
            ctx.drawImage(from, 0, 0, width, height);

            const columns = Math.ceil(width / PIXEL);
            const rows = Math.ceil(height / PIXEL);

            // Left-to-right travelling front.
            const front = progress * (columns + 9) - 9;

            for (let col = 0; col < columns; col++) {
                const local = clamp(front - col, 0, 1);

                if (local <= 0) continue;

                for (let row = 0; row < rows; row++) {
                    // Stagger pixel changes inside each vertical strip.
                    const variation = noise(col, row) * 0.32;
                    const pixelProgress = clamp(
                        (local - variation) / (1 - variation),
                        0, 1
                    );

                    if (pixelProgress <= 0) continue;

                    const x = col * PIXEL;
                    const y = row * PIXEL;
                    const w = Math.min(PIXEL, width - x);
                    const h = Math.min(PIXEL, height - y);

                    // Pixel squares appear and grow into the new image.
                    const scale = 0.35 + 0.65 * pixelProgress;
                    const dw = w * scale;
                    const dh = h * scale;
                    const dx = x + (w - dw) / 2;
                    const dy = y + (h - dh) / 2;

                    ctx.globalAlpha = pixelProgress;

                    ctx.drawImage(
                        to,
                        x, y, w, h,
                        dx, dy, dw, dh
                    );
                }
            }

            ctx.globalAlpha = 1;

            if (progress >= 1) {
                drawImage(toIndex);
            }
        }

        function render(timestamp) {
            raf = 0;

            if (!visible || !prepared || document.hidden) return;

            if (!start) start = timestamp;

            const elapsed = (timestamp - start) % (cycleDuration * 2);

            let fromIndex;
            let toIndex;
            let progress;

            if (elapsed < TRANSITION_DURATION) {
                fromIndex = 0;
                toIndex = 1;
                progress = elapsed / TRANSITION_DURATION;
            } else if (elapsed < cycleDuration) {
                drawImage(1);
                raf = requestAnimationFrame(render);
                return;
            } else if (elapsed < cycleDuration + TRANSITION_DURATION) {
                fromIndex = 1;
                toIndex = 0;
                progress = (elapsed - cycleDuration) / TRANSITION_DURATION;
            } else {
                drawImage(0);
                raf = requestAnimationFrame(render);
                return;
            }

            drawTransition(progress, fromIndex, toIndex);
            raf = requestAnimationFrame(render);
        }

        function startAnimation() {
            if (!prepared || !visible || raf || document.hidden) return;
            start = 0;
            raf = requestAnimationFrame(render);
        }

        function init() {
            if (!before.naturalWidth || !after.naturalWidth) return;
            if (!setup()) return;
            startAnimation();
        }

        before.onload = init;
        after.onload = init;

        before.onerror = () => {
            fallback.style.visibility = "visible";
            console.error("Before image not found: assests/new-1-1.webp");
        };

        after.onerror = () => {
            fallback.style.visibility = "visible";
            console.error("After image not found: assests/New-2-1.webp");
        };

        if (before.complete && after.complete &&
            before.naturalWidth && after.naturalWidth) {
            init();
        }

        // Responsive canvas.
        let resizeTimer;

        const handleResize = () => {
            clearTimeout(resizeTimer);

            resizeTimer = setTimeout(() => {
                if (!prepared) return;
                setup();
                start = 0;
            }, 180);
        };

        window.addEventListener("resize", handleResize);

        // Stop animation when the tab is hidden.
        const handleVisibility = () => {
            if (document.hidden) {
                cancelAnimationFrame(raf);
                raf = 0;
            } else {
                startAnimation();
            }
        };

        document.addEventListener("visibilitychange", handleVisibility);

        // Reduce work when the section is off-screen.
        let observer;
        if ("IntersectionObserver" in window) {
            observer = new IntersectionObserver(entries => {
                visible = entries[0].isIntersecting;

                if (!visible) {
                    cancelAnimationFrame(raf);
                    raf = 0;
                } else {
                    startAnimation();
                }
            }, { threshold: 0.01 });

            observer.observe(frame);
        }

        return () => {
            cancelAnimationFrame(raf);
            raf = 0;
            window.removeEventListener("resize", handleResize);
            document.removeEventListener("visibilitychange", handleVisibility);
            if (observer) observer.disconnect();
            before.onload = null;
            after.onload = null;
            before.onerror = null;
            after.onerror = null;
        };
    }, []);

    return (
        <>
            {/* start after and before */}
            <section id="homepride-before-after" className="container-fluid px-0">
                <div className="hpba-heading">
                    <span className="hpba-label">BEFORE AND AFTER</span>
                    <h2 className="hpba-title">
                        Transform Your Space with Our Premium Tile Adhesives and Care <br /> Solutions!
                    </h2>
                    <div className="hpba-dots">..................</div>
                </div>
                <div className="hpba-frame" id="hpba-frame" ref={frameRef}>
                    {/* BEFORE IMAGE */}
                    <img
                        id="hpba-fallback"
                        className="hpba-fallback"
                        src="/before.webp"
                        alt="Before tile transformation"
                        loading="lazy"
                        decoding="async"
                        ref={fallbackRef}
                    />
                    {/* Pixel transition */}
                    <canvas
                        id="hpba-canvas"
                        className="hpba-canvas"
                        aria-label="Before and after tile transformation"
                        role="img"
                        ref={canvasRef}
                    />
                </div>
            </section>
            {/* end after before section */}
        </>
    );
};

export default BeforeAfter;
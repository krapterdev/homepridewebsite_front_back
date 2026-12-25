"use client";

import { useState } from "react";
import Image from "next/image";
import styles from "./AboutPage.module.css";

// Desktop: flip on hover. Touch devices: tap to flip/unflip.
// Keyboard users can activate a card with Enter/Space.
export default function PhilosophyCards({ items = [] }) {
  const [flippedIds, setFlippedIds] = useState([]);

  const toggleOnTapOrKeyboard = (event, id) => {
    const mouseHoverAvailable = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;

    // Desktop mouse uses CSS hover; clicking is reserved for touch/keyboard.
    if (mouseHoverAvailable && event.detail !== 0) return;

    setFlippedIds((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  return (
    <div className={styles["hp-about-flip-grid"]}>
      {items.map((item) => {
        const flipped = flippedIds.includes(item.id);
        return (
          <button
            key={item.id}
            type="button"
            className={[
              styles["hp-about-flip-card"],
              flipped ? styles["hp-about-flip-card--flipped"] : "",
            ]
              .filter(Boolean)
              .join(" ")}
            onClick={(event) => toggleOnTapOrKeyboard(event, item.id)}
            aria-label={`${item.title}. Flip card to read more.`}
            aria-pressed={flipped}
          >
            <span className={styles["hp-about-flip-card-inner"]}>
              <span className={`${styles["hp-about-flip-face"]} ${styles["hp-about-flip-front"]}`}>
                <Image
                  src={item.image}
                  alt=""
                  fill
                  sizes="(max-width: 560px) 90vw, (max-width: 760px) 33vw, 30vw"
                  className={styles["hp-about-flip-image"]}
                />
                <span className={styles["hp-about-flip-front-overlay"]} aria-hidden="true" />
                <span className={styles["hp-about-flip-front-title"]}>{item.title}</span>
              </span>
              <span className={`${styles["hp-about-flip-face"]} ${styles["hp-about-flip-back"]}`}>
                <span className={styles["hp-about-flip-back-heading"]}>{item.title}</span>
                <span className={styles["hp-about-flip-back-description"]}>{item.description}</span>
                <span className={styles["hp-about-flip-hint"]}>Tap or press Enter to turn back</span>
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}

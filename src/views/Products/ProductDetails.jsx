
'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import DOMPurify from "dompurify";
import { getProductCategoryUrlSlug, getProductUrl } from "@/lib/productUrl";
import "./ProductDetails.css";

const AUTO_SLIDE_MS = 3500;

// E-commerce style cursor-follow zoom
const handleImagePointerMove = (event) => {
  if (event.pointerType !== "mouse") return;

  const box = event.currentTarget;
  const rect = box.getBoundingClientRect();

  if (!rect.width || !rect.height) return;

  const x = Math.max(
    0,
    Math.min(100, ((event.clientX - rect.left) / rect.width) * 100)
  );

  const y = Math.max(
    0,
    Math.min(100, ((event.clientY - rect.top) / rect.height) * 100)
  );

  box.style.setProperty("--hp-pd-zoom-x", `${x}%`);
  box.style.setProperty("--hp-pd-zoom-y", `${y}%`);
};

const resetImageZoom = (event) => {
  event.currentTarget.style.removeProperty("--hp-pd-zoom-x");
  event.currentTarget.style.removeProperty("--hp-pd-zoom-y");
};

const resolveProductImage = (source) => {
  if (typeof source !== "string" || !source.trim()) return "";

  const path = source.trim().replace(/\\/g, "/");

  const srcAssetMatch = path.match(
    /(?:^|\/)src\/assets\/products\/(.+)$/
  );

  if (srcAssetMatch) {
    return `/products/${srcAssetMatch[1]}`;
  }

  return path;
};

const sanitizeHtml = (html) => {
  const input = String(html || "");
  if (!input) return "";
  return input
    .replace(/<style[\s\S]*?>[\s\S]*?<\/style>/gi, "")
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "")
    .replace(/\son\w+\s*=\s*(['"]).*?\1/gi, "");
};

const slugifyTag = (tag) =>
  String(tag || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

// First image in images[] becomes the main product image.
const getProductImages = (product) => {
  if (!product) return [];

  const sources =
    Array.isArray(product.images) && product.images.length > 0
      ? product.images
      : product.image
        ? [product.image]
        : [];

  return sources
    .map((image, idx) => {
      const originalSrc =
        typeof image === "string"
          ? image
          : image?.src || image?.url;

      const src = resolveProductImage(originalSrc);

      if (!src) return null;

      return {
        src,
        alt:
          (typeof image === "object" && image?.alt) ||
          (Array.isArray(product.imageAlts) && product.imageAlts[idx]) ||
          product.seo?.title ||
          product.name,
      };
    })
    .filter(Boolean);
};

const productLink = (item) => getProductUrl(item);

const formatCategory = (slug = "") =>
  slug
    .split("-")
    .filter(Boolean)
    .map(
      (word) =>
        word.charAt(0).toUpperCase() + word.slice(1)
    )
    .join(" ");

const formatInfoValue = (value) => {
  if (Array.isArray(value)) return value.join(", ");
  if (value === null || value === undefined) return "";
  if (typeof value === "object") {
    return Object.values(value).join(", ");
  }

  return String(value);
};

export default function ProductDetails({ products = [] }) {
  const params = useParams();
  const categorySlug = params?.categorySlug;
  const productSlug = params?.productSlug;

  const [activeTab, setActiveTab] = useState("description");
  const [imageOpen, setImageOpen] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [popupImageIndex, setPopupImageIndex] = useState(0);
  const [tdsOpen, setTdsOpen] = useState(false);
  const [carouselPaused, setCarouselPaused] = useState(false);

  const carouselRef = useRef(null);

  const product = products.find(
    (item) =>
      getProductCategoryUrlSlug(item.categorySlug) === getProductCategoryUrlSlug(categorySlug) &&
      item.slug === productSlug
  );

  const [cleanShortDescription, setCleanShortDescription] = useState(() =>
    sanitizeHtml(product?.shortDescription || "")
  );
  const [cleanDescription, setCleanDescription] = useState(() =>
    sanitizeHtml(product?.description || product?.shortDescription || "")
  );

  useEffect(() => {
    const rawShort = product?.shortDescription || "";
    const rawDesc = product?.description || product?.shortDescription || "";
    if (typeof DOMPurify?.sanitize === "function") {
      setCleanShortDescription(DOMPurify.sanitize(rawShort, { FORBID_TAGS: ["style", "script"] }));
      setCleanDescription(DOMPurify.sanitize(rawDesc, { FORBID_TAGS: ["style", "script"] }));
    } else {
      setCleanShortDescription(sanitizeHtml(rawShort));
      setCleanDescription(sanitizeHtml(rawDesc));
    }
  }, [product?.shortDescription, product?.description]);

  // Dynamic product image gallery
  const galleryImages = useMemo(
    () => getProductImages(product),
    [product]
  );

  const selectedImage =
    galleryImages[activeImageIndex] || galleryImages[0];

  const popupImage =
    galleryImages[popupImageIndex] || selectedImage;

  const openImagePreview = () => {
    setPopupImageIndex(activeImageIndex);
    setImageOpen(true);
  };

  // Related Products
  const relatedProducts = useMemo(() => {
    if (!product) return [];

    const otherProducts = products.filter(
      (item) =>
        !(
          item.categorySlug === product.categorySlug &&
          item.slug === product.slug
        )
    );

    const sameCategory = otherProducts.filter(
      (item) =>
        item.categorySlug === product.categorySlug
    );

    const otherCategories = otherProducts.filter(
      (item) =>
        item.categorySlug !== product.categorySlug
    );

    return [...sameCategory, ...otherCategories].slice(0, 12);
  }, [product]);

  // Related Products Carousel
  const slideCarousel = useCallback((direction) => {
    const track = carouselRef.current;
    if (!track) return;

    const card = track.querySelector(".hp-pd-related-card");
    if (!card) return;

    const maxScroll = Math.max(
      0,
      track.scrollWidth - track.clientWidth
    );

    if (maxScroll < 2) return;

    const gap =
      parseFloat(window.getComputedStyle(track).columnGap) || 0;

    const step = card.getBoundingClientRect().width + gap;
    const current = track.scrollLeft;

    const next =
      direction > 0
        ? current >= maxScroll - 4
          ? 0
          : Math.min(maxScroll, current + step)
        : current <= 4
          ? maxScroll
          : Math.max(0, current - step);

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    track.scrollTo({
      left: next,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }, []);

  // Reset on product change
  useEffect(() => {
    setActiveTab("description");
    setImageOpen(false);
    setActiveImageIndex(0);
    setPopupImageIndex(0);
    setTdsOpen(false);
    setCarouselPaused(false);

    if (carouselRef.current) {
      carouselRef.current.scrollLeft = 0;
    }

    window.scrollTo({ top: 0, behavior: "auto" });
  }, [categorySlug, productSlug]);

  // Auto-slide related products
  useEffect(() => {
    if (carouselPaused || relatedProducts.length < 2) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      if (!document.hidden) slideCarousel(1);
    }, AUTO_SLIDE_MS);

    return () => window.clearInterval(timer);
  }, [carouselPaused, relatedProducts.length, slideCarousel]);

  // Popup scroll lock + ESC close
  useEffect(() => {
    if (!imageOpen && !tdsOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const closeOnEscape = (event) => {
      if (event.key === "Escape") {
        setImageOpen(false);
        setTdsOpen(false);
      }
    };

    window.addEventListener("keydown", closeOnEscape);

    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = previousOverflow;
    };
  }, [imageOpen, tdsOpen]);

  if (!product) {
    return (
      <main className="hp-pd-page hp-pd-not-found">
        <h1>Product Not Found</h1>

        <Link
          href="/products"
          className="hp-button hp-yellow-red-button hp-button--medium"
        >
          Return to Product Page
        </Link>
      </main>
    );
  }

  const additionalEntries = Object.entries(
    product.additionalInfo || {}
  ).filter(
    ([, value]) =>
      value !== null &&
      value !== undefined &&
      value !== ""
  );

  const tdsLink =
    product.tdsUrl || product.tdsPdf || product.tdsLink || "";

  return (
    <main className="hp-pd-page">
      {/* SECTION 1: PRODUCT GALLERY & SUMMARY */}
      <section
        className="hp-pd-container hp-pd-hero"
        aria-labelledby="hp-pd-title"
      >
        <div className="hp-pd-gallery">
          {/* Image zoom popup button */}
          <button
            type="button"
            className="hp-pd-zoom-button"
            onClick={openImagePreview}
            aria-label={`Enlarge image of ${product.name}`}
          >
            <svg
              viewBox="0 0 24 24"
              width="20"
              height="20"
              aria-hidden="true"
            >
              <circle cx="10.8" cy="10.8" r="6.2" />
              <path d="m15.4 15.4 5.2 5.2" />
            </svg>
          </button>

          {/* Main product image */}
          <button
            type="button"
            className="hp-pd-image-button"
            onClick={openImagePreview}
            onPointerEnter={handleImagePointerMove}
            onPointerMove={handleImagePointerMove}
            onPointerLeave={resetImageZoom}
            aria-label={`View larger ${product.name} product image`}
          >
            <img
              src={selectedImage?.src || ""}
              alt={selectedImage?.alt || product.name}
              className="hp-pd-main-image"
             loading="lazy" decoding="async"/>
          </button>

          {/* Multiple image thumbnails */}
          {galleryImages.length > 1 && (
            <div
              className="hp-pd-thumbnails"
              aria-label={`${product.name} product images`}
            >
              {galleryImages.map((image, index) => (
                <button
                  key={`${image.src}-${index}`}
                  type="button"
                  className={`hp-pd-thumbnail ${activeImageIndex === index
                    ? "hp-pd-thumbnail-active"
                    : ""
                    }`}
                  onClick={() => setActiveImageIndex(index)}
                  aria-label={`View product image ${index + 1
                    } of ${galleryImages.length}`}
                  aria-pressed={activeImageIndex === index}
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    loading="lazy"
                   decoding="async"/>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Summary */}
        <div className="hp-pd-summary">
          <h1 id="hp-pd-title">{product.name}</h1>

          {cleanShortDescription && (
            <div
              className="hp-pd-short-description"
              dangerouslySetInnerHTML={{
                __html: cleanShortDescription,
              }}
            />
          )}

          <div className="hp-pd-actions">
            {tdsLink && (
              <button
                type="button"
                className="hp-pd-button hp-pd-button-red"
                onClick={() => setTdsOpen(true)}
                aria-haspopup="dialog"
              >
                Download TDS
              </button>
            )}

            <a
              className="hp-pd-button hp-pd-button-red"
              href="tel:+919818864756"
            >
              Contact To Expert
            </a>
          </div>

          <dl className="hp-pd-meta">
            {product.skuNo && (
              <div>
                <dt>SKU:</dt>
                <dd>{product.skuNo}</dd>
              </div>
            )}

            <div>
              <dt>CATEGORY:</dt>
              <dd>
                <Link href={`/product-category/${getProductCategoryUrlSlug(product.categorySlug)}`}>
                  {product.categoryName || formatCategory(product.categorySlug)}
                </Link>
              </dd>
            </div>

            {product.tags?.length > 0 && (
              <div>
                <dt>TAGS:</dt>
                <dd>
                  {product.tags.map((tag, idx) => (
                    <span key={`${tag}-${idx}`}>
                      {idx > 0 ? ", " : ""}
                      <Link href={`/product-tag/${slugifyTag(tag)}`}>{tag}</Link>
                    </span>
                  ))}
                </dd>
              </div>
            )}

            <div>
              <dt>BRAND:</dt>
              <dd>
                <Link href="/brand/homepride">{product.brand || "Home Pride"}</Link>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* SECTION 2: PRODUCT DETAILS TABS */}
      <section
        className="hp-pd-container hp-pd-detail-section"
        aria-label="Product details"
      >
        <div
          className="hp-pd-tabs"
          role="tablist"
          aria-label="Product information tabs"
        >
          <button
            type="button"
            id="hp-pd-tab-description"
            role="tab"
            aria-selected={activeTab === "description"}
            aria-controls="hp-pd-panel-description"
            className={`hp-pd-tab ${activeTab === "description"
              ? "hp-pd-tab-active"
              : ""
              }`}
            onClick={() => setActiveTab("description")}
          >
            Description
          </button>

          <button
            type="button"
            id="hp-pd-tab-additional"
            role="tab"
            aria-selected={activeTab === "additional"}
            aria-controls="hp-pd-panel-additional"
            className={`hp-pd-tab ${activeTab === "additional"
              ? "hp-pd-tab-active"
              : ""
              }`}
            onClick={() => setActiveTab("additional")}
          >
            Additional Information
          </button>
        </div>

        {activeTab === "description" ? (
          <div
            id="hp-pd-panel-description"
            role="tabpanel"
            aria-labelledby="hp-pd-tab-description"
            className="hp-pd-tab-panel hp-pd-rich-content"
          >
            <div
              dangerouslySetInnerHTML={{
                __html: cleanDescription,
              }}
            />

            {product.features?.length > 0 && (
              <div className="hp-pd-feature-block">
                <h2>Key Features</h2>

                <ul>
                  {product.features.map((feature, index) => (
                    <li key={`${index}-${feature}`}>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ) : (
          <div
            id="hp-pd-panel-additional"
            role="tabpanel"
            aria-labelledby="hp-pd-tab-additional"
            className="hp-pd-tab-panel"
          >
            {additionalEntries.length > 0 ? (
              <div className="hp-pd-table-scroll">
                <table className="hp-pd-info-table">
                  <tbody>
                    {additionalEntries.map(([label, value]) => (
                      <tr key={label}>
                        <th scope="row">{label}</th>
                        <td>{formatInfoValue(value)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="hp-pd-no-info">
                Additional information for this product is not
                available yet.
              </p>
            )}
          </div>
        )}
      </section>

      {/* SECTION 3: RELATED PRODUCTS */}
      {relatedProducts.length > 0 && (
        <section
          className="hp-pd-container hp-pd-related"
          aria-labelledby="hp-pd-related-title"
        >
          <div className="hp-pd-related-heading">
            <h2 id="hp-pd-related-title">
              Related Products
            </h2>

            {relatedProducts.length > 1 && (
              <div
                className="hp-pd-carousel-controls"
                aria-label="Carousel controls"
              >
                <button
                  type="button"
                  onClick={() => slideCarousel(-1)}
                  aria-label="Previous products"
                >
                  &#8249;
                </button>

                <button
                  type="button"
                  onClick={() => slideCarousel(1)}
                  aria-label="Next products"
                >
                  &#8250;
                </button>
              </div>
            )}
          </div>

          <div
            ref={carouselRef}
            className="hp-pd-related-track"
            aria-label="Related product list"
            onMouseEnter={() => setCarouselPaused(true)}
            onMouseLeave={() => setCarouselPaused(false)}
            onFocusCapture={() => setCarouselPaused(true)}
            onBlurCapture={(event) => {
              if (
                !event.currentTarget.contains(
                  event.relatedTarget
                )
              ) {
                setCarouselPaused(false);
              }
            }}
            onTouchStart={() => setCarouselPaused(true)}
            onTouchEnd={() => setCarouselPaused(false)}
          >
            {relatedProducts.map((item) => (
              <Link
                key={`${item.categorySlug}-${item.slug}`}
                href={productLink(item)}
                className="hp-pd-related-card"
              >
                <span className="hp-pd-related-image">
                  <img
                    src={
                      getProductImages(item)[0]?.src || ""
                    }
                    alt={item.name}
                    loading="lazy"
                   decoding="async"/>
                </span>

                <span className="hp-pd-related-name">
                  {item.name}
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* TDS PDF PREVIEW */}
      {tdsOpen && (
        <div
          className="hp-pd-pdf-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setTdsOpen(false);
            }
          }}
        >
          <div
            className="hp-pd-pdf-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="hp-pd-pdf-title"
          >
            <div className="hp-pd-pdf-header">
              <h2 id="hp-pd-pdf-title">
                {product.name} — TDS
              </h2>

              <div className="hp-pd-pdf-header-actions">
                {tdsLink && (
                  <a
                    href={tdsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open PDF
                  </a>
                )}

                <button
                  type="button"
                  onClick={() => setTdsOpen(false)}
                  aria-label="Close PDF preview"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M18 6L6 18M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            {tdsLink ? (
              <iframe
                title={`TDS preview for ${product.name}`}
                src={tdsLink}
                className="hp-pd-pdf-frame"
              />
            ) : (
              <p>
                Is product ka TDS PDF link abhi add nahi hua hai.
              </p>
            )}

            {tdsLink && (
              <p className="hp-pd-pdf-note">
                If the PDF does not display here,
                select{" "}
                <a
                  href={tdsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open PDF
                </a>
                .
              </p>
            )}
          </div>
        </div>
      )}

      {/* MULTIPLE IMAGE POPUP */}
      {imageOpen && (
        <div
          className="hp-pd-lightbox-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setImageOpen(false);
            }
          }}
        >
          <div
            className="hp-pd-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={`${product.name} image preview`}
          >
            <button
              type="button"
              onClick={() => setImageOpen(false)}
              aria-label="Close image preview"
            >
              &times;
            </button>

            <div className="hp-pd-lightbox-media">
              <img
                src={popupImage?.src || ""}
                alt={popupImage?.alt || product.name}
               loading="lazy" decoding="async"/>
            </div>

            {galleryImages.length > 1 && (
              <div
                className="hp-pd-popup-thumbnails"
                aria-label="Choose an image in popup"
              >
                {galleryImages.map((image, index) => (
                  <button
                    key={`${image.src}-${index}`}
                    type="button"
                    className={`hp-pd-popup-thumbnail ${popupImageIndex === index
                      ? "hp-pd-popup-thumbnail-active"
                      : ""
                      }`}
                    onClick={() => setPopupImageIndex(index)}
                    aria-label={`Show image ${index + 1
                      } of ${galleryImages.length
                      } in popup`}
                    aria-pressed={
                      popupImageIndex === index
                    }
                  >
                    <img
                      src={image.src}
                      alt={image.alt}
                      loading="lazy"
                     decoding="async"/>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
}

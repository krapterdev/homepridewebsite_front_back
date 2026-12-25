'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import {
  ArrowDownToLine,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  FileText,
  Layers3,
  Maximize2,
  Minimize2,
  Minus,
  PanelLeftClose,
  PanelLeftOpen,
  Plus,
  X,
} from 'lucide-react';
import 'react-pdf/dist/Page/TextLayer.css';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import './HomePridePdfViewer.css';

// Use React-PDF's matching PDF.js worker. Keep this in the SAME file as Document/Page.
pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url,
).toString();

// SAME items and paths as your navbar (public/pdf/... on disk).
export const colourLinks = [
  ['Grout Color Shades', '/pdf/Grout Shades Card.pdf'],
  ['Epoxy Color Shades', '/pdf/Epoxy Shades Card.pdf'],
  ['Catalogue PDF', '/pdf/Catalogue.pdf'],
];

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

// Works with Vite's BASE_URL, including deployments under a subfolder.
function publicPdfUrl(path) {
  return `/${path.replace(/^\/+/, '')}`;
}

/**
 * Props:
 * - open: boolean
 * - activeIndex: 0 | 1 | 2
 * - onClose: () => void
 * - onFileChange: (index: number) => void
 */
export default function HomePridePdfViewer({
  open,
  activeIndex = 0,
  onClose,
  onFileChange,
  files = colourLinks,
}) {
  const [pageNumber, setPageNumber] = useState(1);
  const [numPages, setNumPages] = useState(0);
  const [pageInput, setPageInput] = useState('1');
  const [zoom, setZoom] = useState(100);
  const [direction, setDirection] = useState('next');
  const [stageWidth, setStageWidth] = useState(900);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [loadError, setLoadError] = useState('');
  const viewerRef = useRef(null);
  const stageRef = useRef(null);
  const closeRef = useRef(null);
  const touchStartRef = useRef(null);

  const activeFiles = Array.isArray(files) && files.length > 0 ? files : colourLinks;
  const selected = activeFiles[activeIndex] || activeFiles[0];
  const [documentTitle, relativePdfPath] = selected;
  const pdfUrl = publicPdfUrl(relativePdfPath);
  const fileName = relativePdfPath.split('/').pop();

  const changePage = useCallback(
    (nextPage) => {
      if (!numPages) return;
      const safe = clamp(Number(nextPage) || 1, 1, numPages);
      if (safe === pageNumber) return;
      setDirection(safe > pageNumber ? 'next' : 'previous');
      stageRef.current?.scrollTo?.({ top: 0, left: 0 });
      setPageNumber(safe);
      setPageInput(String(safe));
    },
    [numPages, pageNumber],
  );

  // Reset document-specific state when switching between PDFs.
  useEffect(() => {
    setPageNumber(1);
    setNumPages(0);
    setPageInput('1');
    setDirection('next');
    setZoom(80);
    setLoadError('');
  }, [activeIndex]);

  // Lock body scrolling and focus the close button only once when opening.
  useEffect(() => {
    if (!open) return undefined;
    const previousOverflow = document.body.style.overflow;
    const previouslyFocused = document.activeElement;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus?.();
    };
  }, [open]);

  // Keyboard navigation does not steal focus when the current page changes.
  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose?.();
        return;
      }
      const tag = event.target?.tagName;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(tag)) return;
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        changePage(pageNumber + 1);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        changePage(pageNumber - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose, changePage, pageNumber]);

  // Fit the PDF into the available viewer width on all devices.
  useEffect(() => {
    if (!open || !stageRef.current) return undefined;
    const observer = new ResizeObserver((entries) => {
      setStageWidth(entries[0].contentRect.width);
    });
    observer.observe(stageRef.current);
    return () => observer.disconnect();
  }, [open, numPages]);

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(document.fullscreenElement === viewerRef.current);
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else if (viewerRef.current?.requestFullscreen) {
        await viewerRef.current.requestFullscreen();
      }
    } catch (err) {
      // Browser may refuse fullscreen; the regular modal still works.
      console.warn('Fullscreen unavailable', err);
    }
  };

  const previewPages = useMemo(() => {
    if (!numPages) return [];
    const visibleCount = Math.min(5, numPages);
    const start = clamp(pageNumber - 2, 1, Math.max(1, numPages - visibleCount + 1));
    return Array.from({ length: visibleCount }, (_, i) => start + i);
  }, [pageNumber, numPages]);

  const fittedWidth = Math.max(210, Math.floor(Math.min(780, stageWidth - 94)));
  // Keep React-PDF's base render size stable and zoom the *visible* sheet in CSS.
  // This avoids PDF canvas or global CSS width rules cancelling zoom-in.
  const displayedWidth = Math.round(fittedWidth * zoom / 100);
  const adjustZoom = (step) => {
    setZoom((current) => clamp(current + step, 50, 200));
  };

  const handleSheetClick = (event) => {
    // PDF external links must remain clickable; text selection should not change pages.
    if (event.target.closest('a, button, input')) return;
    if (window.getSelection()?.toString()) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const relativeX = event.clientX - bounds.left;
    changePage(relativeX < bounds.width / 2 ? pageNumber - 1 : pageNumber + 1);
  };

  const onTouchStart = (event) => {
    const point = event.touches[0];
    touchStartRef.current = { x: point.clientX, y: point.clientY };
  };
  const onTouchEnd = (event) => {
    if (!touchStartRef.current) return;
    const end = event.changedTouches[0];
    const deltaX = end.clientX - touchStartRef.current.x;
    const deltaY = end.clientY - touchStartRef.current.y;
    touchStartRef.current = null;
    if (Math.abs(deltaX) > 60 && Math.abs(deltaX) > Math.abs(deltaY) * 1.25) {
      changePage(deltaX < 0 ? pageNumber + 1 : pageNumber - 1);
    }
  };

  if (!open) return null;

  return (
    <div
      className="hp-pdf-backdrop"
      onMouseDown={(event) => {
        if (event.currentTarget === event.target) onClose?.();
      }}
    >
      <section
        className="hp-pdf-window"
        ref={viewerRef}
        role="dialog"
        aria-modal="true"
        aria-label={`${documentTitle} PDF viewer`}
      >
        <header className="hp-pdf-header">
          <div className="hp-pdf-brand">
            <span className="hp-pdf-mark" aria-hidden="true"><BookOpen size={20} /></span>
            <span className="hp-pdf-brand-text">
              <strong>HOME PRIDE</strong>
              <small>THE PRODUCT LIBRARY</small>
            </span>
          </div>
          <div className="hp-pdf-heading">
            <span className="hp-pdf-eyebrow">DIGITAL BROCHURE</span>
            <h2>{documentTitle}</h2>
          </div>
          <div className="hp-pdf-actions">
            <button
              type="button"
              className="hp-pdf-icon-button hp-pdf-sidebar-toggle"
              aria-label={sidebarOpen ? 'Hide sidebar' : 'Show sidebar'}
              title="Show documents"
              onClick={() => setSidebarOpen((v) => !v)}
            >
              {sidebarOpen ? <PanelLeftClose size={20} /> : <PanelLeftOpen size={20} />}
            </button>
            <a
              className="hp-pdf-download"
              href={pdfUrl}
              download={fileName}
              title={`Download ${documentTitle}`}
            >
              <ArrowDownToLine size={16} /> <span>Download PDF</span>
            </a>
            <button
              type="button"
              className="hp-pdf-icon-button hp-pdf-fullscreen-toggle"
              title={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
              aria-label={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
              onClick={toggleFullscreen}
            >
              {isFullscreen ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
            </button>
            <button
              type="button"
              className="hp-pdf-icon-button hp-pdf-close"
              aria-label="Close PDF viewer"
              title="Close"
              onClick={onClose}
              ref={closeRef}
            ><X size={20} /></button>
          </div>
        </header>

        <Document
          key={activeIndex}
          className="hp-pdf-document"
          file={pdfUrl}
          loading={
            <div className="hp-pdf-state">
              <span className="hp-pdf-spinner" />
              <strong>Preparing your catalogue</strong>
              <span>Loading PDF pages...</span>
            </div>
          }
          error={
            <div className="hp-pdf-state hp-pdf-error">
              <FileText size={32} />
              <strong>PDF could not be opened</strong>
              <span>Check that <code>public/{relativePdfPath}</code> exists and is a valid PDF.</span>
              <a href={pdfUrl} download={fileName}>Try downloading the file</a>
            </div>
          }
          onLoadSuccess={({ numPages: total }) => {
            setNumPages(total);
            setPageNumber(1);
            setPageInput('1');
            setLoadError('');
          }}
          onLoadError={(error) => setLoadError(error?.message || 'Unknown PDF error')}
        >
          <div className="hp-pdf-content">
            <aside className={`hp-pdf-sidebar${sidebarOpen ? ' is-open' : ''}`}>
              <div className="hp-pdf-side-top">
                <div className="hp-pdf-side-label"><Layers3 size={15} /> COLLECTION</div>
                <div className="hp-pdf-file-list">
                  {activeFiles.map(([name], index) => (
                    <button
                      type="button"
                      key={name}
                      className={`hp-pdf-file${index === activeIndex ? ' is-active' : ''}`}
                      onClick={() => {
                        onFileChange?.(index);
                        setSidebarOpen(false);
                      }}
                    >
                      <FileText size={17} />
                      <span>{name}</span>
                      <ChevronRight size={15} className="hp-pdf-file-arrow" />
                    </button>
                  ))}
                </div>
              </div>
              <div className="hp-pdf-side-bottom">
                <div className="hp-pdf-side-label hp-pdf-pages-label">
                  <span>PAGE PREVIEW</span><span>{numPages ? `${pageNumber} / ${numPages}` : '—'}</span>
                </div>
                {numPages > 0 && (
                  <div className="hp-pdf-thumbnails">
                    {previewPages.map((number) => (
                      <button
                        type="button"
                        key={number}
                        onClick={() => {
                          changePage(number);
                          setSidebarOpen(false);
                        }}
                        className={`hp-pdf-thumbnail${pageNumber === number ? ' is-active' : ''}`}
                        aria-label={`Jump to page ${number}`}
                        aria-current={pageNumber === number ? 'page' : undefined}
                      >
                        <span className="hp-pdf-thumb-image">
                          <Page pageNumber={number} width={116} renderTextLayer={false} renderAnnotationLayer={false} loading={<span className="hp-pdf-thumb-loading">Loading...</span>} />
                        </span>
                        <span className="hp-pdf-thumb-number">PAGE {String(number).padStart(2, '0')}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </aside>

            <main className="hp-pdf-main">
              <div
                className="hp-pdf-stage"
                ref={stageRef}
                onTouchStart={onTouchStart}
                onTouchEnd={onTouchEnd}
              >
                <button
                  type="button"
                  aria-label="Previous page"
                  title="Previous page"
                  className="hp-pdf-page-arrow hp-pdf-page-arrow-left"
                  disabled={!numPages || pageNumber <= 1}
                  onClick={() => changePage(pageNumber - 1)}
                ><ChevronLeft size={22} /></button>
                <div className="hp-pdf-paper-wrap" style={{ width: `${displayedWidth}px` }}>
                  <div
                    key={`${activeIndex}-${pageNumber}`}
                    style={{ width: `${fittedWidth}px`, zoom: zoom / 100 }}
                    className={`hp-pdf-sheet hp-pdf-slide-${direction}`}
                    onClick={handleSheetClick}
                    role="button"
                    tabIndex={0}
                    aria-label={`Page ${pageNumber}. Click left or right side to change pages.`}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault();
                        changePage(pageNumber + 1);
                      }
                    }}
                  >
                    <Page
                      key={`page-${activeIndex}-${pageNumber}`}
                      pageNumber={pageNumber}
                      width={fittedWidth}
                      renderTextLayer
                      renderAnnotationLayer={false}
                      loading={<div className="hp-pdf-page-loading">Rendering page...</div>}
                    />
                  </div>
                </div>
                <button
                  type="button"
                  aria-label="Next page"
                  title="Next page"
                  className="hp-pdf-page-arrow hp-pdf-page-arrow-right"
                  disabled={!numPages || pageNumber >= numPages}
                  onClick={() => changePage(pageNumber + 1)}
                ><ChevronRight size={22} /></button>
              </div>
            </main>
          </div>
        </Document>

        <footer className="hp-pdf-toolbar">
          <div className="hp-pdf-toolbar-page">
            <button type="button" aria-label="Previous page" disabled={pageNumber <= 1} onClick={() => changePage(pageNumber - 1)}>
              <ChevronLeft size={19} />
            </button>
            <form
              className="hp-pdf-jump"
              onSubmit={(event) => {
                event.preventDefault();
                changePage(parseInt(pageInput, 10));
              }}
            >
              <span>PAGE</span>
              <input
                aria-label="Jump to page number"
                type="number"
                min="1"
                max={numPages || 1}
                value={pageInput}
                onChange={(event) => setPageInput(event.target.value)}
              />
              <span className="hp-pdf-page-total">/ {numPages || '—'}</span>
            </form>
            <button type="button" aria-label="Next page" disabled={!numPages || pageNumber >= numPages} onClick={() => changePage(pageNumber + 1)}>
              <ChevronRight size={19} />
            </button>
          </div>
          <div className="hp-pdf-range-wrap">
            <span className="hp-pdf-range-start">01</span>
            <input
              type="range"
              min="1"
              max={Math.max(1, numPages)}
              value={pageNumber}
              disabled={numPages <= 1}
              aria-label="PDF page slider"
              onChange={(event) => changePage(Number(event.target.value))}
              style={{ '--hp-progress': `${numPages > 1 ? ((pageNumber - 1) / (numPages - 1)) * 100 : 0}%` }}
            />
            <span className="hp-pdf-range-end">{String(numPages || 1).padStart(2, '0')}</span>
          </div>
          <div className="hp-pdf-zoom">
            <button
              type="button"
              title="Zoom out"
              aria-label="Zoom out"
              disabled={zoom <= 50}
              onClick={() => adjustZoom(-10)}
            ><Minus size={17} /></button>
            <span aria-live="polite">{zoom}%</span>
            <button
              type="button"
              title="Zoom in"
              aria-label="Zoom in"
              disabled={zoom >= 200}
              onClick={() => adjustZoom(10)}
            ><Plus size={17} /></button>
          </div>
        </footer>
        {loadError && <span className="hp-pdf-sr-only" role="alert">{loadError}</span>}
      </section>
    </div>
  );
}

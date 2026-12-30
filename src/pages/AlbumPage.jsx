import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { albumImages } from '../data/album.js';
import PageMetadata from '../components/seo/PageMetadata.jsx';

export default function AlbumPage() {
  const [activeIndex, setActiveIndex] = useState(null);
  const [visibleCount, setVisibleCount] = useState(6);
  const [loadedImages, setLoadedImages] = useState(() => new Set());
  const [hasScrolled, setHasScrolled] = useState(false);
  const dialogRef = useRef(null);
  const loadMoreRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    function handleScroll() {
      setHasScrolled(true);
    }
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sentinel = loadMoreRef.current;
    if (!hasScrolled || !sentinel || visibleCount >= albumImages.length || !('IntersectionObserver' in window)) return undefined;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisibleCount((current) => Math.min(current + 6, albumImages.length));
      }
    }, { rootMargin: '160px 0px' });

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [hasScrolled, visibleCount]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (activeIndex !== null && dialog && !dialog.open) dialog.showModal();
  }, [activeIndex]);

  function moveImage(direction) {
    setActiveIndex((current) => (current + direction + albumImages.length) % albumImages.length);
  }

  const activeImage = activeIndex === null ? null : albumImages[activeIndex];
  const previousImage = activeIndex === null ? null : albumImages[(activeIndex - 1 + albumImages.length) % albumImages.length];
  const nextImage = activeIndex === null ? null : albumImages[(activeIndex + 1) % albumImages.length];
  const visibleImages = albumImages.slice(0, visibleCount);

  function markImageLoaded(src) {
    setLoadedImages((current) => {
      if (current.has(src)) return current;
      const next = new Set(current);
      next.add(src);
      return next;
    });
  }

  return (
    <div className="album-page section">
      <PageMetadata
        title="Plumbing & Water Metering Work Examples | Lee Plumbing"
        description="View selected plumbing, water-metering and related site-work examples, including work completed by the company director in a professional capacity."
        path="/album"
      />
      <div className="album-page__inner container">
        <h1 className="album-page__title">Selected Work Examples</h1>
        <p className="album-page__note album-page__attribution">
          Some photos show work completed by our director in a professional capacity. These are examples of the
          director&rsquo;s experience and do not necessarily represent projects completed by Lee Plumbing.{' '}
          <Link to="/contact">Contact Lee Plumbing</Link> to discuss your project requirements.
        </p>
        <div className="album-grid">
          {visibleImages.map((image, index) => (
            <button
              className="album-grid__item"
              data-image-loaded={loadedImages.has(image.src)}
              key={image.src}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`View image ${index + 1}: ${image.title}`}
            >
              {!loadedImages.has(image.src) && <span className="album-grid__skeleton" aria-hidden="true" />}
              <img src={image.src} alt={image.alt} loading="lazy" onLoad={() => markImageLoaded(image.src)} />
              <span className="album-grid__caption">{image.title}</span>
            </button>
          ))}
        </div>
        {visibleCount < albumImages.length && ('IntersectionObserver' in window ? (
          <div className="album-grid__sentinel" ref={loadMoreRef} aria-hidden="true" />
        ) : (
          <button
            className="album-grid__load-more"
            type="button"
            onClick={() => setVisibleCount((current) => Math.min(current + 6, albumImages.length))}
          >
            Load more photos
          </button>
        ))}
      </div>

      <dialog
        className="album-viewer"
        ref={dialogRef}
        aria-label="Image viewer"
        onClose={() => setActiveIndex(null)}
        onClick={(event) => {
          if (event.target === dialogRef.current) dialogRef.current.close();
        }}
        onKeyDown={(event) => {
          if (event.key === 'ArrowLeft') moveImage(-1);
          if (event.key === 'ArrowRight') moveImage(1);
        }}
      >
        {activeImage && (
          <div className="album-viewer__content">
            <header className="album-viewer__header">
              <p>{activeImage.title}</p>
              <button className="album-viewer__close" type="button" onClick={() => dialogRef.current?.close()} aria-label="Close image viewer" autoFocus>
                <X size={22} aria-hidden="true" />
              </button>
            </header>
            <div className="album-viewer__stage">
              <button className="album-viewer__preview" type="button" onClick={() => moveImage(-1)} aria-label={`View previous image: ${previousImage.title}`}>
                <img src={previousImage.src} alt="" />
                <ChevronLeft size={28} aria-hidden="true" />
              </button>
              <div className="album-viewer__main" data-image-loaded={loadedImages.has(activeImage.src)}>
                {!loadedImages.has(activeImage.src) && <span className="album-viewer__skeleton" aria-hidden="true" />}
                <img className="album-viewer__image" src={activeImage.src} alt={activeImage.alt} onLoad={() => markImageLoaded(activeImage.src)} />
              </div>
              <button className="album-viewer__preview" type="button" onClick={() => moveImage(1)} aria-label={`View next image: ${nextImage.title}`}>
                <img src={nextImage.src} alt="" />
                <ChevronRight size={28} aria-hidden="true" />
              </button>
            </div>
            <footer className="album-viewer__footer" aria-live="polite">
              {activeIndex + 1} / {albumImages.length}
              <span>Use the arrow keys to browse</span>
            </footer>
          </div>
        )}
      </dialog>
    </div>
  );
}

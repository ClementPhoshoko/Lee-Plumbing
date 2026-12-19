import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { albumImages } from '../data/album.js';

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
      <div className="album-page__inner container">
        <h1 className="album-page__title">Project Gallery</h1>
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
              <button className="album-viewer__control" type="button" onClick={() => moveImage(-1)} aria-label="Previous image">
                <ChevronLeft size={28} aria-hidden="true" />
              </button>
              <img className="album-viewer__image" src={activeImage.src} alt={activeImage.alt} />
              <button className="album-viewer__control" type="button" onClick={() => moveImage(1)} aria-label="Next image">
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

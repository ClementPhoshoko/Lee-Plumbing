import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { albumImages } from '../data/album.js';

export default function AlbumPage() {
  const [activeIndex, setActiveIndex] = useState(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (activeIndex !== null && dialog && !dialog.open) dialog.showModal();
  }, [activeIndex]);

  function moveImage(direction) {
    setActiveIndex((current) => (current + direction + albumImages.length) % albumImages.length);
  }

  const activeImage = activeIndex === null ? null : albumImages[activeIndex];

  return (
    <div className="album-page section">
      <div className="album-page__inner container">
        <div className="album-grid">
          {albumImages.map((image, index) => (
            <button
              className="album-grid__item"
              key={image.src}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`View image ${index + 1}: ${image.title}`}
            >
              <img src={image.src} alt={image.alt} loading="lazy" />
              <span className="album-grid__caption">{image.title}</span>
            </button>
          ))}
        </div>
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

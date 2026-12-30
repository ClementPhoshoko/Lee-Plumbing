import React, { useLayoutEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

export default function RouteScrollManager() {
  const location = useLocation();
  const navigationType = useNavigationType();
  const positionsRef = useRef(new Map());

  useLayoutEffect(() => {
    const previousRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = 'manual';
    return () => {
      window.history.scrollRestoration = previousRestoration;
    };
  }, []);

  useLayoutEffect(() => {
    const locationKey = location.key;

    function savePosition() {
      positionsRef.current.set(locationKey, window.scrollY);
    }

    function restorePosition() {
      if (location.hash) {
        let targetId = location.hash.slice(1);
        try {
          targetId = decodeURIComponent(targetId);
        } catch {
          // Use the literal fragment when it contains malformed percent encoding.
        }
        const target = document.getElementById(targetId);
        if (target) target.scrollIntoView({ block: 'start', behavior: 'auto' });
        else window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
        return;
      }

      const top = navigationType === 'POP'
        ? positionsRef.current.get(locationKey) ?? 0
        : 0;
      window.scrollTo({ top, left: 0, behavior: 'instant' });
    }

    const frame = window.requestAnimationFrame(restorePosition);
    window.addEventListener('scroll', savePosition, { passive: true });

    return () => {
      window.cancelAnimationFrame(frame);
      positionsRef.current.set(locationKey, window.scrollY);
      window.removeEventListener('scroll', savePosition);
    };
  }, [location.hash, location.key, navigationType]);

  return null;
}

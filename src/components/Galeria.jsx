import { useCallback, useEffect, useState } from 'react';
import { GALLERY } from '../data/gallery.js';
import Reveal from './Reveal.jsx';

export default function Galeria() {
  const [openIndex, setOpenIndex] = useState(null);
  const close = useCallback(() => setOpenIndex(null), []);

  const step = useCallback(
    (dir) =>
      setOpenIndex((i) =>
        i === null ? i : (i + dir + GALLERY.length) % GALLERY.length,
      ),
    [],
  );

  useEffect(() => {
    if (openIndex === null) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'ArrowRight') step(1);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [openIndex, close, step]);

  const current = openIndex !== null ? GALLERY[openIndex] : null;

  return (
    <section id="galeria">
      <div className="wrap">
        <Reveal className="sec-head">
          <span className="hand">segue lá: @o_jacare_pub</span>
          <h2>Um pouco da casa</h2>
        </Reveal>
        <div className="gal">
          {GALLERY.map((photo, i) => (
            <figure
              key={photo.caption}
              tabIndex={0}
              role="button"
              aria-label={`Ampliar foto: ${photo.caption}`}
              onClick={() => setOpenIndex(i)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setOpenIndex(i);
                }
              }}
            >
              <img src={photo.image} alt={photo.alt} loading="lazy" />
              <figcaption>{photo.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>

      {current && (
        <div
          className="lightbox open"
          role="dialog"
          aria-label="Foto ampliada"
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <button type="button" className="lb-close" aria-label="Fechar" onClick={close}>
            ✕
          </button>
          <button
            type="button"
            className="lb-nav lb-prev"
            aria-label="Foto anterior"
            onClick={() => step(-1)}
          >
            ‹
          </button>
          <figure className="lb-figure">
            <img src={current.image} alt={current.alt} />
            <figcaption>
              {current.caption} · {openIndex + 1}/{GALLERY.length}
            </figcaption>
          </figure>
          <button
            type="button"
            className="lb-nav lb-next"
            aria-label="Próxima foto"
            onClick={() => step(1)}
          >
            ›
          </button>
        </div>
      )}
    </section>
  );
}

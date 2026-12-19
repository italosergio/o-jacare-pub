import { useCallback, useEffect, useState } from 'react';
import { GALLERY } from '../data/gallery.js';
import Reveal from './Reveal.jsx';

export default function Galeria() {
  const [openIndex, setOpenIndex] = useState(null);
  const close = useCallback(() => setOpenIndex(null), []);

  useEffect(() => {
    if (openIndex === null) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') close();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [openIndex, close]);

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
          <button type="button" aria-label="Fechar" onClick={close}>
            ✕
          </button>
          <img src={current.image} alt={current.alt} />
        </div>
      )}
    </section>
  );
}

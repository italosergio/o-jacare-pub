import { PANELS } from './data.js';

/** Galeria de 6 painéis movida horizontalmente pela rolagem vertical. */
export default function HorizontalGallery({ sectionRef, trackRef }) {
  return (
    <section className="p-gallery-scroll" ref={sectionRef}>
      <div className="p-gallery">
        <span className="p-hand">segue lá: @o_jacare_pub</span>
        <h2>
          Um pouco <em>da casa</em>
        </h2>
        <div className="p-track" ref={trackRef}>
          {PANELS.map((panel, i) => (
            <figure className="p-panel" key={panel.title}>
              <img src={panel.image} alt={panel.alt} loading={i === 0 ? undefined : 'lazy'} />
              <span className="p-num">{String(i + 1).padStart(2, '0')}</span>
              <figcaption>
                <b>{panel.title}</b>
                <span>{panel.caption}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

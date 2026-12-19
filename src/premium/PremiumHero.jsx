import { useEffect, useState } from 'react';

/** Status aberto/fechado ao vivo (11h–00h), atualizado a cada minuto. */
function useOpenStatus() {
  const [open, setOpen] = useState(() => new Date().getHours() >= 11);
  useEffect(() => {
    const id = setInterval(() => setOpen(new Date().getHours() >= 11), 60000);
    return () => clearInterval(id);
  }, []);
  return open;
}

/** Abertura em tela cheia: foto da Beira Rio com zoom ligado à rolagem. */
export default function PremiumHero({ sectionRef, imgRef, contentRef }) {
  const open = useOpenStatus();
  return (
    <section className="p-hero-scroll" id="topo" ref={sectionRef}>
      <div className="p-hero">
        <img
          className="p-bg"
          ref={imgRef}
          src="/images/beira-rio-noite.jpg"
          alt="Deck da Beira Rio de Barreirinhas à noite, cheio de mesas, luzes e gente passeando"
          fetchPriority="high"
        />
        <div className="p-veil" />
        <div className="p-content" ref={contentRef}>
          <div className="p-place">Beira Rio · Barreirinhas · Lençóis Maranhenses</div>
          <h1>
            <span className="p-w"><span>O</span></span>{' '}
            <span className="p-w"><span className="p-red">Jacaré</span></span>{' '}
            <span className="p-w"><span>Pub</span></span>
          </h1>
          <p className="p-sub">
            Comer, beber e ouvir música na orla do Rio Preguiças: <strong>peixada com pirão</strong>,
            pizza, chopp gelado e caipirinha — do almoço à meia-noite.
          </p>
          <div>
            <span className="p-status">
              <span className={`p-dot${open ? '' : ' p-closed'}`} />
              <span>{open ? 'Aberto agora · fecha à meia-noite' : 'Abre hoje às 11h · até meia-noite'}</span>
            </span>
          </div>
          <div className="p-scroll-hint">Role para entrar</div>
        </div>
      </div>
    </section>
  );
}

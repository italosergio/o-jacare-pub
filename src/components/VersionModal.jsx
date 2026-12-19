import { useEffect, useRef } from 'react';

/**
 * Modal inicial de escolha de versão, exibido a cada carregamento.
 * Fechar (X, fundo ou Esc) assume a versão Clássica.
 * Acessível por teclado: foco inicial na primeira opção, Tab circula
 * entre os botões, setas alternam entre as versões, Esc fecha.
 */
export default function VersionModal({ onChoose }) {
  const dialogRef = useRef(null);
  const classicRef = useRef(null);
  const premiumRef = useRef(null);

  useEffect(() => {
    classicRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  const onKeyDown = (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      onChoose('classica');
      return;
    }
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault();
      premiumRef.current?.focus();
      return;
    }
    if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault();
      classicRef.current?.focus();
      return;
    }
    if (event.key === 'Tab') {
      const focusables = dialogRef.current?.querySelectorAll('button');
      if (!focusables?.length) return;
      const list = [...focusables];
      const index = list.indexOf(document.activeElement);
      event.preventDefault();
      const next = event.shiftKey
        ? list[(index - 1 + list.length) % list.length]
        : list[(index + 1) % list.length];
      next.focus();
    }
  };

  return (
    <div
      className="version-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onChoose('classica');
      }}
    >
      <div
        className="version-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="version-title"
        aria-describedby="version-desc"
        ref={dialogRef}
        onKeyDown={onKeyDown}
      >
        <button
          type="button"
          className="version-close"
          aria-label="Fechar e ver a versão Clássica"
          onClick={() => onChoose('classica')}
        >
          ✕
        </button>
        <span className="version-hand">bem-vindo ao Jacaré!</span>
        <h2 id="version-title">Como você quer ver o site?</h2>
        <p id="version-desc">
          O mesmo restaurante, duas experiências. Dá para trocar quando quiser pelo menu.
        </p>
        <div className="version-options">
          <button
            type="button"
            className="version-option"
            ref={classicRef}
            onClick={() => onChoose('classica')}
          >
            <img src="/images/fachada-noite.jpg" alt="" />
            <span className="version-option-body">
              <b>Versão Clássica</b>
              <small>Direta e completa: cardápio, galeria, horários e pedido pelo WhatsApp.</small>
              <span className="version-cta">Ver a Clássica →</span>
            </span>
          </button>
          <button
            type="button"
            className="version-option version-option-premium"
            ref={premiumRef}
            onClick={() => onChoose('premium')}
          >
            <img src="/images/beira-rio-noite.jpg" alt="" />
            <span className="version-badge">Motion design</span>
            <span className="version-option-body">
              <b>Versão Premium</b>
              <small>
                Cinematográfica: abertura em tela cheia, texto que acende e galeria que desliza
                com a rolagem.
              </small>
              <span className="version-cta">Ver a Premium →</span>
            </span>
          </button>
        </div>
        <p className="version-note">Fechar esta janela mostra a versão Clássica.</p>
      </div>
    </div>
  );
}

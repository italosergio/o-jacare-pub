import { INSTAGRAM_URL, waLink } from '../data/site.js';

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <img className="foot-logo" src="/images/logo-o-jacare-hd-transparente.webp" alt="Logo O Jacaré Pub" />
        <div className="foot">
          <span>
            <strong style={{ color: 'var(--ink)' }}>O Jacaré Pub</strong> · Av. Beira
            Rio, 109, centro — Barreirinhas/MA · todos os dias, 11h–00h
          </span>
          <span>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener">
              Instagram
            </a>{' '}
            ·{' '}
            <a href={waLink()} target="_blank" rel="noopener">
              WhatsApp
            </a>{' '}
            · <a href="#cardapio">Cardápio</a>
          </span>
        </div>
        <p className="conceito">
          Site-conceito criado para apresentação à casa. Horários e informações
          conferidos em fontes públicas em dezembro de 2026; confirme valores e
          programação pelo WhatsApp. Fotos da fachada, do letreiro e da Beira Rio são
          reais; as dos pratos e drinks são ilustrativas, para trocar pelas oficiais
          da casa.
        </p>
      </div>
    </footer>
  );
}

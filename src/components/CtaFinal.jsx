import { waLink } from '../data/site.js';
import Reveal from './Reveal.jsx';
import { WhatsAppIcon } from './icons.jsx';

export default function CtaFinal() {
  return (
    <section className="final">
      <Reveal className="wrap">
        <span className="hand" style={{ color: 'var(--lime)', fontSize: 31 }}>
          a mesa na beira do rio te espera
        </span>
        <h2>Bora pro Jacaré?</h2>
        <p>
          Chama no WhatsApp para reservar mesa, pedir o cardápio completo ou fazer
          seu pedido de delivery.
        </p>
        <a
          className="btn btn-wa"
          style={{ fontSize: 17, padding: '16px 30px' }}
          href={waLink('Olá! Vim pelo site e quero reservar uma mesa no O Jacaré.')}
          target="_blank"
          rel="noopener"
        >
          <WhatsAppIcon />
          Reservar pelo WhatsApp
        </a>
      </Reveal>
    </section>
  );
}

import { INSTAGRAM_URL, waLink } from '../data/site.js';
import { WhatsAppIcon } from '../components/icons.jsx';
import PremiumReveal from './PremiumReveal.jsx';

/** CTA final com parallax + rodapé da versão Premium. */
export default function PremiumCta({ imgRef }) {
  return (
    <>
      <section className="p-cta">
        <img
          ref={imgRef}
          src="/images/chopp.jpg"
          alt="Canecas de chopp gelado com colarinho no balcão do bar"
          loading="lazy"
        />
        <div className="p-veil" />
        <PremiumReveal className="p-content">
          <span className="p-hand">a mesa na beira do rio te espera</span>
          <h2>Bora pro Jacaré?</h2>
          <p>
            Chama no WhatsApp para reservar mesa, pedir o cardápio completo ou fazer seu pedido de
            delivery.
          </p>
          <a
            href={waLink('Olá! Vim pelo site e quero reservar uma mesa no O Jacaré.')}
            target="_blank"
            rel="noopener"
          >
            <WhatsAppIcon />
            Reservar pelo WhatsApp
          </a>
        </PremiumReveal>
      </section>

      <div className="p-footer">
        <img className="p-foot-logo" src="/images/logo-o-jacare-hd-transparente.webp" alt="Logo O Jacaré Pub" />
        Av. Beira Rio, 109, centro — Barreirinhas/MA · todos os dias, 11h–00h
        <br />
        <a href={INSTAGRAM_URL} target="_blank" rel="noopener">
          Instagram
        </a>{' '}
        ·{' '}
        <a href={waLink()} target="_blank" rel="noopener">
          WhatsApp
        </a>{' '}
        · <a href="#cardapio">Cardápio</a>
        <p className="p-conceito">
          Site-conceito criado para apresentação à casa. Horários e informações conferidos em
          fontes públicas em dezembro de 2026; confirme valores e programação pelo WhatsApp. Fotos
          da fachada, do letreiro e da Beira Rio são reais; as dos pratos e drinks são
          ilustrativas, para trocar pelas oficiais da casa.
        </p>
      </div>
    </>
  );
}

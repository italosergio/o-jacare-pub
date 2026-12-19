import { INSTAGRAM_URL, MAPS_URL, WEEK, WHATSAPP_DISPLAY, waLink } from '../data/site.js';
import { InstagramIcon, PinIcon, WhatsAppIcon } from '../components/icons.jsx';
import { PREMIUM_FAQ } from './data.js';
import PremiumReveal from './PremiumReveal.jsx';

export default function PremiumWhere() {
  const today = new Date().getDay();
  return (
    <section className="p-light" id="onde">
      <span className="p-hand">chega mais</span>
      <h2>
        Onde fica <em>&amp; horários</em>
      </h2>
      <p className="p-lead">
        No centro de Barreirinhas, na avenida da orla — fácil de chegar de carro ou a pé de
        qualquer pousada do centro.
      </p>
      <div className="p-where-grid">
        <PremiumReveal className="p-info-card">
          <h3>Horário de funcionamento</h3>
          <ul className="p-hours">
            {WEEK.map(({ day, name }) => (
              <li key={day} className={day === today ? 'p-today' : undefined}>
                <span>
                  {name}
                  {day === today && <span className="p-today-tag">hoje</span>}
                </span>
                <span>11h às 00h</span>
              </li>
            ))}
          </ul>
          <div className="p-where-ctas">
            <a className="p-btn p-btn-red" href={MAPS_URL} target="_blank" rel="noopener">
              Abrir no mapa
            </a>
            <a className="p-btn p-btn-ghost" href="tel:+5598991272733">
              Ligar agora
            </a>
          </div>
        </PremiumReveal>
        <PremiumReveal className="p-info-card">
          <h3>Contato &amp; endereço</h3>
          <div className="p-contact-rows">
            <a href={MAPS_URL} target="_blank" rel="noopener">
              <PinIcon />
              <span>
                <small>Endereço</small>
                <b>Av. Beira Rio, 109, centro — Barreirinhas/MA</b>
              </span>
            </a>
            <a href={waLink()} target="_blank" rel="noopener">
              <WhatsAppIcon />
              <span>
                <small>WhatsApp / telefone</small>
                <b>{WHATSAPP_DISPLAY}</b>
              </span>
            </a>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener">
              <InstagramIcon />
              <span>
                <small>Instagram</small>
                <b>@o_jacare_pub</b>
              </span>
            </a>
          </div>
        </PremiumReveal>
      </div>

      <PremiumReveal className="p-faq">
        <h3>Antes de vir</h3>
        {PREMIUM_FAQ.map((item) => (
          <details key={item.question}>
            <summary>{item.question}</summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </PremiumReveal>
    </section>
  );
}

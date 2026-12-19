import {
  INSTAGRAM_URL,
  MAPS_URL,
  WEEK,
  WHATSAPP,
  WHATSAPP_DISPLAY,
  waLink,
} from '../data/site.js';
import Reveal from './Reveal.jsx';
import { ClockIcon, InstagramIcon, PinIcon, WhatsAppIcon } from './icons.jsx';

export default function OndeFica() {
  const today = new Date().getDay();

  return (
    <section id="onde">
      <div className="wrap">
        <Reveal className="sec-head">
          <span className="hand">chega mais</span>
          <h2>Onde fica &amp; horários</h2>
          <p>
            No centro de Barreirinhas, na avenida da orla — fácil de chegar de carro
            ou a pé de qualquer pousada do centro.
          </p>
        </Reveal>
        <div className="onde-grid">
          <Reveal className="info-card">
            <h3>
              <ClockIcon />
              Horário de funcionamento
            </h3>
            <ul className="hours">
              {WEEK.map(({ day, name }) => (
                <li key={day} className={day === today ? 'today' : undefined}>
                  <span>
                    {name}
                    {day === today && <span className="today-tag">hoje</span>}
                  </span>
                  <span>11h às 00h</span>
                </li>
              ))}
            </ul>
            <div className="onde-ctas">
              <a className="btn btn-red" href={MAPS_URL} target="_blank" rel="noopener">
                Abrir no mapa
              </a>
              <a className="btn btn-ghost" href={`tel:+${WHATSAPP}`}>
                Ligar agora
              </a>
            </div>
          </Reveal>

          <Reveal className="info-card">
            <h3>
              <PinIcon />
              Contato &amp; endereço
            </h3>
            <div className="contact-rows">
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
          </Reveal>
        </div>
      </div>
    </section>
  );
}

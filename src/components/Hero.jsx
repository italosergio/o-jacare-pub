import { useEffect, useState } from 'react';
import { MAPS_URL } from '../data/site.js';
import { PinIcon } from './icons.jsx';

/** Status ao vivo: aberto todos os dias das 11h à meia-noite (horário local). */
function useOpenStatus() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(id);
  }, []);
  return now.getHours() >= 11;
}

export default function Hero() {
  const open = useOpenStatus();

  return (
    <div className="hero">
      <div className="wrap hero-grid">
        <div>
          <span className="kicker">
            <span className={`dot${open ? '' : ' closed'}`} />
            <span>
              {open
                ? 'Aberto agora · fecha à meia-noite'
                : 'Abre hoje às 11h · até meia-noite'}
            </span>
          </span>
          <h1>
            Comer, beber
            <br />
            e ouvir música
            <br />
            <span className="red">na Beira Rio</span>
            <span className="lime">.</span>
          </h1>
          <p className="hero-sub">
            O <strong>Jacaré</strong> é o seu lugar na orla do Rio Preguiças, em
            Barreirinhas: <strong>comida regional e internacional</strong>, pizza,
            chopp gelado e caipirinha — do almoço à meia-noite, com música ao vivo
            à noite.
          </p>
          <div className="hero-ctas">
            <a className="btn btn-red" href="#cardapio">
              Ver o cardápio
            </a>
            <a className="btn btn-ghost" href={MAPS_URL} target="_blank" rel="noopener">
              <PinIcon />
              Como chegar
            </a>
          </div>
          <div className="hero-facts">
            <span>
              <span className="stars" aria-hidden="true">
                ★★★★☆
              </span>{' '}
              <b>4,2</b> · 328 avaliações no TripAdvisor
            </span>
            <span>
              <b>Av. Beira Rio, 109</b> · centro de Barreirinhas
            </span>
            <span>
              <b>11h–00h</b> · todos os dias
            </span>
          </div>
        </div>
        <div className="hero-photo">
          <img
            src="/images/fachada-noite.jpg"
            alt="Fachada do O Jacaré à noite, com o deck superior cheio de clientes e a estátua do jacaré na entrada"
            fetchPriority="high"
          />
          <div className="hero-tag">
            <span className="hand">deck com vista pro rio!</span>
            <small>mesas na área externa</small>
          </div>
        </div>
      </div>
    </div>
  );
}

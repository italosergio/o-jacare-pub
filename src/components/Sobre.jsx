import Reveal from './Reveal.jsx';

const STATS = [
  { value: '11h', label: 'abre todo dia' },
  { value: '00h', label: 'fecha' },
  { value: '7', label: 'dias por semana' },
  { value: '4,2', label: 'TripAdvisor' },
];

export default function Sobre() {
  return (
    <section id="sobre">
      <div className="wrap sobre-grid">
        <Reveal>
          <img
            src="/images/letreiro.jpg"
            alt="Letreiro vermelho do O Jacaré com os dizeres pub, restaurante, bar, cocktails e pizza"
            loading="lazy"
          />
        </Reveal>
        <Reveal className="sobre-txt">
          <span className="hand" style={{ color: 'var(--lime)', fontSize: 29 }}>
            desde o almoço até a meia-noite
          </span>
          <h2>
            Um pub, um restaurante
            <br />
            e uma pizzaria no
            <br />
            mesmo endereço
          </h2>
          <p>
            Na Avenida Beira Rio, a poucos passos do deck sobre o Rio Preguiças, o
            Jacaré junta o que o visitante dos Lençóis procura depois do passeio:{' '}
            <strong>peixada maranhense com pirão</strong>, pizzas, petiscos e um bar
            completo com <strong>chopp gelado, caipirinha e cachaças</strong>.
          </p>
          <p>
            De dia, o salão e o deck têm vista para o rio. À noite, as mesas tomam a
            área externa e a <strong>música ao vivo</strong> — voz, violão e gaita —
            embala o jantar.
          </p>
          <div className="stats">
            {STATS.map((stat) => (
              <div className="stat" key={stat.label}>
                <b>{stat.value}</b>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

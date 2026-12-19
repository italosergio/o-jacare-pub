import Reveal from './Reveal.jsx';
import { DrinkIcon, MusicIcon, SunIcon } from './icons.jsx';

const ITEMS = [
  { icon: <MusicIcon />, text: 'Música ao vivo — voz, violão e gaita' },
  {
    icon: <SunIcon />,
    text: 'Deck e mesas externas de frente para o Rio Preguiças',
  },
  { icon: <DrinkIcon />, text: 'Chopp, caipirinha, cocktails e cachaças' },
];

export default function Noite() {
  return (
    <section className="noite" id="noite">
      <img
        className="bg"
        src="/images/beira-rio-noite.jpg"
        alt="Deck da Beira Rio de Barreirinhas à noite, cheio de mesas, luzes e gente passeando"
        loading="lazy"
      />
      <Reveal className="noite-card">
        <span className="hand">quando o sol cai nos Lençóis…</span>
        <h2>A noite é na Beira Rio</h2>
        <p>
          Depois das lagoas e das dunas, o programa é descer para a orla: mesa na
          área externa, cerveja gelada, uma porção para dividir e música ao vivo até
          a meia-noite.
        </p>
        <ul className="noite-list">
          {ITEMS.map((item) => (
            <li key={item.text}>
              {item.icon}
              {item.text}
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

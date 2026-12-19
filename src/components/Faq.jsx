import { FAQ } from '../data/faq.js';
import Reveal from './Reveal.jsx';

export default function Faq() {
  return (
    <section id="faq">
      <div className="wrap">
        <Reveal className="sec-head">
          <span className="hand">antes de vir</span>
          <h2>Perguntas frequentes</h2>
        </Reveal>
        <Reveal className="faq">
          {FAQ.map((item) => (
            <details key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

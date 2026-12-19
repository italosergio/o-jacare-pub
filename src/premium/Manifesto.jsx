import { MANIFESTO } from './data.js';

const HL = new Set(['peixada', 'maranhense,', 'caipirinha']);
const HLR = new Set(['música', 'ao', 'vivo']);

/** Texto grande cujas palavras acendem conforme a rolagem (refs vêm do PremiumApp). */
export default function Manifesto({ sectionRef, wordsRef }) {
  const words = MANIFESTO.split(/\s+/);
  return (
    <section className="p-manifesto" ref={sectionRef}>
      <div className="p-pin">
        <span className="p-hand">quando o sol cai nos Lençóis…</span>
        <p ref={wordsRef}>
          {words.map((word, i) => (
            <span
              key={i}
              className={`p-word${HL.has(word) ? ' p-hl' : ''}${HLR.has(word) ? ' p-hlr' : ''}`}
            >
              {word}
              {i < words.length - 1 ? ' ' : ''}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}

import { useEffect, useRef } from 'react';
import { NIGHT_ROWS, STATS } from './data.js';
import PremiumReveal from './PremiumReveal.jsx';

/** Contador animado que roda quando entra na tela. */
function Stat({ value, suffix = '', decimals = 0, label }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const render = (v) => {
      el.textContent =
        v.toLocaleString('pt-BR', {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals,
        }) + suffix;
    };
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window)) {
      render(value);
      return undefined;
    }
    let raf;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        io.disconnect();
        let t0 = null;
        const step = (t) => {
          if (!t0) t0 = t;
          const p = Math.min(1, (t - t0) / 1400);
          render(value * (1 - Math.pow(1 - p, 3)));
          if (p < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.18 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value, suffix, decimals]);

  return (
    <div className="p-stat">
      <b ref={ref}>
        {value.toLocaleString('pt-BR', {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals,
        }) + suffix}
      </b>
      <span>{label}</span>
    </div>
  );
}

export default function PremiumNight() {
  return (
    <section className="p-night" id="noite">
      <span className="p-hand">do almoço à meia-noite</span>
      <h2>
        A noite é <em>na Beira Rio</em>
      </h2>
      {NIGHT_ROWS.map((row) => (
        <PremiumReveal className="p-row" key={row.n}>
          <div className="p-n">{row.n}</div>
          <div>
            <h3>{row.title}</h3>
            <p>{row.text}</p>
          </div>
          <div className="p-when">{row.when}</div>
        </PremiumReveal>
      ))}
      <div className="p-stats">
        {STATS.map((stat) => (
          <Stat key={stat.label} {...stat} />
        ))}
      </div>
    </section>
  );
}

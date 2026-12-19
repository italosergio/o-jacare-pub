import { useEffect, useRef } from 'react';

/** Wrapper que adiciona "p-in" quando o elemento entra na tela (versão Premium). */
export default function PremiumReveal({ as: Tag = 'div', className = '', children, ...props }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (!('IntersectionObserver' in window)) {
      el.classList.add('p-in');
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('p-in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag ref={ref} className={`p-reveal ${className}`.trim()} {...props}>
      {children}
    </Tag>
  );
}

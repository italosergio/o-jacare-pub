import { useEffect, useRef } from 'react';
import PremiumNav from './PremiumNav.jsx';
import PremiumHero from './PremiumHero.jsx';
import Manifesto from './Manifesto.jsx';
import HorizontalGallery from './HorizontalGallery.jsx';
import PremiumMenu from './PremiumMenu.jsx';
import PremiumNight from './PremiumNight.jsx';
import PremiumWhere from './PremiumWhere.jsx';
import PremiumCta from './PremiumCta.jsx';
import PremiumOrderBar from './PremiumOrderBar.jsx';
import './premium.css';

const clamp = (v) => Math.min(1, Math.max(0, v));

/**
 * Versão Premium (motion design): abertura com zoom na rolagem, manifesto
 * que acende palavra por palavra, galeria horizontal dirigida pela rolagem
 * e parallax no CTA — mesmo comportamento da prévia aprovada.
 */
export default function PremiumApp({ selected, onToggle, onSwitchVersion }) {
  const progressRef = useRef(null);
  const heroSectionRef = useRef(null);
  const heroImgRef = useRef(null);
  const heroContentRef = useRef(null);
  const heroLogoRef = useRef(null);
  const manifestoRef = useRef(null);
  const wordsRef = useRef(null);
  const galleryRef = useRef(null);
  const trackRef = useRef(null);
  const ctaImgRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const words = wordsRef.current ? wordsRef.current.querySelectorAll('.p-word') : [];

    const sectionProgress = (el) => {
      if (!el) return 0;
      const total = el.offsetHeight - window.innerHeight;
      return total > 0 ? clamp(-el.getBoundingClientRect().top / total) : 0;
    };

    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      if (progressRef.current) {
        progressRef.current.style.width = `${max > 0 ? (doc.scrollTop / max) * 100 : 0}%`;
      }
      if (reduced) {
        words.forEach((w) => w.classList.add('p-on'));
        return;
      }

      // hero: zoom + texto some
      const hp = sectionProgress(heroSectionRef.current);
      if (heroImgRef.current) {
        heroImgRef.current.style.transform = `scale(${1.08 - hp * 0.08 + hp * hp * 0.18}) translateY(${hp * 4}%)`;
      }
      if (heroLogoRef.current) {
        const lp = clamp((hp - 0.12) / 0.88);
        heroLogoRef.current.style.transform = `translate(-50%, -50%) scale(${0.55 + lp * lp * 3.65})`;
        heroLogoRef.current.style.opacity = String(clamp(lp * 3) * (1 - clamp((lp - 0.72) * 3.2)));
      }
      if (heroContentRef.current) {
        heroContentRef.current.style.opacity = String(1 - clamp(hp * 2.2));
        heroContentRef.current.style.transform = `translateY(${hp * -70}px)`;
      }

      // manifesto: palavras acendem
      const mp = sectionProgress(manifestoRef.current);
      const lit = Math.floor(mp * words.length * 1.15);
      words.forEach((w, i) => w.classList.toggle('p-on', i < lit));

      // galeria horizontal
      const gp = sectionProgress(galleryRef.current);
      if (trackRef.current) {
        const maxX = Math.max(0, trackRef.current.scrollWidth - window.innerWidth + 40);
        trackRef.current.style.transform = `translateX(${-gp * maxX}px)`;
      }

      // parallax do CTA
      const ctaImg = ctaImgRef.current;
      if (ctaImg) {
        const r = ctaImg.parentElement.getBoundingClientRect();
        if (r.bottom > 0 && r.top < window.innerHeight) {
          const p = (window.innerHeight - r.top) / (window.innerHeight + r.height);
          ctaImg.style.transform = `translateY(${(p - 0.5) * 14}%)`;
        }
      }
    };

    let ticking = false;
    const request = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(() => {
          onScroll();
          ticking = false;
        });
      }
    };
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();
    return () => {
      window.removeEventListener('scroll', request);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div className="premium">
      <div className="p-progress" ref={progressRef} />
      <PremiumNav onSwitchVersion={onSwitchVersion} />
      <main>
        <PremiumHero
          sectionRef={heroSectionRef}
          imgRef={heroImgRef}
          contentRef={heroContentRef} logoRef={heroLogoRef}
        />
        <Manifesto sectionRef={manifestoRef} wordsRef={wordsRef} />
        <HorizontalGallery sectionRef={galleryRef} trackRef={trackRef} />
        <PremiumMenu selected={selected} onToggle={onToggle} />
        <PremiumNight />
        <PremiumWhere />
        <PremiumCta imgRef={ctaImgRef} />
      </main>
      <PremiumOrderBar selected={selected} />
    </div>
  );
}

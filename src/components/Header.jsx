import { waLink } from '../data/site.js';
import { LogoMark, WhatsAppIcon } from './icons.jsx';

export default function Header({ onSwitchVersion }) {
  return (
    <header>
      <div className="wrap bar">
        <a className="logo" href="#topo" aria-label="O Jacaré Pub — início">
<img className="logo-img" src="/images/logo-o-jacare-hd-transparente.webp" alt="Logo O Jacaré Pub" />
          <span className="logo-name">
            O Jacaré<small>Pub · Restaurante · Pizza</small>
          </span>
        </a>
        <nav className="main" aria-label="Seções">
          <a href="#cardapio">Cardápio</a>
          <a href="#noite">A noite</a>
          <a href="#galeria">Galeria</a>
          <a href="#onde">Onde fica</a>
        </nav>
        <button type="button" className="version-switch-btn" onClick={onSwitchVersion}>
          ✦ Versão Premium
        </button>
        <a
          className="btn btn-wa"
          href={waLink('Olá! Vim pelo site do O Jacaré e quero falar com vocês.')}
          target="_blank"
          rel="noopener"
        >
          <WhatsAppIcon />
          <span>WhatsApp</span>
        </a>
      </div>
    </header>
  );
}

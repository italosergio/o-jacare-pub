import { waLink } from '../data/site.js';

export default function PremiumNav({ onSwitchVersion }) {
  return (
    <div className="p-nav">
      <a className="p-brand" href="#topo" aria-label="O Jacaré Pub — início">
        <img className="p-logo-img" src="/images/logo-o-jacare-hd-transparente.webp" alt="Logo O Jacaré Pub" />
        <span>O JACARÉ<small>Pub · Restaurante · Pizza</small></span>
      </a>
      <nav className="p-links" aria-label="Seções">
        <a href="#cardapio">Cardápio</a>
        <a href="#noite">A noite</a>
        <a href="#onde">Onde fica</a>
        <button type="button" className="p-switch" onClick={onSwitchVersion}>
          Versão Clássica
        </button>
        <a
          href={waLink('Olá! Vim pelo site do O Jacaré e quero falar com vocês.')}
          target="_blank"
          rel="noopener"
        >
          WhatsApp
        </a>
      </nav>
    </div>
  );
}

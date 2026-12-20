import { useState } from 'react';
import { waLink } from '../data/site.js';
import { WhatsAppIcon } from './icons.jsx';

export default function Header({ onSwitchVersion }) {
  const [aberto, setAberto] = useState(false);
  const fechar = () => setAberto(false);
  return (
    <header>
      <div className="wrap bar">
        <a className="logo" href="#topo" aria-label="O Jacaré Pub — início">
          <img className="logo-img" src="/images/logo-o-jacare-hd-transparente.webp" alt="Logo O Jacaré Pub" />
        </a>
        <button type="button" className="hamburguer" aria-label="Abrir menu" aria-expanded={aberto} onClick={() => setAberto(!aberto)}>
          <span /><span /><span />
        </button>
        {aberto && (
          <nav className="menu-aberto" aria-label="Menu">
            <a href="#cardapio" onClick={fechar}>Cardápio</a>
            <a href="#noite" onClick={fechar}>A noite</a>
            <a href="#galeria" onClick={fechar}>Galeria</a>
            <a href="#onde" onClick={fechar}>Onde fica</a>
            <button type="button" onClick={() => { fechar(); onSwitchVersion(); }}>✦ Versão Premium</button>
            <a href={waLink('Olá! Vim pelo site do O Jacaré e quero falar com vocês.')} target="_blank" rel="noopener" onClick={fechar}>
              <WhatsAppIcon /> WhatsApp
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}

import { useState } from 'react';
import { waLink } from '../data/site.js';

export default function PremiumNav({ onSwitchVersion }) {
  const [aberto, setAberto] = useState(false);
  const fechar = () => setAberto(false);
  return (
    <div className="p-nav">
      <a className="p-brand" href="#topo" aria-label="O Jacaré Pub — início">
        <span>O JACARÉ<small>Pub · Restaurante · Pizza</small></span>
      </a>
      <button type="button" className="p-hamburguer" aria-label="Abrir menu" aria-expanded={aberto} onClick={() => setAberto(!aberto)}>
        <span /><span /><span />
      </button>
      {aberto && (
        <nav className="p-menu-aberto" aria-label="Menu">
          <a href="#cardapio" onClick={fechar}>Cardápio</a>
          <a href="#noite" onClick={fechar}>A noite</a>
          <a href="#onde" onClick={fechar}>Onde fica</a>
          <button type="button" onClick={() => { fechar(); onSwitchVersion(); }}>Versão Clássica</button>
          <a href={waLink('Olá! Vim pelo site do O Jacaré e quero falar com vocês.')} target="_blank" rel="noopener" onClick={fechar}>WhatsApp</a>
        </nav>
      )}
    </div>
  );
}

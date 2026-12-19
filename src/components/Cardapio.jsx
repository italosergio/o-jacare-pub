import { useState } from 'react';
import { MENU, MENU_TABS } from '../data/menu.js';
import { waLink } from '../data/site.js';
import Reveal from './Reveal.jsx';

export default function Cardapio({ selected, onToggle }) {
  const [category, setCategory] = useState('casa');

  return (
    <section id="cardapio">
      <div className="wrap">
        <Reveal className="sec-head">
          <span className="hand">monta teu pedido aí</span>
          <h2>Cardápio da casa</h2>
          <p>
            Toque nos itens que você quer e envie a lista pronta pelo WhatsApp — a
            casa confirma disponibilidade e valores na conversa.
          </p>
        </Reveal>

        <div className="tabs" role="tablist" aria-label="Categorias do cardápio">
          {MENU_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className="tab"
              role="tab"
              aria-selected={category === tab.id}
              onClick={() => setCategory(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="menu-grid">
          {MENU[category].map((item) => {
            const added = selected.includes(item.name);
            return (
              <article className="dish" key={item.name}>
                <img src={item.image} alt={item.alt} loading="lazy" />
                <div className="dish-body">
                  <span className="dish-tag">{item.tag}</span>
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                  <button
                    type="button"
                    className={`add-btn${added ? ' added' : ''}`}
                    aria-pressed={added}
                    onClick={() => onToggle(item.name)}
                  >
                    {added ? '✓ No seu pedido' : '+ Adicionar ao pedido'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <p className="menu-note">
          Cardápio variado, com entradas, petiscos, sobremesas e opções vegetarianas.
          <a
            href={waLink('Olá! Pode me mandar o cardápio completo do O Jacaré?')}
            target="_blank"
            rel="noopener"
          >
            Pedir o cardápio completo no WhatsApp →
          </a>
        </p>
      </div>
    </section>
  );
}

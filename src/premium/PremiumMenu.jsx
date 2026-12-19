import { useState } from 'react';
import { MENU, MENU_TABS } from '../data/menu.js';
import { waLink } from '../data/site.js';
import { WhatsAppIcon } from '../components/icons.jsx';

export const orderMessage = (selected) =>
  'Olá! Vim pelo site do O Jacaré e quero pedir:\n' +
  selected.map((name) => `• ${name}`).join('\n') +
  '\nPode confirmar disponibilidade e valores?';

/** Cardápio em abas com montador de pedido (mesmos dados da versão Clássica). */
export default function PremiumMenu({ selected, onToggle }) {
  const [tab, setTab] = useState('casa');

  return (
    <section className="p-light" id="cardapio">
      <span className="p-hand">monta teu pedido aí</span>
      <h2>
        Cardápio <em>da casa</em>
      </h2>
      <p className="p-lead">
        Toque nos itens que você quer e envie a lista pronta pelo WhatsApp — a casa confirma
        disponibilidade e valores na conversa.
      </p>
      <div className="p-tabs" role="tablist" aria-label="Categorias do cardápio">
        {MENU_TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            className="p-tab"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="p-menu-layout">
        <div>
          <div className="p-menu-grid">
            {MENU[tab].map((item) => {
              const added = selected.includes(item.name);
              return (
                <article className="p-dish" key={item.name}>
                  <div className="p-ph">
                    <img src={item.image} alt={item.alt} loading="lazy" />
                  </div>
                  <div className="p-dish-body">
                    <span className="p-dish-tag">{item.tag}</span>
                    <h3>{item.name}</h3>
                    <p>{item.description}</p>
                    <button
                      type="button"
                      className={`p-add-btn${added ? ' p-added' : ''}`}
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
          <p className="p-menu-note">
            Cardápio variado, com entradas, petiscos, sobremesas e opções vegetarianas.{' '}
            <a
              href={waLink('Olá! Pode me mandar o cardápio completo do O Jacaré?')}
              target="_blank"
              rel="noopener"
            >
              Pedir o cardápio completo no WhatsApp →
            </a>
          </p>
        </div>
        <aside className="p-summary" aria-label="Resumo do pedido">
          <span className="p-hand">quase lá…</span>
          <h3>Seu pedido</h3>
          {selected.length === 0 ? (
            <p className="p-empty">
              Nenhum item ainda. Toque em “Adicionar ao pedido” nos pratos e drinks que você quer.
            </p>
          ) : (
            <ul>
              {selected.map((name) => (
                <li key={name}>
                  <span>{name}</span>
                  <button
                    type="button"
                    aria-label={`Remover ${name} do pedido`}
                    onClick={() => onToggle(name)}
                  >
                    ✕
                  </button>
                </li>
              ))}
            </ul>
          )}
          <a
            className="p-send"
            href={selected.length ? waLink(orderMessage(selected)) : undefined}
            target="_blank"
            rel="noopener"
            aria-disabled={selected.length === 0}
          >
            <WhatsAppIcon />
            Enviar no WhatsApp
          </a>
          <p className="p-hint">A lista vai pronta na conversa com a casa: é só apertar enviar por lá.</p>
        </aside>
      </div>
    </section>
  );
}

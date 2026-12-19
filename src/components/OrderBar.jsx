import { waLink } from '../data/site.js';

/** Barra flutuante do pedido: envia a lista pronta para o WhatsApp da casa. */
export default function OrderBar({ selected, onClear }) {
  if (!selected.length) return null;

  const message =
    'Olá! Vim pelo site do O Jacaré e quero pedir:\n' +
    selected.map((name) => `• ${name}`).join('\n') +
    '\nPode confirmar disponibilidade e valores?';

  return (
    <div className="order-bar show" role="region" aria-label="Seu pedido">
      <div className="info">
        <b>
          {selected.length} {selected.length === 1 ? 'item no pedido' : 'itens no pedido'}
        </b>
        <small>{selected.join(' · ')}</small>
      </div>
      <button className="clear" type="button" onClick={onClear}>
        Limpar
      </button>
      <a className="btn btn-wa" href={waLink(message)} target="_blank" rel="noopener">
        Enviar no WhatsApp
      </a>
    </div>
  );
}

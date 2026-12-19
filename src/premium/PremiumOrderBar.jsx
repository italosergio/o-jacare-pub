import { waLink } from '../data/site.js';
import { orderMessage } from './PremiumMenu.jsx';

/** Barra flutuante do pedido da versão Premium. */
export default function PremiumOrderBar({ selected }) {
  if (!selected.length) return null;
  return (
    <div className="p-order-bar p-show" role="region" aria-label="Seu pedido">
      <div className="p-info">
        <b>
          {selected.length} {selected.length === 1 ? 'item no pedido' : 'itens no pedido'}
        </b>
        <small>{selected.join(' · ')}</small>
      </div>
      <a className="p-send" href={waLink(orderMessage(selected))} target="_blank" rel="noopener">
        Enviar no WhatsApp
      </a>
    </div>
  );
}

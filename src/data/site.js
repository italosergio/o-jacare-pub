// Dados centrais da casa — conferidos em fontes públicas (dez/2026).
export const WHATSAPP = '5598991272733';
export const WHATSAPP_DISPLAY = '(98) 99127-2733';
export const INSTAGRAM_URL = 'https://www.instagram.com/o_jacare_pub';
export const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=-2.751787,-42.82597';

export const waLink = (message) =>
  message
    ? `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`
    : `https://wa.me/${WHATSAPP}`;

export const MARQUEE_WORDS = [
  'Peixada maranhense',
  'Pizza',
  'Chopp gelado',
  'Caipirinha',
  'Música ao vivo',
  'Deck na Beira Rio',
  'Cachaças',
  'Petiscos',
];

// order: segunda → domingo (índices de Date.getDay)
export const WEEK = [
  { day: 1, name: 'Segunda-feira' },
  { day: 2, name: 'Terça-feira' },
  { day: 3, name: 'Quarta-feira' },
  { day: 4, name: 'Quinta-feira' },
  { day: 5, name: 'Sexta-feira' },
  { day: 6, name: 'Sábado' },
  { day: 0, name: 'Domingo' },
];

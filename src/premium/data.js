// Conteúdo específico da versão Premium (motion design).
// Cardápio, horários e contatos vêm de src/data/ (compartilhados com a Clássica).

export const MANIFESTO =
  'Depois das lagoas e das dunas, o programa é a Beira Rio: peixada maranhense, chopp gelado, caipirinha e música ao vivo até a meia-noite.';

export const PANELS = [
  {
    image: '/images/fachada-noite.jpg',
    alt: 'Fachada do O Jacaré à noite, com o deck superior cheio de clientes e a estátua do jacaré na entrada',
    title: 'A fachada e o deck',
    caption: 'Mesas na área externa, de frente para o rio.',
  },
  {
    image: '/images/letreiro.jpg',
    alt: 'Letreiro vermelho do O Jacaré com os dizeres pub, restaurante, bar, cocktails e pizza',
    title: 'Pub · restaurante · bar · pizza',
    caption: 'Tudo no mesmo endereço, na Av. Beira Rio.',
  },
  {
    image: '/images/peixada.jpg',
    alt: 'Peixada com peixe frito, pirão em panela de barro e arroz branco',
    title: 'Peixada com pirão',
    caption: 'O clássico maranhense, para dividir na mesa.',
  },
  {
    image: '/images/pizza-sertaneja.jpg',
    alt: 'Pizza sertaneja com carne desfiada e cebola roxa',
    title: 'Pizza saindo do forno',
    caption: 'Calabresa com gorgonzola, sertaneja, meio a meio…',
  },
  {
    image: '/images/caipirinha.jpg',
    alt: 'Caipirinha de limão com muito gelo em copo baixo',
    title: 'Caipirinha gelada',
    caption: 'O drink oficial do fim de tarde na orla.',
  },
  {
    image: '/images/chopp.jpg',
    alt: 'Duas canecas de chopp gelado com colarinho no balcão',
    title: 'Chopp trincando',
    caption: 'Para acompanhar petiscos, pizza e a música.',
  },
];

export const NIGHT_ROWS = [
  {
    n: '01',
    title: 'Música ao vivo',
    text: 'Voz, violão e gaita embalando o jantar nas mesas da área externa, com couvert artístico.',
    when: 'Todas as noites',
  },
  {
    n: '02',
    title: 'Deck de frente pro rio',
    text: 'Salão e deck com vista para o Rio Preguiças — de dia para o almoço, à noite para a cerveja gelada.',
    when: 'Área externa',
  },
  {
    n: '03',
    title: 'Bar completo',
    text: 'Chopp gelado, caipirinha, cocktails, cachaças e sucos naturais, como o de abacaxi.',
    when: 'Até 00h',
  },
  {
    n: '04',
    title: 'Delivery & cartões',
    text: 'A casa aceita cartões e pagamentos digitais, e entrega pelo WhatsApp (98) 99127-2733.',
    when: 'Peça de casa',
  },
];

export const STATS = [
  { value: 7, label: 'dias por semana' },
  { value: 13, suffix: 'h', label: 'aberto por dia, 11h–00h' },
  { value: 4.2, decimals: 1, label: 'nota no TripAdvisor' },
  { value: 328, label: 'avaliações de clientes' },
];

// FAQ da Premium (mesmas respostas da Clássica; endereço com número).
export const PREMIUM_FAQ = [
  {
    question: 'Qual é o horário da casa?',
    answer:
      'Aberto todos os dias, das 11h à meia-noite — almoço, tarde no deck e jantar com música ao vivo.',
  },
  {
    question: 'Tem música ao vivo?',
    answer:
      'Tem. À noite a casa recebe música ao vivo (voz, violão e gaita), com couvert artístico — confirme a programação do dia pelo WhatsApp ou no Instagram @o_jacare_pub.',
  },
  {
    question: 'O que tem no cardápio?',
    answer:
      'Comida regional e internacional: peixada maranhense com pirão, pizzas (como a de calabresa com gorgonzola e a sertaneja), entradas, petiscos, sobremesas e opções vegetarianas. No bar: chopp gelado, caipirinha, cocktails e cachaças.',
  },
  {
    question: 'Aceita cartão e faz delivery?',
    answer:
      'Sim, a casa aceita cartões de crédito e pagamentos digitais, e trabalha com delivery — peça pelo WhatsApp (98) 99127-2733.',
  },
  {
    question: 'Como chego lá?',
    answer:
      'O Jacaré fica na Av. Beira Rio, 109, no centro de Barreirinhas, na orla do Rio Preguiças — rua asfaltada, acesso fácil de carro e a poucos minutos a pé das pousadas do centro.',
  },
];

// Cardápio (destaques) — sem preços: a casa confirma valores no WhatsApp.
export const MENU_TABS = [
  { id: 'casa', label: 'Da casa' },
  { id: 'pizza', label: 'Pizzas' },
  { id: 'bar', label: 'Bar & drinks' },
];

export const MENU = {
  casa: [
    {
      name: 'Peixada maranhense',
      description:
        'O clássico da casa: peixe da região servido com pirão e acompanhamentos, para dividir na mesa.',
      tag: 'Prato da casa',
      image: '/images/peixada.jpg',
      alt: 'Peixada com peixe frito, pirão em panela de barro e arroz branco',
    },
    {
      name: 'Pirão da casa',
      description:
        'Pirão encorpado, companheiro fiel da peixada e dos pratos de peixe do cardápio regional.',
      tag: 'Regional',
      image: '/images/pirao.jpg',
      alt: 'Panela de barro com pirão ao lado de arroz branco',
    },
    {
      name: 'Petiscos & entradas',
      description:
        'Porções para beliscar no deck enquanto o chopp chega — peça as opções do dia no WhatsApp.',
      tag: 'Para dividir',
      image: '/images/petiscos.jpg',
      alt: 'Tábua de petiscos com mandioca frita, linguiça e molho',
    },
  ],
  pizza: [
    {
      name: 'Pizza calabresa com gorgonzola',
      description:
        'Calabresa e gorgonzola na mesma pizza — a combinação que os clientes pedem metade/metade.',
      tag: 'Mais pedida',
      image: '/images/pizza-calabresa-gorgonzola.jpg',
      alt: 'Pizza de calabresa com gorgonzola recém-saída do forno',
    },
    {
      name: 'Pizza sertaneja',
      description:
        'Sabor do sertão no forno da casa, ótima para fechar a noite depois do passeio.',
      tag: 'Da casa',
      image: '/images/pizza-sertaneja.jpg',
      alt: 'Pizza sertaneja com carne desfiada e cebola roxa',
    },
    {
      name: 'Pizza meio a meio',
      description:
        'Não conseguiu escolher? Monte a sua com dois sabores e divida com a mesa.',
      tag: 'Do seu jeito',
      image: '/images/pizza-meio-a-meio.jpg',
      alt: 'Pizza grande com cobertura generosa sobre tábua de madeira',
    },
  ],
  bar: [
    {
      name: 'Caipirinha',
      description:
        'Limão, gelo e cachaça na medida — o drink oficial do fim de tarde na Beira Rio.',
      tag: 'Clássico',
      image: '/images/caipirinha.jpg',
      alt: 'Caipirinha de limão com muito gelo em copo baixo',
    },
    {
      name: 'Chopp gelado',
      description:
        'Chopp trincando para acompanhar petiscos, pizza e a música ao vivo.',
      tag: 'Geladíssimo',
      image: '/images/chopp.jpg',
      alt: 'Duas canecas de chopp gelado com colarinho no balcão',
    },
    {
      name: 'Cachaças & cocktails',
      description:
        'Carta de cachaças e cocktails da casa, além de sucos naturais — como o de abacaxi.',
      tag: 'Bar completo',
      image: '/images/cachaca.jpg',
      alt: 'Cachaça sendo servida em copo pequeno',
    },
  ],
};

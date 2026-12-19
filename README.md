# O Jacaré Pub — site-conceito

Site do **O Jacaré Pub** (restaurante, bar e pizzaria na Av. Beira Rio, centro de Barreirinhas/MA, porta de entrada dos Lençóis Maranhenses), construído com **Vite + React**.

> Site-conceito criado para apresentação à casa. Horários e informações conferidos em fontes públicas em dezembro de 2026; confirme valores e programação pelo WhatsApp. Fotos da fachada, do letreiro e da Beira Rio são reais; as dos pratos e drinks são ilustrativas, para trocar pelas oficiais da casa.

## Duas versões no mesmo site

Ao abrir, um **modal** deixa o visitante escolher a experiência — e dá para trocar a qualquer momento pelo menu, sem recarregar (o pedido montado é preservado):

- **Versão Clássica** — direta e completa, com tema claro/escuro.
- **Versão Premium** — cinematográfica, com motion design: abertura em tela cheia com zoom na rolagem, texto que acende palavra por palavra, galeria horizontal dirigida pela rolagem, contadores animados e CTA com parallax.

Fechar o modal mostra a versão Clássica.

## O que tem no site

- Abertura com foto real da fachada e **status aberto/fechado ao vivo** (todos os dias, 11h–00h)
- Sobre a casa, com números rápidos (horários, dias por semana, nota no TripAdvisor)
- **Cardápio em abas** (Da casa · Pizzas · Bar & drinks) com montador de pedido que envia a lista pronta para o WhatsApp da casa — (98) 99127-2733
- Seção da noite na Beira Rio, com música ao vivo
- Galeria de fotos com lightbox
- Horários da semana com destaque para hoje, endereço, mapa e contato
- Instagram [@o_jacare_pub](https://www.instagram.com/o_jacare_pub) e perguntas frequentes

## Como rodar

Pré-requisito: Node.js 18+.

```bash
npm install   # instala as dependências
npm run dev   # ambiente de desenvolvimento (http://localhost:5173)
npm run build # gera a versão de produção em dist/
npm run preview # pré-visualiza o build
```

## Estrutura

```
├── index.html            # entrada HTML (fontes, título, meta)
├── public/
│   ├── favicon.svg
│   └── images/           # fotos do site
└── src/
    ├── main.jsx          # bootstrap do React
    ├── App.jsx           # estado da versão (Clássica/Premium) + pedido
    ├── styles.css        # identidade visual da Clássica (tema claro/escuro)
    ├── version-switch.css# modal de escolha + botão de troca de versão
    ├── components/       # versão Clássica + VersionModal
    ├── premium/          # versão Premium (motion design, CSS escopado)
    └── data/             # cardápio, galeria, FAQ e dados da casa
```

Para atualizar conteúdo (itens do cardápio, fotos, horários, telefone), edite os arquivos em `src/data/` — nenhum componente precisa mudar.

## Publicação

O projeto é um site estático: `npm run build` gera a pasta `dist/`, que pode ser hospedada em qualquer serviço de sites estáticos (Vercel, Netlify, GitHub Pages etc.). Na Vercel, basta importar o repositório — o framework Vite é detectado automaticamente.

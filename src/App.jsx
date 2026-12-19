import { useEffect, useState } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Marquee from './components/Marquee.jsx';
import Sobre from './components/Sobre.jsx';
import Cardapio from './components/Cardapio.jsx';
import Noite from './components/Noite.jsx';
import Galeria from './components/Galeria.jsx';
import OndeFica from './components/OndeFica.jsx';
import Faq from './components/Faq.jsx';
import CtaFinal from './components/CtaFinal.jsx';
import Footer from './components/Footer.jsx';
import OrderBar from './components/OrderBar.jsx';
import VersionModal from './components/VersionModal.jsx';
import PremiumApp from './premium/PremiumApp.jsx';
import './version-switch.css';

export default function App() {
  // Versão do site: 'classica' (aprovada) ou 'premium' (motion design).
  // O modal de escolha abre a cada carregamento; fechar assume a Clássica.
  const [version, setVersion] = useState('classica');
  const [choosing, setChoosing] = useState(true);

  // Itens selecionados no cardápio — compartilhados pelas duas versões,
  // então o pedido montado é preservado ao trocar de versão.
  const [selected, setSelected] = useState([]);

  const toggleItem = (name) =>
    setSelected((current) =>
      current.includes(name)
        ? current.filter((item) => item !== name)
        : [...current, name],
    );

  const chooseVersion = (next) => {
    setVersion(next);
    setChoosing(false);
  };

  // Ao trocar de versão, volta ao topo (as alturas das páginas são bem diferentes).
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [version]);

  return (
    <>
      {version === 'premium' ? (
        <PremiumApp
          selected={selected}
          onToggle={toggleItem}
          onSwitchVersion={() => setVersion('classica')}
        />
      ) : (
        <>
          <Header onSwitchVersion={() => setVersion('premium')} />
          <main id="topo">
            <Hero />
            <Marquee />
            <Sobre />
            <Cardapio selected={selected} onToggle={toggleItem} />
            <Noite />
            <Galeria />
            <OndeFica />
            <Faq />
            <CtaFinal />
          </main>
          <Footer />
          <OrderBar selected={selected} onClear={() => setSelected([])} />
        </>
      )}
      {choosing && <VersionModal onChoose={chooseVersion} />}
    </>
  );
}

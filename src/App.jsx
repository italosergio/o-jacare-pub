import { useState } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Marquee from './components/Marquee.jsx';
import Sobre from './components/Sobre.jsx';
import Cardapio from './components/Cardapio.jsx';
import OrderBar from './components/OrderBar.jsx';

export default function App() {
  const [selected, setSelected] = useState([]);
  const toggleItem = (name) =>
    setSelected((current) =>
      current.includes(name)
        ? current.filter((item) => item !== name)
        : [...current, name],
    );
  return (
    <>
      <Header onSwitchVersion={() => {}} />
      <main id="topo">
        <Hero />
        <Marquee />
        <Sobre />
        <Cardapio selected={selected} onToggle={toggleItem} />
      </main>
      <OrderBar selected={selected} onClear={() => setSelected([])} />
    </>
  );
}

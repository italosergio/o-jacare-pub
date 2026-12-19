import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Marquee from './components/Marquee.jsx';
import Sobre from './components/Sobre.jsx';

export default function App() {
  return (
    <>
      <Header onSwitchVersion={() => {}} />
      <main id="topo">
        <Hero />
        <Marquee />
        <Sobre />
      </main>
    </>
  );
}

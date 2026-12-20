import AtAGlance from './components/AtAGlance';
import Faq from './components/Faq';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Nav from './components/Nav';
import Projects from './components/Projects';
import Recognition from './components/Recognition';
import SectionPair from './components/SectionPair';
import Stack from './components/Stack';
import Work from './components/Work';
import { useHasKeyboard } from './hooks/useHasKeyboard';
import { useInPageLinks } from './hooks/useInPageLinks';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';

export default function App() {
  const hasKeyboard = useHasKeyboard();
  useKeyboardShortcuts(hasKeyboard);
  useInPageLinks();

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <AtAGlance />
        <Work />
        <Projects />
        <Stack />
        <SectionPair>
          <Recognition />
          <Faq />
        </SectionPair>
      </main>
      <Footer showShortcuts={hasKeyboard} />
    </>
  );
}

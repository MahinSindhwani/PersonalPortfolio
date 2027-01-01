import './styles/global.css';
import AsciiField from './components/AsciiField';
import FieldVeil from './components/FieldVeil';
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
      <AsciiField />
      <Nav />
      <main>
        <Hero />
        <FieldVeil>
          <Work />
          <Projects />
          <SectionPair>
            <Stack />
            <Recognition />
          </SectionPair>
        </FieldVeil>
      </main>
      <Footer showShortcuts={hasKeyboard} />
    </>
  );
}

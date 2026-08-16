import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Manufacturing from './components/Manufacturing.jsx';
import PrivateLabel from './components/PrivateLabel.jsx';
import Process from './components/Process.jsx';
import Gallery from './components/Gallery.jsx';
import WhyChoose from './components/WhyChoose.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import StickyCta from './components/StickyCta.jsx';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Manufacturing />
        <PrivateLabel />
        <Process />
        <Gallery />
        <WhyChoose />
        <Contact />
      </main>
      <Footer />
      <StickyCta />
    </>
  );
}

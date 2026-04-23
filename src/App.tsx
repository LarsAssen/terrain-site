import { useEffect } from 'react';
import Nav from './components/Nav/Nav';
import Hero from './components/Hero/Hero';
import ThreeQuestions from './components/ThreeQuestions/ThreeQuestions';
import ProofBar from './components/ProofBar/ProofBar';
import About from './components/About/About';
import Offers from './components/Offers/Offers';
import Resources from './components/Resources/Resources';
import EmailCapture from './components/EmailCapture/EmailCapture';
import PullQuote from './components/PullQuote/PullQuote';
import Footer from './components/Footer/Footer';

function App() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    const targets = document.querySelectorAll('.reveal, .three-q-item, .pullquote-text');
    targets.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Nav />
      <Hero />
      <ThreeQuestions />
      <ProofBar />
      <About />
      <Offers />
      <Resources />
      <EmailCapture />
      <PullQuote />
      <Footer />
    </>
  );
}

export default App;

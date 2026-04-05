import Header from './components/Header';
import Hero from './components/Hero';
import LatestEpisodes from './components/LatestEpisodes';
import About from './components/About';
import Reviews from './components/Reviews';
import Footer from './components/Footer';
import './App.css';


function App() {
  return (
    <div className="min-h-screen bg-#000 bg-castaway-dark antialiased font-sans">
      <Header />
      <Hero />
      <LatestEpisodes />
      <About />
      <Reviews />
      <Footer />
    </div>
  );
}

export default App;
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Technologies from './components/Technologies';
import Blog from './components/Blog';
import Contact from './components/Contact';

function App() {
  return (
    <div className="bg-gray-50 text-gray-900 min-h-screen font-body">
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <Technologies />
        <Blog />
        <Contact />
      </main>
    </div>
  );
}

export default App;

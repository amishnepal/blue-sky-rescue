import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import MarqueeBands from './components/MarqueeBands/MarqueeBands';
import Stats from './components/Stats/Stats';
import About from './components/About/About';
import OurWorks from './components/OurWorks/OurWorks';
import VisionMission from './components/VisionMission/VisionMission';
import Volunteer from './components/Volunteer/Volunteer';
import Documents from './components/Documents/Documents';
import Footer from './components/Footer/Footer';

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <MarqueeBands />
        <Stats />
        <About />
        <OurWorks />
        <VisionMission />
        <Volunteer />
        <Documents />
      </main>
      <Footer />
    </>
  );
}

export default App;

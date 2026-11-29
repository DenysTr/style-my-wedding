import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import PressStrip from "./components/PressStrip";
import Services from "./components/Services";
import About from "./components/About";
import Process from "./components/Process";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="font-body">
      <Navbar />
      <Hero />
      <PressStrip />
      <Services />
      <About />
      <Process />
      <Testimonials />
      <Footer />
    </div>
  );
}

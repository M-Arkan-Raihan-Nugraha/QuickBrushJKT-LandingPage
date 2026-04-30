import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Problem from './components/Problem';
import Solution from './components/Solution';
import Services from './components/Services';
import Gallery from './components/Gallery';
import WhyUs from './components/WhyUs';
import Testimonials from './components/Testimonials';
import Location from './components/Location';
import CTAFinal from './components/CTAFinal';
import Footer from './components/Footer';
import FloatingWA from './components/FloatingWA';

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Problem />
      <Solution />
      <Services />
      <Gallery />
      <WhyUs />
      <Testimonials />
      <Location />
      <CTAFinal />
      <Footer />
      <FloatingWA />
    </div>
  );
}

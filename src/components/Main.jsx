import Hero from "./Hero";
import Features from "./Features";
import HowItWorks from "./HowItWorks";
import Discovery from "./Discovery";
import AboutApp from "./AboutApp";
import AboutUs from "./AboutUs";
import Reviews from "./Reviews";
import Faq from "./Faq";
import LazyContact from "./LazyContact";

export default function Main() {
  return (
    <main>
      <div id="home" className="scroll-mt-28">
        <Hero />
      </div>
      <div id="about-app" className="scroll-mt-28">
        <AboutApp />
      </div>
      <div id="features" className="scroll-mt-28">
        <Features />
      </div>
      <div id="how-it-works" className="scroll-mt-28">
        <HowItWorks />
      </div>
      <div id="discovery" className="scroll-mt-28">
        <Discovery />
      </div>
      <AboutUs />
      <Reviews />
      <Faq />
      <div id="contact" className="scroll-mt-28">
        <LazyContact />
      </div>
    </main>
  );
}

import Hero from "./Hero";
import Features from "./Features";
import HowItWorks from "./HowItWorks";
import Discovery from "./Discovery";
import AboutApp from "./AboutApp";
import AboutUs from "./AboutUs";
import Reviews from "./Reviews";
import Faq from "./Faq";
import LazyContact from "./LazyContact";
import StructuredData from "./StructuredData";
import { getHomeContent } from "@/lib/homeContent";

export default function Main({ locale = "us", pathname = "/" }) {
  const content = getHomeContent(locale);

  return (
    <main lang={content.language}>
      <StructuredData content={content} pathname={pathname} />
      <div id="home" className="scroll-mt-28">
        <Hero content={content.hero} appStoreUrl={content.appStoreUrl} />
      </div>
      <div id="features" className="scroll-mt-28">
        <Features content={content.features} />
      </div>
      <div id="how-it-works" className="scroll-mt-28">
        <HowItWorks content={content.howTo} />
      </div>
      <div id="discovery" className="scroll-mt-28">
        <Discovery content={content.discovery} />
      </div>
      <div id="about-app" className="scroll-mt-28">
        <AboutApp
          content={content.definition}
          appStoreUrl={content.appStoreUrl}
        />
      </div>
      <div id="about-us" className="scroll-mt-28">
        <AboutUs content={content.about} />
      </div>
      <Reviews content={content.reviews} />
      <Faq content={content.faq} />
      <div id="contact" className="scroll-mt-28">
        <LazyContact content={content.contact} />
      </div>
    </main>
  );
}

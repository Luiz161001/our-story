import HeroAnimation from "./HeroAnimation";
import SignatureSVG from "./SignatureSVG";

export default function Hero() {
  return (
    <section className="hero">
      <HeroAnimation className="hero-blob" />
      {/* <SignatureSVG /> */}

      <div className="hero-content">
        <h1 className="hero-title">A Love Story</h1>
        <p className="hero-subtitle">Our timeline, our moments, our memories.</p>
      </div>
    </section>

  );
}

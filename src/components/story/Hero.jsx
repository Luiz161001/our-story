import HeroAnimation from "./HeroAnimation";
import SignatureSVG from "./SignatureSVG";

export default function Hero() {
  return (
    <section
      className="
        relative
        min-h-dvh
        overflow-hidden
        bg-[rgb(var(--bg))]
        bg-cover bg-center bg-no-repeat
      "
      style={{ backgroundImage: "url(/src/assets/hero-bg.png)" }}
    >
      {/* overlay (optional but recommended for readability) */}
      <div className="absolute inset-0 bg-[rgb(var(--bg))]/65" />

      <div className="relative z-10 max-w-[52ch] px-[6vw] py-24">
        <h1 className="text-[rgb(var(--fg))] tracking-[-0.02em] text-[clamp(48px,6vw,84px)]">
          A Love Story
        </h1>
        <p className="mt-3 text-[18px] text-[rgb(var(--muted-fg))]">
          Our timeline, our moments, our memories.
        </p>
      </div>

    </section>
  );
}


import { siteConfig } from "@/config/siteConfig";

interface HeroSectionProps {
  onOpenChat: () => void;
}

export function HeroSection({ onOpenChat }: HeroSectionProps) {
  return (
    <section className="hero">
      <h1 className="sr-only">{siteConfig.hero.srHeading}</h1>
      <div className="hero__note" data-sq>
        <div className="hero__meta">
          <span className="badge" data-sq>
            <i className="badge__dot" aria-hidden="true" />
            {siteConfig.hero.badge}
          </span>
          <span>{siteConfig.hero.meta}</span>
        </div>
        <p className="hero__lead">
          {siteConfig.hero.leadLine1}
          <br /> {siteConfig.hero.leadLine2}{" "}
          <span>{siteConfig.hero.leadSecondary}</span>
        </p>
        <div className="hero__actions">
          <button
            type="button"
            className="hero__chat-cta"
            onClick={onOpenChat}
            aria-label={siteConfig.os.composer.openLabel}
          >
            <span>{siteConfig.os.composer.openLabel}</span>
            <span aria-hidden="true">↗</span>
          </button>
        </div>
      </div>
    </section>
  );
}

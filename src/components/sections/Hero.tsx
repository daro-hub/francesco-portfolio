import Link from "next/link";
import { content } from "@/resources/content";
import { dictionary } from "@/i18n";
import { ArrowUpRightIcon } from "@/components/icons";
import { HeroStack } from "@/components/home/HeroStack";

export function Hero() {
  const { fullName, contact } = content.personal;
  const [firstName, ...rest] = fullName.split(" ");

  return (
    <section id="top" className="h-sec h-ink hero">
      <div className="h-wrap hero-inner">
        <h1 className="hero-name">
          <span className="hero-line">
            <span>{firstName}</span>
          </span>
          <span className="hero-line hero-line-voice">
            <span>{rest.join(" ")}</span>
          </span>
        </h1>

        <div className="hero-row">
          <div className="hero-copy">
            <p className="hero-statement">{dictionary.hero.statement}</p>
            <div className="hero-actions">
              <Link href="/cv" className="pill pill-primary">
                {dictionary.hero.ctaResume}
                <ArrowUpRightIcon />
              </Link>
              <a href={`mailto:${contact.email}`} className="pill pill-ghost">
                {dictionary.hero.emailMe}
              </a>
            </div>
          </div>

          <HeroStack />
        </div>

        <div className="h-bar hero-bar">
          <span>{contact.location}</span>
          <span className="hero-bar-role">{content.personal.tagline}</span>
          <span className="hero-bar-open">
            <i aria-hidden="true" />
            {dictionary.hero.bar.open}
          </span>
          <a href="#about" className="hero-bar-scroll">
            {dictionary.hero.bar.scroll} <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>
    </section>
  );
}

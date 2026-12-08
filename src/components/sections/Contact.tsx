import Link from "next/link";
import { content } from "@/resources/content";
import { dictionary } from "@/i18n";
import { ArrowUpRightIcon } from "@/components/icons";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { CopyButton } from "@/components/home/CopyButton";

export function Contact() {
  const { contact, fullName } = content.personal;
  const phoneDigits = contact.phone.replace(/[^0-9+]/g, "");
  const year = new Date().getFullYear(); // anno della build statica

  return (
    <section id="contact" className="h-sec h-blue contact">
      <div className="h-wrap">
        <SectionHeading text={dictionary.contact.heading} />
        <p className="h-intro">{dictionary.hero.seeking}</p>

        <div className="contact-mail">
          <a href={`mailto:${contact.email}`} className="contact-email">
            {contact.email}
          </a>
          <CopyButton value={contact.email} label={dictionary.contact.copy} copiedLabel={dictionary.contact.copied} />
        </div>

        <div className="contact-links">
          <Link href="/cv" className="pill pill-light">
            {dictionary.hero.ctaResume}
            <ArrowUpRightIcon />
          </Link>
          <a href={contact.linkedin} target="_blank" rel="noreferrer" className="pill pill-outline">
            {dictionary.hero.linkedin}
            <ArrowUpRightIcon />
          </a>
          <a href={contact.github} target="_blank" rel="noreferrer" className="pill pill-outline">
            {dictionary.hero.github}
            <ArrowUpRightIcon />
          </a>
          <a href={`tel:${phoneDigits}`} className="contact-phone">
            {contact.phone}
          </a>
        </div>

        <footer className="contact-foot">
          <span>
            © {year} {fullName}
          </span>
          <span>{contact.location}</span>
          <a href="#top">
            {dictionary.contact.backToTop} <span aria-hidden="true">↑</span>
          </a>
        </footer>
      </div>
    </section>
  );
}

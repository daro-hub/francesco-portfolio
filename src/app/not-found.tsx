import Link from "next/link";
import type { Metadata } from "next";
import { dictionary } from "@/i18n";
import { ArrowLeftIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "404",
};

// 404 nello stile dei fogli: un solo foglio d'inchiostro, un'uscita.
export default function NotFound() {
  const t = dictionary.notFound;
  return (
    <main className="h-sec h-ink not-found">
      <div className="h-wrap">
        <p className="h-sign">{t.sign}</p>
        <h1 className="h-title">
          {t.heading[0]} <em>{t.heading[1]}</em>
        </h1>
        <p className="h-intro">{t.text}</p>
        <Link href="/" className="pill pill-primary">
          <ArrowLeftIcon />
          {t.home}
        </Link>
      </div>
    </main>
  );
}

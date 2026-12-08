"use client";

import { useEffect, useState } from "react";

/**
 * Sezione attiva = quella che attraversa la linea a metà schermo. Con lo
 * scroll libero le sezioni sono spesso più alte del viewport: confrontare la
 * percentuale visibile (come prima) premiava le sezioni corte e accendeva due
 * voci della nav insieme. Una sottile fascia centrale come rootMargin dà
 * sempre una sola sezione attiva.
 */
export function useActiveSection(ids: readonly string[]): string | undefined {
  const [active, setActive] = useState<string | undefined>(ids[0]);
  const key = ids.join("|");

  useEffect(() => {
    const elements = key
      .split("|")
      .map((id) => (id ? document.getElementById(id) : null))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-50% 0px -49% 0px", threshold: 0 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [key]);

  return active;
}

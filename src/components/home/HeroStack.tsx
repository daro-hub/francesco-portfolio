"use client";

import { useEffect, useState } from "react";
import { dictionary } from "@/i18n";

const layers = dictionary.hero.stack;
const STEP_MS = 3200;

/**
 * L'interazione firma della pagina: lo stack intero, un livello per riga.
 * Da solo sale dall'hardware all'AI ("dal terminale di pagamento al
 * modello"); appena il visitatore ci entra col puntatore o col focus,
 * l'avanzamento si ferma e comanda lui.
 */
export function HeroStack() {
  const [active, setActive] = useState<number>(layers.length - 1);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setAuto(false);
  }, []);

  useEffect(() => {
    if (!auto) return;
    const timer = window.setTimeout(() => {
      setActive((i) => (i === 0 ? layers.length - 1 : i - 1));
    }, STEP_MS);
    return () => window.clearTimeout(timer);
  }, [auto, active]);

  const take = (i: number) => {
    setAuto(false);
    setActive(i);
  };

  return (
    <ol
      className="hero-stack"
      aria-label={dictionary.hero.stackLabel}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") setAuto(false);
      }}
    >
      {layers.map((layer, i) => {
        const isActive = i === active;
        return (
          <li key={layer.id} className={isActive ? "is-active" : undefined}>
            <button
              type="button"
              aria-expanded={isActive}
              aria-controls={`layer-${layer.id}`}
              onClick={() => take(i)}
              onMouseEnter={() => {
                if (!auto) setActive(i);
              }}
              onFocus={() => take(i)}
            >
              <span className="stack-idx">L{layers.length - i}</span>
              <span className="stack-name">{layer.name}</span>
              <span className="stack-short">{layer.tech[0]}</span>
            </button>
            <div className="stack-body" id={`layer-${layer.id}`}>
              <div>
                <p className="stack-note">{layer.note}</p>
                <p className="stack-tech">{layer.tech.join(" · ")}</p>
              </div>
            </div>
            {isActive && auto && <span className="stack-progress" key={active} aria-hidden="true" />}
          </li>
        );
      })}
    </ol>
  );
}

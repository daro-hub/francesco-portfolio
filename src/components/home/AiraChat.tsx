"use client";

import { useEffect, useRef, useState } from "react";
import { dictionary } from "@/i18n";
import "./aira.css";

const chat = dictionary.projects.chat;
const total = chat.messages.length;

/**
 * Il prodotto vero, in HTML vivo: una conversazione d'esempio con Aira che si
 * svolge quando la finestra entra nello schermo. Il render del server mostra
 * già tutta la conversazione (nessun vuoto senza JS); il client la riavvolge
 * solo se può farla ripartire, e mai con movimento ridotto.
 */
export function AiraChat() {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState<number>(total);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    setShown(0);
    const timers: number[] = [];
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        // me → (typing) aira → me → (typing) aira
        let t = 250;
        chat.messages.forEach((message, i) => {
          if (message.from === "aira") {
            timers.push(window.setTimeout(() => setTyping(true), t));
            t += 1100;
            timers.push(
              window.setTimeout(() => {
                setTyping(false);
                setShown(i + 1);
              }, t),
            );
            t += 900;
          } else {
            timers.push(window.setTimeout(() => setShown(i + 1), t));
            t += 700;
          }
        });
      },
      { threshold: 0.45 },
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  return (
    <div className="aira" ref={ref}>
      <div className="aira-top">
        <span className="aira-avatar" aria-hidden="true">
          A
        </span>
        <span className="aira-title">{chat.title}</span>
        <span className="aira-badge">{chat.badge}</span>
      </div>
      {/* Tutti i messaggi sono sempre nel layout (la finestra non cambia
          altezza mentre la conversazione avanza): quelli non ancora arrivati
          sono solo invisibili, e i puntini di scrittura stanno al loro posto. */}
      <ol className="aira-thread" aria-live="polite">
        {chat.messages.map((message, i) => {
          const visible = i < shown;
          const isTyping = typing && i === shown;
          return (
            <li
              key={i}
              className={`aira-msg aira-msg-${message.from}${visible ? " is-in" : ""}`}
              aria-hidden={visible ? undefined : true}
            >
              <div className="aira-bubble">
                <p>{message.text}</p>
                {"sources" in message && message.sources && (
                  <ul className="aira-sources">
                    {message.sources.map((source) => (
                      <li key={source}>{source}</li>
                    ))}
                  </ul>
                )}
              </div>
              {isTyping && (
                <span className="aira-dots" role="status" aria-label={chat.typing}>
                  <span />
                  <span />
                  <span />
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

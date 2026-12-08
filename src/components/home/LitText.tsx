interface LitTextProps {
  text: string;
  className?: string;
}

/**
 * Paragrafo che "si accende" scorrendo: ogni parola passa da spenta a piena
 * mentre la sua riga attraversa lo schermo (CSS scroll-driven animations).
 * Dove l'API non c'è, o con movimento ridotto, il testo è semplicemente pieno.
 */
export function LitText({ text, className }: LitTextProps) {
  const words = text.split(" ");
  return (
    <p className={`lit${className ? ` ${className}` : ""}`}>
      {words.map((word, i) => (
        <span key={i} className="lit-w">
          {word}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </p>
  );
}

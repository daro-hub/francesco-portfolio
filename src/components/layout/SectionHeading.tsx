interface SectionHeadingProps {
  /** [parte forte, chiusa in corsivo]: il contrasto di famiglia dentro lo stesso titolo. */
  text: readonly [string, string];
}

export function SectionHeading({ text }: SectionHeadingProps) {
  return (
    <h2 className="h-title">
      {text[0]} <em>{text[1]}</em>
    </h2>
  );
}

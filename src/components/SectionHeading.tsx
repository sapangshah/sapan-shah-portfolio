type SectionHeadingProps = {
  id: string;
  eyebrow: string;
  title: string;
  /** Optional word(s) rendered in the accent colour after the title. */
  accent?: string;
  intro?: string;
};

export function SectionHeading({ id, eyebrow, title, accent, intro }: SectionHeadingProps) {
  return (
    <header className="section-heading reveal">
      <p className="eyebrow">
        <span className="eyebrow__tag">{eyebrow}</span>
        <span className="eyebrow__line" aria-hidden="true" />
      </p>
      <h2 id={`${id}-title`} className="section-title">
        {title}
        {accent ? <span className="text-accent"> {accent}</span> : null}
        <span className="text-accent">.</span>
      </h2>
      {intro ? <p className="section-intro">{intro}</p> : null}
    </header>
  );
}

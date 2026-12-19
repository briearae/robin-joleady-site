type SectionHeadingProps = {
  title: string;
  id: string;
  lede?: string;
};

export function SectionHeading({ title, id, lede }: SectionHeadingProps) {
  return (
    <header className="section-heading">
      <h2 id={id} className="section-title">
        {title}
      </h2>
      {lede ? <p className="lede">{lede}</p> : null}
    </header>
  );
}

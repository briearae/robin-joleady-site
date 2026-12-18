type SectionHeadingProps = {
  index: string;
  title: string;
  id: string;
  lede?: string;
};

export function SectionHeading({ index, title, id, lede }: SectionHeadingProps) {
  return (
    <header className="section-heading">
      <p className="index">{index}</p>
      <h2 id={id} className="section-title">
        {title}
      </h2>
      {lede ? <p className="lede">{lede}</p> : null}
    </header>
  );
}

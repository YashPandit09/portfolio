export default function Block({
  id, title, aside, children,
}: {
  id: string;
  title: string;
  aside?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="block" aria-labelledby={id + '-title'}>
      <div className="container block-inner">
        <header className="block-head">
          <h2 id={id + '-title'} className="block-title">{title}</h2>
          {aside && <div className="block-aside">{aside}</div>}
        </header>
        {children}
      </div>
    </section>
  );
}

export default function SectionHeading({ eyebrow, title, intro, as: Tag = 'h2' }) {
  return (
    <header className="mx-auto mb-12 max-w-2xl text-center">
      {eyebrow && <p className="mb-3 text-xs font-medium tracking-[0.2em] text-gold-dark uppercase">{eyebrow}</p>}
      <Tag className="text-4xl sm:text-5xl">{title}</Tag>
      <span className="mx-auto mt-4 block h-px w-16 bg-gold" aria-hidden="true" />
      {intro && <p className="mt-4 text-brown/80">{intro}</p>}
    </header>
  );
}

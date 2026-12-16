export default function FeatureGrid({ items, numbered = false }) {
  const List = numbered ? 'ol' : 'ul';
  return (
    <List className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {items.map(({ icon: Icon, title, text }, i) => (
        <li key={title} className="card card-hover p-6 text-center">
          <span className="mx-auto grid size-14 place-items-center rounded-full bg-beige/60 text-gold-dark">
            <Icon size={24} aria-hidden="true" />
          </span>
          {numbered && <p className="mt-3 text-xs font-medium tracking-widest text-gold-dark uppercase">Step {i + 1}</p>}
          <h3 className="mt-3 text-2xl">{title}</h3>
          <p className="mt-2 text-sm text-brown/75">{text}</p>
        </li>
      ))}
    </List>
  );
}

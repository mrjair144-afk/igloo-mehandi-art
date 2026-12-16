export default function PageHeader({ title, intro }) {
  return (
    <div className="border-b border-gold/30 bg-linear-to-b from-beige to-cream py-14 text-center sm:py-20">
      <div className="container-page animate-fade-in">
        <h1 className="text-4xl sm:text-6xl">{title}</h1>
        <span className="mx-auto mt-4 block h-px w-16 bg-gold" aria-hidden="true" />
        {intro && <p className="mx-auto mt-4 max-w-2xl text-brown/80">{intro}</p>}
      </div>
    </div>
  );
}

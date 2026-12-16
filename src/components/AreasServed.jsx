import LocationList from './LocationList.jsx';

export default function AreasServed() {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="mb-6 text-brown/80">
        Looking for a Mehndi Artist in Musiri, Thuraiyur or Perambalur, or a Bridal Mehndi Artist in Trichy?
        Prassana offers home service in these areas.
      </p>
      <LocationList className="justify-center" />
    </div>
  );
}

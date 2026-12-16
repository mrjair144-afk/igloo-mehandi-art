export default function FormErrorSummary({ errors }) {
  const count = Object.keys(errors).length;
  if (!count) return null;
  return (
    <p role="alert" className="col-span-full rounded-xl bg-red-50 p-4 text-sm text-red-800">
      Please correct {count} {count === 1 ? 'field' : 'fields'} below.
    </p>
  );
}

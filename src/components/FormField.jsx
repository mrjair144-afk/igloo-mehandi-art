export default function FormField({ label, name, error, as: Tag = 'input', wrapperClass = '', children, ...props }) {
  const errorId = `${name}-error`;
  return (
    <div className={`min-w-0 ${wrapperClass}`}>
      <label htmlFor={name} className="text-sm font-medium">{label}</label>
      <Tag id={name} name={name} className="field" aria-invalid={Boolean(error)} aria-describedby={error ? errorId : undefined} {...props}>
        {children}
      </Tag>
      {error && <p id={errorId} className="mt-1 text-sm text-red-700">{error}</p>}
    </div>
  );
}

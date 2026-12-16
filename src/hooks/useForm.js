import { useState } from 'react';

// Shared state, validation and focus handling for the site's forms.
export default function useForm(initial, validate, onValid) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});

  const setValue = (name, value) => {
    setValues((v) => ({ ...v, [name]: value }));
    setErrors(({ [name]: _cleared, ...rest }) => rest);
  };

  const bind = (name) => ({
    name,
    value: values[name],
    error: errors[name],
    onChange: (e) => setValue(name, e.target.value),
  });

  const onSubmit = (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      const field = e.currentTarget.elements[first];
      (field?.focus ? field : field?.[0])?.focus();
      return;
    }
    onValid(values);
  };

  const reset = () => {
    setValues(initial);
    setErrors({});
  };

  return { values, errors, setValue, bind, onSubmit, reset };
}

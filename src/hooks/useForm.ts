import { useState, ChangeEvent } from 'react';

interface FormValidation<T> {
  [key: string]: (value: any) => string | null;
}

export function useForm<T extends Record<string, any>>(initialValues: T, validations?: FormValidation<T>) {
  const [values, setValues] = useState<T>(initialValues);
  const [errors, setErrors] = useState<Record<string, string | null>>({});

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    
    let parsedValue: any = value;
    if (type === 'checkbox' && e.target instanceof HTMLInputElement) {
      parsedValue = e.target.checked;
    }

    setValues((prev) => ({ ...prev, [name]: parsedValue }));

    if (validations && validations[name]) {
      const errorMsg = validations[name](parsedValue);
      setErrors((prev) => ({ ...prev, [name]: errorMsg }));
    } else {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const resetForm = () => {
    setValues(initialValues);
    setErrors({});
  };

  const validateAll = (): boolean => {
    if (!validations) return true;
    let isValid = true;
    const newErrors: Record<string, string | null> = {};

    Object.keys(validations).forEach((key) => {
      const errorMsg = validations[key](values[key]);
      if (errorMsg) {
        isValid = false;
        newErrors[key] = errorMsg;
      }
    });

    setErrors((prev) => ({ ...prev, ...newErrors }));
    return isValid;
  };

  return { values, errors, handleChange, resetForm, validateAll, setValues };
}

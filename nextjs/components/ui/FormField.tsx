import type { InputHTMLAttributes } from 'react';

type FormFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  id: string;
  label: string;
  error?: string;
  hint?: string;
};

export function FormField({ id, label, error, hint, className, ...props }: FormFieldProps) {
  return <div className={className}>
    <label htmlFor={id} className="field-label">{label}{props.required && <span aria-hidden="true"> *</span>}</label>
    <input {...props} id={id} className="input-brand" aria-required={props.required || undefined} aria-invalid={!!error} aria-describedby={[hint ? `${id}-hint` : '', error ? `${id}-error` : ''].filter(Boolean).join(' ') || undefined} />
    {hint && <p id={`${id}-hint`} className="field-help">{hint}</p>}
    {error && <p id={`${id}-error`} className="field-error">{error}</p>}
  </div>;
}

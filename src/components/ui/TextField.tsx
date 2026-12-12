import type { ComponentPropsWithoutRef } from 'react';

type Props = Omit<ComponentPropsWithoutRef<'input'>, 'aria-invalid'> & {
  id: string;
  label: string;
  help?: string;
  error?: string;
};

export default function TextField({
  id,
  label,
  help,
  error,
  className,
  'aria-describedby': description,
  ...props
}: Props) {
  const helpId = help ? `${id}-help` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [description, helpId, errorId].filter(Boolean).join(' ') || undefined;
  const classes = className ? `ui-field__input ${className}` : 'ui-field__input';

  return (
    <div className="ui-field">
      <label className="ui-field__label" htmlFor={id}>{label}</label>
      <input
        {...props}
        className={classes}
        id={id}
        aria-describedby={describedBy}
        aria-invalid={error ? true : undefined}
      />
      {help && <p id={helpId} className="ui-field__help">{help}</p>}
      {error && <p id={errorId} className="ui-field__error">{error}</p>}
    </div>
  );
}

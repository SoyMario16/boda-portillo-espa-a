import type { ComponentPropsWithoutRef } from 'react';

type Props = ComponentPropsWithoutRef<'button'> & {
  variant?: 'primary' | 'secondary';
};

export default function Button({
  variant = 'primary',
  type = 'button',
  className,
  ...props
}: Props) {
  const classes = className ? `ui-button ${className}` : 'ui-button';

  return <button {...props} type={type} className={classes} data-variant={variant} />;
}

import type { ReactNode } from 'react';

type Props = {
  children: ReactNode;
  tone?: 'status' | 'error';
};

export default function Message({ children, tone = 'status' }: Props) {
  return (
    <p className="ui-message" data-tone={tone} role={tone === 'error' ? 'alert' : 'status'}>
      {children}
    </p>
  );
}

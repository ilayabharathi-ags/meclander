import type { ReactNode } from 'react';
import './interior-pages.css';

export default function PageShell({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <main className={`mec-interior pt-24 ${className}`.trim()}>{children}</main>;
}

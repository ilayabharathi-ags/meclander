import type { ReactNode } from 'react';
import './interior-pages.css';

export default function PageShell({ children }: { children: ReactNode }) {
  return <main className="mec-interior pt-24">{children}</main>;
}

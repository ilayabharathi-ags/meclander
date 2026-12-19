import Link from 'next/link';
import { routePath } from '@/lib/site-path';

export type BreadcrumbItem = { name: string; path: string };

export function Breadcrumbs({ items, className = '' }: { items: BreadcrumbItem[]; className?: string }) {
  return (
    <nav aria-label="Breadcrumb" className={`mec-breadcrumbs ${className}`.trim()}>
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs opacity-80">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={item.path} className="inline-flex items-center gap-2">
              {index > 0 && <span aria-hidden="true">/</span>}
              {isLast ? (
                <span aria-current="page">{item.name}</span>
              ) : (
                <Link href={routePath(item.path)} prefetch={false} className="hover:underline">
                  {item.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

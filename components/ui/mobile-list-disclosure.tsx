'use client';

import { useId, useState, type ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';
import './mobile-list-disclosure.css';

export default function MobileListDisclosure({
  children,
  label,
  className = '',
}: {
  children: ReactNode;
  label: string;
  className?: string;
}) {
  const [expanded, setExpanded] = useState(false);
  const listId = useId();

  return (
    <div className={`mobile-list-disclosure ${className}`} data-expanded={expanded}>
      <div id={listId} className="mobile-list-disclosure-content">{children}</div>
      <button
        type="button"
        className="mobile-list-disclosure-toggle"
        aria-controls={listId}
        aria-expanded={expanded}
        aria-label={`See ${expanded ? 'fewer' : 'more'} ${label}`}
        onClick={() => setExpanded((value) => !value)}
      >
        {expanded ? 'See less' : 'See more'}
        <ChevronDown aria-hidden="true" data-icon-size="small" />
      </button>
    </div>
  );
}

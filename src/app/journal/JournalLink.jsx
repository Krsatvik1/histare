'use client';

import { useTransition } from '../context/TransitionContext';

// A real <a href> (works without JS, keyboard and middle-click friendly) that uses the
// site's page-transition navigation on a plain click.
export default function JournalLink({ href, label, className, children, ...rest }) {
  const { navigate } = useTransition();
  return (
    <a
      href={href}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        e.preventDefault();
        navigate(href, label);
      }}
      className={className}
      {...rest}
    >
      {children}
    </a>
  );
}

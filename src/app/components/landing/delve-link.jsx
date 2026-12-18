'use client';
import React from 'react';
import { useTransition } from '../../context/TransitionContext';

// A real <a href> (works without JS, middle-click, keyboard) that uses the site's
// page-transition navigate() for plain left clicks, like the navbar does.
export function useTransitionLinkHandler(href, label) {
  const { navigate } = useTransition();
  return (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    navigate(href, label);
  };
}

export default function DelveLink({ href, label, children = 'Delve Deeper', className = '', tone = 'navy' }) {
  const onClick = useTransitionLinkHandler(href, label);
  const tones = {
    navy: 'border-[#3c597B] text-[#3c597B] hover:bg-[#3c597B] hover:text-white focus-visible:outline-[#3c597B]',
    light: 'border-white/80 text-white hover:bg-white hover:text-[#1e1e1e] focus-visible:outline-white',
  };
  return (
    <a
      href={href}
      onClick={onClick}
      className={`group inline-flex items-center gap-2 border rounded-full px-5 py-2 text-sm sm:text-base transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 ${tones[tone]} ${className}`}
      style={{ fontFamily: 'Optima' }}
    >
      <span>{children}</span>
      <span aria-hidden="true" className="transition-transform duration-300 motion-safe:group-hover:translate-x-1">→</span>
    </a>
  );
}

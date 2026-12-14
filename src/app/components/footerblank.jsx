'use client';
// Light-theme global footer (kept as a wrapper so existing page imports work).
import SiteFooter from './SiteFooter';

export default function Footer(props) {
  return <SiteFooter theme="light" {...props} />;
}

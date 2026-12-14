import React from 'react';
import Footer from '../components/footerblank';
import { CONTACT } from '../lib/contact';

export const metadata = {
  title: 'Privacy Policy | Histare',
  description: 'How Histare Concepts Private Limited handles personal data collected through this website.',
};

// TODO(Histare): the full Privacy Policy text has been requested from Histare.
// Until it arrives this page carries only the statement already on the site.
export default function PrivacyPolicyPage() {
  return (
    <div className="w-full min-h-screen text-gray-700">
      <div className="max-w-4xl mx-auto px-4 md:px-8 pt-36 pb-16">
        <h1 className="text-3xl md:text-4xl lg:text-5xl text-[#3c5978] text-center mb-12" style={{ fontFamily: 'Rofane' }}>
          Privacy Policy
        </h1>

        <div className="space-y-6 text-sm md:text-base leading-relaxed text-justify" style={{ fontFamily: 'Optima' }}>
          <p>
            Histare Concepts Private Limited (&quot;Histare&quot;, &quot;We&quot;, &quot;Us&quot;, &quot;Our&quot;) operates this website.
            We care about your privacy and the protection of your personal data.
          </p>
          <p>
            If you have any questions about how we handle personal data, write to {CONTACT.company}, New Delhi, India at{' '}
            <a href={`mailto:${CONTACT.email}`} className="underline hover:text-[#3c5978]">{CONTACT.email}</a>.
          </p>
        </div>
      </div>

      <Footer />
    </div>
  );
}

import React from 'react';
import Footer from '../components/footerblank';
import { CONTACT } from '../lib/contact';

export const metadata = {
  title: 'Privacy Policy | Histare',
  description: 'How Histare Concepts Private Limited collects, uses and protects personal data through this website.',
};

const LAST_UPDATED = 'December 2026';

// A general privacy policy for an Indian company website, written to match what
// this site actually does (enquiries, newsletter, embedded videos, hosting logs).
// It follows the Digital Personal Data Protection Act, 2023 and the IT Act, 2000.
// Histare should have it checked by their legal adviser before it goes live.
const SECTIONS = [
  {
    title: 'Introduction',
    items: [
      `This Privacy Policy explains how ${CONTACT.company} ("Histare", "We", "Us", "Our") collects, uses, shares and protects personal data when you visit this website ("Website") or contact us through it.`,
      'We process personal data in line with the Digital Personal Data Protection Act, 2023, the Information Technology Act, 2000 and the rules made under them.',
      'By using the Website you agree to the practices described here. If you do not agree, please do not use the Website or share your personal data with us.',
    ],
  },
  {
    title: 'Information We Collect',
    items: [
      'Information you give us: when you write to us, call us, sign up for our newsletter or enquire about an artwork, programme or service, we receive the details you choose to share, such as your name, email address, phone number, organisation, role and the contents of your message.',
      'Information collected automatically: like most websites, our hosting provider records basic technical information when pages are requested, such as your IP address, browser type, device type, the pages visited and the date and time of the visit. We use this only to keep the Website secure and working.',
      'We do not knowingly collect sensitive personal data such as financial information, passwords, health information or government identity numbers through the Website, and we ask that you do not send it to us.',
    ],
  },
  {
    title: 'How We Use Your Information',
    items: [
      'To respond to your enquiries and requests, and to arrange meetings, viewings or events you ask about.',
      'To send you our newsletter and updates about our programmes, exhibitions and publications, where you have signed up for them. Every newsletter carries a link to unsubscribe at any time.',
      'To operate, maintain, secure and improve the Website.',
      'To meet our legal, accounting and regulatory obligations, and to protect our rights.',
      'We do not sell, rent or trade your personal data.',
    ],
  },
  {
    title: 'Cookies and Embedded Content',
    items: [
      'The Website does not use advertising or tracking cookies of its own.',
      'Some pages show videos embedded from YouTube, and some fonts are loaded from Google Fonts. Your browser connects to these Google services directly when such a page loads, and they may collect technical information such as your IP address, and in YouTube\'s case set cookies, under Google\'s own privacy policy. Our address links to Google Maps, which applies its own privacy policy when you open it.',
      'You can block or delete cookies through your browser settings. The Website will continue to work if you do.',
    ],
  },
  {
    title: 'Sharing Your Information',
    items: [
      'With service providers who help us run the Website and our communications, such as our website host and our email and newsletter provider. They may process your data only on our instructions and must keep it secure.',
      'With our partners, artists or collaborators only where this is needed to respond to your request, for example to arrange the viewing of an artwork, and only with your knowledge.',
      'With government or law-enforcement authorities where the law requires us to.',
      'Some of our service providers may store data on servers outside India. Where this happens we take reasonable steps to make sure your data stays protected, in line with Indian law.',
    ],
  },
  {
    title: 'How Long We Keep It',
    items: [
      'We keep personal data only for as long as we need it for the purposes above, or as long as the law requires. Newsletter details are kept until you unsubscribe. Enquiry correspondence is kept for as long as it is relevant to our relationship with you.',
    ],
  },
  {
    title: 'How We Protect It',
    items: [
      'We use reasonable technical and organisational measures to protect personal data against loss, misuse and unauthorised access. The Website is served over a secure (HTTPS) connection. No method of transmission over the internet is completely secure, however, and we cannot guarantee absolute security.',
    ],
  },
  {
    title: 'Your Rights',
    items: [
      'You may ask us for a summary of the personal data we hold about you and how we use it.',
      'You may ask us to correct, complete, update or erase your personal data.',
      'You may withdraw your consent at any time, for example by unsubscribing from our newsletter. Withdrawing consent does not affect anything done before you withdrew it.',
      'You may nominate another person to exercise these rights on your behalf in the event of your death or incapacity.',
      `To exercise any of these rights, write to us at ${CONTACT.email}. We will respond within a reasonable time, and in any case within the time required by law.`,
    ],
  },
  {
    title: 'Children',
    items: [
      'The Website is not directed at children under 18, and we do not knowingly collect personal data from them. If you believe a child has shared personal data with us, please contact us and we will delete it.',
    ],
  },
  {
    title: 'Links to Other Websites',
    items: [
      'The Website links to other websites, such as news articles, partner sites and social media. We are not responsible for the privacy practices of those websites, and we encourage you to read their privacy policies.',
    ],
  },
  {
    title: 'Changes to This Policy',
    items: [
      'We may update this Privacy Policy from time to time. The latest version will always be on this page, with the date it was last updated.',
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="w-full min-h-screen text-gray-700">
      <div className="max-w-8xl mx-auto px-4 md:px-28 pt-36 pb-16">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#3c5978] text-center mb-4" style={{ fontFamily: 'Rofane' }}>
          Privacy Policy
        </h1>
        <p className="text-center text-sm text-gray-500 mb-12" style={{ fontFamily: 'Optima' }}>
          Last updated: {LAST_UPDATED}
        </p>

        <div className="space-y-8 text-sm md:text-base leading-relaxed" style={{ fontFamily: 'Optima' }}>
          {SECTIONS.map((section, s) => (
            <section key={section.title}>
              <h2 className="text-xl md:text-2xl font-semibold text-[#3c5978] mb-4" style={{ fontFamily: 'Rofane' }}>
                {s + 1}. {section.title}
              </h2>
              <div className="space-y-4 text-justify">
                {section.items.map((item, i) => (
                  <div key={i}>
                    <span className="font-medium">{s + 1}.{i + 1}</span> {item}
                  </div>
                ))}
              </div>
            </section>
          ))}

          <section>
            <h2 className="text-xl md:text-2xl font-semibold text-[#3c5978] mb-4" style={{ fontFamily: 'Rofane' }}>
              {SECTIONS.length + 1}. Contact and Grievances
            </h2>
            <div className="space-y-4 text-justify">
              <div>
                <span className="font-medium">{SECTIONS.length + 1}.1</span> For any question or complaint about this Privacy Policy or how we handle your personal data, please contact our Grievance Officer:
              </div>
              <address className="not-italic pl-6">
                Grievance Officer, {CONTACT.company}
                <br />
                {CONTACT.addressLines.join(' ')}
                <br />
                Email:{' '}
                <a href={`mailto:${CONTACT.email}`} className="underline hover:text-[#3c5978]">{CONTACT.email}</a>
                <br />
                Phone: {CONTACT.phone}
              </address>
              <div>
                <span className="font-medium">{SECTIONS.length + 1}.2</span> If you are not satisfied with our response, you may approach the Data Protection Board of India.
              </div>
            </div>
          </section>
        </div>
      </div>

      <Footer />
    </div>
  );
}

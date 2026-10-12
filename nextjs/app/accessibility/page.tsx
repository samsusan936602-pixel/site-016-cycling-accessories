import { siteConfig } from '@/config/site';
import { PolicyDocument } from '@/components/layout/PolicyDocument';

export const metadata = {
  title: 'Accessibility Statement —Chainline Supply',
  alternates: { canonical: '/accessibility' },
  description:
    'Accessibility Statement for Chainline Supply LLC. Our commitment to WCAG 2.1 AA and ADA compliance.',
};

export default function AccessibilityPage() {
  return (
    <PolicyDocument><div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="font-[var(--display-font)] font-bold text-3xl text-[var(--text)] mb-8">
        Accessibility Statement
      </h1>
      <div className="space-y-6 text-[var(--text-secondary)] font-[var(--body-font)] leading-relaxed">
        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            1. Our Commitment to Accessibility
          </h2>
          <p className="text-sm">
            Chainline Supply LLC is committed to making our website, chainlinesupply.com, accessible to
            all users, including those with disabilities. We strive to ensure that our digital
            experience is usable by everyone, regardless of ability, device, or assistive technology.
            Our goal is to conform to the Web Content Accessibility Guidelines (WCAG) 2.1 Level AA,
            developed by the World Wide Web Consortium (W3C), as well as to comply with the Americans
            with Disabilities Act (ADA) requirements for digital accessibility. We view accessibility
            as an ongoing effort and continuously work to improve the Site.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            2. WCAG 2.1 AA Conformance
          </h2>
          <p className="text-sm">
            We design and develop the Site with WCAG 2.1 AA as our target standard. This includes:
          </p>
          <ul className="text-sm mt-2 space-y-1 list-disc pl-5">
            <li>
              <strong>Perceivable:</strong> Text alternatives for non-text content, captions for
              multimedia, sufficient color contrast (minimum 4.5:1 for body text), and resizable text
              without loss of functionality.
            </li>
            <li>
              <strong>Operable:</strong> Full keyboard navigation, no keyboard traps, visible focus
              indicators, and sufficient time for interactions.
            </li>
            <li>
              <strong>Understandable:</strong> Clear and consistent navigation, readable text, input
              error prevention, and helpful error messages.
            </li>
            <li>
              <strong>Robust:</strong> Compatible with current assistive technologies and user
              agents, using valid semantic HTML.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            3. ADA Compliance
          </h2>
          <p className="text-sm">
            Chainline Supply recognizes the importance of compliance with Title III of the Americans
            with Disabilities Act (ADA), which prohibits discrimination on the basis of disability in
            places of public accommodation. We treat our website as a place of public accommodation
            and are committed to providing an accessible online experience. We regularly review the
            Site against ADA requirements and WCAG guidelines. If you encounter any accessibility
            barrier, please report it using the feedback mechanism described below.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            4. Assistive Technology Support
          </h2>
          <p className="text-sm">
            The Site is designed to be compatible with commonly used assistive technologies,
            including:
          </p>
          <ul className="text-sm mt-2 space-y-1 list-disc pl-5">
            <li>Screen readers (NVDA, JAWS, VoiceOver for macOS and iOS, TalkBack for Android)</li>
            <li>Screen magnification software (ZoomText, built-in browser zoom)</li>
            <li>Voice control and dictation software (Dragon NaturallySpeaking, Voice Control)</li>
            <li>Keyboard-only navigation (Tab, Shift+Tab, Enter, Space, arrow keys)</li>
            <li>Switch access devices and alternative input methods</li>
          </ul>
          <p className="text-sm mt-2">
            We use semantic HTML5 elements, ARIA landmarks, and proper heading hierarchy to ensure
            compatibility. Our product pages include descriptive alt text for images, and form fields
            have associated labels.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            5. Known Limitations
          </h2>
          <p className="text-sm">
            While we strive for full accessibility, we acknowledge the following known limitations:
          </p>
          <ul className="text-sm mt-2 space-y-1 list-disc pl-5">
            <li>
              Some third-party product images provided by manufacturers may lack detailed alt text
              or may have low contrast.
            </li>
            <li>
              Customer-submitted review photos may not include descriptive captions.
            </li>
            <li>
              Some interactive product configurators or comparison tools may have limited keyboard
              support; we are actively working to improve these features.
            </li>
            <li>
              Archived content from earlier versions of the Site may not meet current WCAG 2.1 AA
              standards.
            </li>
            <li>
              Third-party payment forms (e.g., Stripe checkout) are governed by their own
              accessibility statements, though we select partners with strong accessibility
              commitments.
            </li>
          </ul>
          <p className="text-sm mt-2">
            If you encounter an accessibility issue not listed here, please let us know so we can
            address it.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            6. Feedback Mechanism
          </h2>
          <p className="text-sm">
            We welcome feedback on the accessibility of our Site. If you experience difficulty
            accessing any part of chainlinesupply.com, or if you have suggestions for improvement,
            please contact us using any of the following methods:
          </p>
          <ul className="text-sm mt-2 space-y-1">
            <li>Email: {siteConfig.email}</li>
            <li>Phone: {siteConfig.phone}</li>
            <li>
              Mail: {siteConfig.legal.entityName}, {siteConfig.address.line1}, {siteConfig.address.city},{' '}
              {siteConfig.address.state} {siteConfig.address.zip}
            </li>
          </ul>
          <p className="text-sm mt-2">
            When reporting an accessibility issue, please include: the page URL, a description of the
            problem, the assistive technology you are using, and your contact information so we can
            follow up. We aim to respond to accessibility feedback within 2 business days and to
            resolve identified issues within 30 days where feasible.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            7. Ongoing Improvements
          </h2>
          <p className="text-sm">
            Accessibility is an ongoing process, not a one-time achievement. Chainline Supply is
            committed to continuous improvement through the following practices:
          </p>
          <ul className="text-sm mt-2 space-y-1 list-disc pl-5">
            <li>Regular accessibility audits using automated tools and manual testing.</li>
            <li>Periodic testing with users of assistive technologies.</li>
            <li>Accessibility training for our development and design teams.</li>
            <li>Incorporating accessibility checks into our development workflow and code review process.</li>
            <li>Monitoring updates to WCAG standards and applicable laws.</li>
          </ul>
          <p className="text-sm mt-2">
            We are committed to resolving accessibility issues promptly and transparently. This
            Accessibility Statement will be updated as we make improvements and as standards evolve.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            8. Third-Party Content Disclaimer
          </h2>
          <p className="text-sm">
            The Site may contain content from third parties, including product images, video
            embeds, payment forms, and links to external websites. While we select third-party
            partners with accessibility in mind, we cannot guarantee that all third-party content
            fully conforms to WCAG 2.1 AA. We are not responsible for the accessibility of
            third-party websites linked from our Site. If you encounter an accessibility issue with
            third-party content on our Site, please contact us and we will work with the third party
            to improve accessibility or provide the information in an accessible alternative format.
          </p>
        </section>
      </div>

      <div className="mt-12 pt-8 border-t border-[var(--border)] text-sm text-[var(--text-dim)]">
        <p>{siteConfig.legal.entityName}</p>
        <p>500 Madison Ave, Suite 20, New York, NY 10022</p>
        <p>{siteConfig.email} | {siteConfig.phone}</p>
      </div>
    </div></PolicyDocument>
  );
}

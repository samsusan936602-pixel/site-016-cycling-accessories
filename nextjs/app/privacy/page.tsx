import { siteConfig } from '@/config/site';
import { PolicyDocument } from '@/components/layout/PolicyDocument';

export const metadata = {
  title: 'Privacy Policy —Chainline Supply',
  alternates: { canonical: '/privacy' },
  description:
    'Privacy Policy for Chainline Supply LLC. Learn how we collect, use, share, and protect your personal information.',
};

export default function PrivacyPage() {
  return (
    <PolicyDocument><div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="font-[var(--display-font)] font-bold text-3xl text-[var(--text)] mb-8">
        Privacy Policy
      </h1>
      <div className="space-y-6 text-[var(--text-secondary)] font-[var(--body-font)] leading-relaxed">
        <p className="text-sm text-[var(--text-dim)]">
          <strong>Effective Date:</strong> January 1, 2025
        </p>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            1. Introduction
          </h2>
          <p className="text-sm">
            Chainline Supply LLC (&quot;Chainline Supply,&quot; &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) is committed to protecting
            your privacy. This Privacy Policy describes how we collect, use, disclose, and safeguard
            your personal information when you visit chainlinesupply.com, create an account, place an
            order, or otherwise interact with us. This policy complies with applicable federal and
            state privacy laws, including the California Consumer Privacy Act (CCPA) as amended by
            the California Privacy Rights Act (CPRA), the Children&apos;s Online Privacy Protection Act
            (COPPA), and the CAN-SPAM Act.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            2. Information We Collect
          </h2>
          <p className="text-sm">
            We collect the following categories of personal information:
          </p>
          <ul className="text-sm mt-2 space-y-1 list-disc pl-5">
            <li>
              <strong>Contact Information:</strong> Name, email address, phone number, and shipping
              address provided when you create an account or place an order.
            </li>
            <li>
              <strong>Payment Information:</strong> Credit or debit card number, billing address, and
              related transaction details. Payment data is processed by our PCI DSS-compliant payment
              processors (e.g., Stripe) and is not stored on our servers.
            </li>
            <li>
              <strong>Order History:</strong> Products purchased, order dates, order status, and
              return or warranty claim records.
            </li>
            <li>
              <strong>Device and Usage Information:</strong> IP address, browser type and version,
              operating system, pages visited, referral URLs, and interaction data collected through
              necessary cookies.
            </li>
            <li>
              <strong>Communication Records:</strong> Content of emails, chat messages, support
              tickets, or phone calls you send to us.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            3. How We Use Your Information
          </h2>
          <p className="text-sm">We use your personal information for the following purposes:</p>
          <ul className="text-sm mt-2 space-y-1 list-disc pl-5">
            <li>Processing and fulfilling orders, including shipping and returns.</li>
            <li>Communicating with you about your orders, account, and support requests.</li>
            <li>Providing customer service and processing warranty claims.</li>
            <li>Sending marketing emails (only if you have opted in; you may unsubscribe at any time).</li>
            <li>Detecting and preventing fraud, abuse, and unauthorized transactions.</li>
            <li>Maintaining and improving the Site, products, and services.</li>
            <li>Complying with legal obligations and enforcing our Terms of Service.</li>
          </ul>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            4. How We Share Your Information
          </h2>
          <p className="text-sm">
            We do not sell your personal information. We share information with the following
            categories of recipients:
          </p>
          <ul className="text-sm mt-2 space-y-1 list-disc pl-5">
            <li>
              <strong>Service Providers:</strong> Payment processors, shipping carriers (e.g., UPS,
              USPS), email and SMS service providers, and hosting providers, who perform services on
              our behalf under contractual obligations to protect your data.
            </li>
            <li>
              <strong>Legal Authorities:</strong> When required by law, court order, or government
              regulation, or to protect the rights, property, or safety of Chainline Supply, our
              customers, or others.
            </li>
            <li>
              <strong>Business Transfers:</strong> In connection with a merger, acquisition, or sale
              of all or part of our business, your information may be transferred to the acquiring
              entity.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            5. Data Retention
          </h2>
          <p className="text-sm">
            We retain your personal information for as long as your account is active or as necessary
            to provide our services. Order and transaction records are retained for a minimum of
            seven (7) years for tax and accounting purposes. Customer support communications are
            retained for up to three (3) years. You may request deletion of your account and
            associated data at any time, subject to legal retention requirements. After the retention
            period expires, data is securely deleted or anonymized.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            6. Data Security
          </h2>
          <p className="text-sm">
            We implement industry-standard technical, administrative, and physical safeguards to
            protect your personal information. These measures include SSL/TLS encryption for data in
            transit, secure data storage with access controls, regular security assessments, and
            employee training. Payment card information is handled exclusively by PCI DSS-compliant
            processors and is never stored on our infrastructure. While we strive to protect your
            data, no method of transmission or storage is 100% secure, and we cannot guarantee
            absolute security.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            7. Cookie Usage
          </h2>
          <p className="text-sm">
            We use only strictly necessary cookies to operate the Site, such as session
            identifiers, shopping cart contents, and authentication tokens. We do not use analytics,
            advertising, or third-party tracking cookies. For detailed information about the specific
            cookies we use and how to manage them, please review our Cookie Policy at /cookie-policy.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            8. California Consumer Privacy Rights (CCPA/CPRA)
          </h2>
          <p className="text-sm">
            If you are a California resident, you have the following rights under the CCPA as amended
            by the CPRA:
          </p>
          <ul className="text-sm mt-2 space-y-1 list-disc pl-5">
            <li>
              <strong>Right to Know:</strong> You may request disclosure of the categories and
              specific pieces of personal information we have collected about you.
            </li>
            <li>
              <strong>Right to Delete:</strong> You may request deletion of your personal
              information, subject to certain legal exceptions.
            </li>
            <li>
              <strong>Right to Correct:</strong> You may request correction of inaccurate personal
              information.
            </li>
            <li>
              <strong>Right to Opt-Out of Sale or Sharing:</strong> We do not sell your personal
              information. We also do not share it for cross-context behavioral advertising. No
              opt-out is necessary; however, you may exercise this right at any time by contacting
              us.
            </li>
            <li>
              <strong>Right to Limit Use of Sensitive Personal Information:</strong> We do not
              collect sensitive personal information beyond what is necessary for payment processing,
              which is handled by our PCI DSS-compliant processors.
            </li>
            <li>
              <strong>Right to Non-Discrimination:</strong> We will not discriminate against you for
              exercising any of your privacy rights.
            </li>
          </ul>
          <p className="text-sm mt-2">
            To exercise any of these rights, submit a request to {siteConfig.email} or call{' '}
            {siteConfig.phone}. We will verify your identity before processing your request and
            respond within 45 days, as required by California law.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            9. Do Not Sell My Personal Information
          </h2>
          <p className="text-sm">
            Chainline Supply does not sell your personal information to any third party, as defined
            under the CCPA. Because we do not engage in the sale of personal data, a &quot;Do Not Sell My
            Personal Information&quot; link is not required. However, if our practices change, we will
            provide a conspicuous opt-out link on the homepage and update this policy accordingly.
            If you have any questions about our data sharing practices, please contact us at{' '}
            {siteConfig.email}.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            10. Children&apos;s Privacy (COPPA)
          </h2>
          <p className="text-sm">
            Our Site and products are intended for use by adults aged 18 and older. We do not
            knowingly collect personal information from children under the age of 13, in compliance
            with the Children&apos;s Online Privacy Protection Act (COPPA). If you believe a child under
            13 has provided us with personal information, please contact us immediately at{' '}
            {siteConfig.email}, and we will take steps to delete such information. We do not direct
            marketing to children and do not collect age-related data from minors.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            11. CAN-SPAM Compliance
          </h2>
          <p className="text-sm">
            We comply with the CAN-SPAM Act in all marketing email communications. Our marketing
            emails include a clear identification of the sender (Chainline Supply LLC), a valid postal
            address, and a conspicuous unsubscribe link. You may unsubscribe from marketing emails at
            any time by clicking the unsubscribe link in any marketing email or by contacting us at{' '}
            {siteConfig.email}. We process unsubscribe requests within 10 business days.
            Transactional emails (order confirmations, shipping updates) are not marketing emails and
            are not subject to unsubscribe.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            12. Data Breach Notification
          </h2>
          <p className="text-sm">
            In the event of a data breach that compromises your personal information, Chainline Supply
            will notify affected individuals within 72 hours of confirming the breach, as required by
            applicable state laws. Notifications will be delivered via email and will include: a
            description of the breach, the types of information involved, steps we are taking to
            secure the data, and recommended actions you can take to protect yourself. We will also
            notify the appropriate state attorney general&apos;s office if required by law.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            13. PCI DSS Compliance
          </h2>
          <p className="text-sm">
            Chainline Supply does not store, process, or transmit payment card data directly. All
            payment transactions are handled by PCI DSS-compliant third-party payment processors
            (e.g., Stripe). We never see, store, or have access to your full credit card number.
            Our payment processor&apos;s PCI DSS compliance ensures that your payment information is
            protected according to the highest industry security standards.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            14. Third-Party Links and Services
          </h2>
          <p className="text-sm">
            The Site may contain links to third-party websites and services, such as social media
            platforms, shipping carrier tracking pages, and bike manufacturer websites. We are not
            responsible for the privacy practices of these third parties. We encourage you to review
            the privacy policies of any third-party sites you visit. This Privacy Policy applies only
            to information collected through the Chainline Supply Site.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            15. Your Choices
          </h2>
          <p className="text-sm">
            You have the following choices regarding your personal information:
          </p>
          <ul className="text-sm mt-2 space-y-1 list-disc pl-5">
            <li>
              <strong>Account Information:</strong> You may update or correct your account
              information at any time by logging into your account.
            </li>
            <li>
              <strong>Marketing Communications:</strong> You may unsubscribe from marketing emails
              using the link in each email or by contacting us.
            </li>
            <li>
              <strong>Cookies:</strong> You may manage or disable cookies through your browser
              settings. See our Cookie Policy for details.
            </li>
            <li>
              <strong>Data Deletion:</strong> You may request deletion of your personal data by
              contacting us, subject to legal retention requirements.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            16. State-Specific Privacy Rights
          </h2>
          <p className="text-sm">
            Some states provide residents with additional privacy rights beyond those described
            above. For example, residents of Nevada, Virginia, Colorado, Connecticut, and Utah may
            have rights under their respective state privacy laws. If your state provides additional
            rights, you may exercise them by contacting us at {siteConfig.email} or{' '}
            {siteConfig.phone}. We will respond in accordance with the applicable state law&apos;s
            timeline.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            17. Changes to This Privacy Policy
          </h2>
          <p className="text-sm">
            We may update this Privacy Policy from time to time. When we make material changes, we
            will update the &quot;Effective Date&quot; at the top of this page and provide notice on the Site&apos;s
            homepage for at least 30 days. We encourage you to review this page periodically. Your
            continued use of the Site after any changes constitutes acceptance of the updated policy.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            18. How to Contact Us
          </h2>
          <p className="text-sm">
            If you have any questions, concerns, or requests regarding this Privacy Policy or your
            personal information, please contact us:
          </p>
          <ul className="text-sm mt-2 space-y-1">
            <li>Email: {siteConfig.email}</li>
            <li>Phone: {siteConfig.phone}</li>
            <li>
              Mail: {siteConfig.legal.entityName}, {siteConfig.address.line1}, {siteConfig.address.city},{' '}
              {siteConfig.address.state} {siteConfig.address.zip}
            </li>
          </ul>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            19. Acknowledgment
          </h2>
          <p className="text-sm">
            By using the Chainline Supply Site, creating an account, or placing an order, you
            acknowledge that you have read and understood this Privacy Policy and consent to the
            collection, use, and sharing of your personal information as described herein.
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

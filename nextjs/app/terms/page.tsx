import { siteConfig } from '@/config/site';
import { PolicyDocument } from '@/components/layout/PolicyDocument';

export const metadata = {
  title: 'Terms of Service —Chainline Supply',
  alternates: { canonical: '/terms' },
  description:
    'Terms of Service for Chainline Supply LLC. Read the terms governing your use of our cycling accessories store and purchases.',
};

export default function TermsPage() {
  return (
    <PolicyDocument><div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="font-[var(--display-font)] font-bold text-3xl text-[var(--text)] mb-8">
        Terms of Service
      </h1>
      <div className="space-y-6 text-[var(--text-secondary)] font-[var(--body-font)] leading-relaxed">
        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            1. Acceptance of Terms
          </h2>
          <p className="text-sm">
            Welcome to Chainline Supply LLC (&quot;Chainline Supply,&quot; &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;). By accessing or
            using our website at chainlinesupply.com (the &quot;Site&quot;), browsing our products, or placing an
            order, you agree to be bound by these Terms of Service (&quot;Terms&quot;). If you do not agree to
            these Terms, please discontinue use of the Site immediately. These Terms constitute a
            legally binding agreement between you and Chainline Supply LLC.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            2. Changes to Terms
          </h2>
          <p className="text-sm">
            We reserve the right to update or modify these Terms at any time without prior notice.
            Changes become effective immediately upon posting to the Site. Your continued use of the
            Site after any changes constitutes acceptance of the revised Terms. We encourage you to
            review this page periodically. The &quot;Last Updated&quot; date at the bottom reflects the most
            recent revision.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            3. Eligibility and User Accounts
          </h2>
          <p className="text-sm">
            You must be at least 18 years of age and legally capable of entering into binding
            contracts to use this Site and make purchases. If you create an account, you are
            responsible for maintaining the confidentiality of your login credentials and for all
            activities that occur under your account. You agree to provide accurate, current, and
            complete information during registration and to update such information as needed.
            Accounts are non-transferable. We may suspend or terminate accounts that we believe
            violate these Terms or are associated with fraudulent activity.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            4. Intellectual Property
          </h2>
          <p className="text-sm">
            All content on this Site—including but not limited to text, graphics, logos, product
            designs, images, software, the Chainline Supply name and mark, and the overall look and
            feel of the Site—is the property of Chainline Supply LLC or its licensors and is protected
            by United States and international intellectual property laws. You may not reproduce,
            distribute, modify, or create derivative works from any Site content without our express
            written permission. Product designs, including mounting plate geometries, bracket
            configurations, and organizer layouts, are proprietary to Chainline Supply.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            5. Product Descriptions and Accuracy
          </h2>
          <p className="text-sm">
            We strive to display product descriptions, specifications, compatibility information, and
            images as accurately as possible. However, we do not warrant that product descriptions,
            pricing, or other content on the Site is error-free, complete, or current. Cycling
            accessories may fit a range of bikes, stems, bars, and frames; compatibility information
            is provided in each product&apos;s specifications. If uncertain about fitment, contact
            support before purchasing. We reserve the right
            to correct typographical errors and inaccuracies at any time without liability.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            6. Pricing
          </h2>
          <p className="text-sm">
            All prices are displayed in U.S. dollars (USD) and are subject to change without notice.
            Prices do not include applicable sales tax, shipping, or handling charges, which will be
            calculated at checkout. We reserve the right to modify or discontinue products at any
            time. In the event of a pricing error, we may decline or cancel your order and notify you
            promptly. Promotional discounts and coupon codes are subject to specific terms and
            expiration dates and may not be combined unless stated otherwise.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            7. Order Acceptance and Rejection
          </h2>
          <p className="text-sm">
            Submission of an order through the Site constitutes an offer to purchase, not a confirmed
            sale. Chainline Supply reserves the right to accept or decline any order at its sole
            discretion. Reasons for rejection may include, but are not limited to: suspected
            fraudulent activity, product unavailability, pricing errors, out-of-stock conditions, or
            failure to meet minimum order requirements. If your order is declined after payment has
            been processed, we will issue a full refund to your original payment method within 5–10 business days.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            8. Shipping
          </h2>
          <p className="text-sm">
            Orders are processed and shipped in accordance with our Shipping Policy, available at
            /shipping. Processing times, shipping methods, rates, and delivery estimates are
            described in detail there. Free standard shipping is available on orders totaling $75.00
            or more within the contiguous United States. Chainline Supply is not liable for shipping
            delays caused by carriers, weather, or other events beyond our control.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            9. Returns
          </h2>
          <p className="text-sm">
            We accept returns within {siteConfig.returnsWindowDays} days of delivery, subject to the
            conditions set forth in our Returns Policy at /returns and our Refund Policy at /refund.
            Items must be in original, unused condition with all packaging intact. Certain items,
            such as opened cable management kits or custom-cut products, may be non-returnable.
            Review the Returns Policy for full details before initiating a return.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            10. Disclaimers
          </h2>
          <p className="text-sm">
            The Site and all products are provided on an &quot;as is&quot; and &quot;as available&quot; basis. Chainline
            Supply disclaims all warranties, express or implied, including merchantability, fitness
            for a particular purpose, and non-infringement. We do not guarantee that the Site will be
            uninterrupted, error-free, secure, or that defects will be corrected. Cycling
            accessories are aftermarket products and are not affiliated with or endorsed by any bike
            manufacturer unless explicitly stated. You are responsible for ensuring
            proper installation and compatibility with your specific bike.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            11. Warranty Disclaimer
          </h2>
          <p className="text-sm">
            Our products are covered by the limited warranties described in our Warranty Policy at
            /warranty. Except for those express warranties, no other warranties—oral, written, or
            implied—apply. Any implied warranties that cannot be disclaimed under applicable law are
            limited in duration to the shorter of the warranty period or the minimum period required
            by law. For full warranty terms, including coverage periods, claim procedures, and
            exclusions, please refer to the Warranty Policy.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            12. Limitation of Liability
          </h2>
          <p className="text-sm">
            To the fullest extent permitted by law, Chainline Supply LLC, its officers, directors,
            employees, affiliates, and suppliers shall not be liable for any indirect, incidental,
            consequential, special, or punitive damages arising out of or related to your use of the
            Site, products purchased from us, or these Terms. Our total aggregate liability for any
            claim arising from or relating to the Site or any product shall not exceed the amount you
            paid for the product(s) giving rise to the claim. This limitation applies even if we have
            been advised of the possibility of such damages.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            13. Indemnification
          </h2>
          <p className="text-sm">
            You agree to indemnify, defend, and hold harmless Chainline Supply LLC, its officers,
            directors, employees, agents, and suppliers from any claims, damages, liabilities,
            costs, and expenses (including reasonable attorneys&apos; fees) arising out of or related to:
            (a) your use of the Site; (b) your violation of these Terms; (c) your violation of any
            applicable law or third-party rights; or (d) any product you purchase and install. We
            reserve the right to assume the exclusive defense of any matter for which you are
            required to indemnify us, and you will cooperate with us in asserting any available
            defenses.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            14. Third-Party Links
          </h2>
          <p className="text-sm">
            The Site may contain links to third-party websites, including bike manufacturers, social
            media platforms, and payment processors. These links are provided for convenience only.
            Chainline Supply does not control, endorse, or assume responsibility for the content,
            policies, or practices of any third-party site. Your use of third-party websites is at
            your own risk and subject to their respective terms and privacy policies.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            15. User-Generated Content
          </h2>
          <p className="text-sm">
            If the Site allows you to submit reviews, comments, photos, or other content (&quot;User
            Content&quot;), you grant Chainline Supply a non-exclusive, royalty-free, worldwide,
            perpetual, and transferable license to use, reproduce, modify, display, and distribute
            that content in connection with the Site and our marketing. You represent that your User
            Content does not infringe any third-party rights, is not defamatory or unlawful, and is
            accurate. We may remove or edit User Content at our discretion without notice. You are
            solely responsible for the User Content you submit.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            16. Privacy
          </h2>
          <p className="text-sm">
            Your use of the Site is also governed by our Privacy Policy at /privacy and our Cookie
            Policy at /cookie-policy. These policies describe how we collect, use, share, and protect
            your personal information. By using the Site, you consent to the data practices described
            in those policies.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            17. Communication Consent
          </h2>
          <p className="text-sm">
            By creating an account or placing an order, you consent to receive transactional
            communications (such as order confirmations and shipping notifications) via email and
            SMS. You may also receive marketing communications if you opt in. You may unsubscribe
            from marketing emails at any time by clicking the unsubscribe link in the email or by
            contacting us. Transactional messages cannot be opted out of, as they are necessary to
            fulfill your order.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            18. Governing Law
          </h2>
          <p className="text-sm">
            These Terms and any dispute arising out of or relating to them shall be governed by and
            construed in accordance with the laws of the State of New York, without regard to its
            conflict of law provisions. You and Chainline Supply submit to the exclusive jurisdiction
            of the state and federal courts located in New York County, New York, for any action not
            subject to arbitration as described below.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            19. Disputes and Arbitration
          </h2>
          <p className="text-sm">
            Any dispute, claim, or controversy arising out of or relating to these Terms, the Site,
            or any product purchased from Chainline Supply (&quot;Dispute&quot;) shall be resolved by binding
            individual arbitration administered by JAMS under its Streamlined Arbitration Rules and
            Procedures then in effect, except as otherwise provided in this section. The arbitration
            shall be conducted in New York, New York. Judgment on the award may be entered in any
            court having jurisdiction. The Federal Arbitration Act (9 U.S.C. §§ 1–6) governs the
            interpretation and enforcement of this arbitration provision. Before initiating
            arbitration, the party asserting the claim must first provide written notice to the
            other party and attempt to resolve the Dispute informally for at least 30 days.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            20. Class Action Waiver
          </h2>
          <p className="text-sm">
            You and Chainline Supply agree that each party may bring claims against the other only on
            an individual basis and not as a plaintiff or class member in any purported class,
            consolidated, or representative proceeding. All arbitrations shall be conducted on an
            individual basis. The arbitrator may not consolidate more than one person&apos;s claims and
            may not otherwise preside over any form of a representative or class proceeding. If a
            court determines that this class action waiver is unenforceable, then the arbitration
            provision shall be void as to that claim, and the claim may proceed in court.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            21. Force Majeure
          </h2>
          <p className="text-sm">
            Chainline Supply shall not be liable for any delay or failure to perform its obligations
            under these Terms to the extent such delay or failure is caused by events beyond our
            reasonable control, including but not limited to: acts of God, natural disasters,
            pandemics, epidemics, war, terrorism, civil unrest, government actions, labor disputes,
            supply chain disruptions, raw material shortages, transportation failures, power outages,
            or internet or telecommunications failures. In such events, our obligations will be
            suspended for the duration of the force majeure event.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            22. Termination
          </h2>
          <p className="text-sm">
            We may suspend or terminate your access to the Site and your account at any time, with or
            without cause or notice, if we believe you have violated these Terms, applicable law, or
            the rights of others. Upon termination, all licenses granted to you under these Terms
            will immediately cease. Sections that by their nature should survive termination—including
            but not limited to intellectual property, limitation of liability, indemnification,
            governing law, and arbitration—shall remain in effect.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            23. Assignment
          </h2>
          <p className="text-sm">
            You may not assign, transfer, or delegate these Terms or any rights or obligations
            hereunder without our prior written consent. Chainline Supply may assign these Terms, in
            whole or in part, without notice or consent, including in connection with a merger,
            acquisition, reorganization, or sale of all or substantially all of its assets. Any
            attempted assignment in violation of this section is void.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            24. Severability
          </h2>
          <p className="text-sm">
            If any provision of these Terms is found to be unenforceable or invalid by a court or
            arbitrator of competent jurisdiction, that provision shall be modified to the minimum
            extent necessary to make it enforceable, and the remaining provisions shall continue in
            full force and effect. No waiver of any provision shall be deemed a further or continuing
            waiver of such provision or any other provision.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            25. Modifications
          </h2>
          <p className="text-sm">
            We may modify these Terms at any time by posting updated Terms on the Site. The
            &quot;Last Updated&quot; date will reflect the most recent revision. Your continued use of the Site
            after any modification constitutes your acceptance of the revised Terms. If you do not
            agree to the modified Terms, you must stop using the Site. Material changes will be
            highlighted at the top of the page for at least 30 days after posting.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            26. Entire Agreement
          </h2>
          <p className="text-sm">
            These Terms, together with the Privacy Policy, Cookie Policy, Shipping Policy, Returns
            Policy, Refund Policy, Warranty Policy, and any other policies referenced herein,
            constitute the entire agreement between you and Chainline Supply LLC with respect to the
            Site and supersede all prior or contemporaneous understandings, communications, and
            agreements, whether written or oral, regarding such subject matter.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            27. Electronic Communications
          </h2>
          <p className="text-sm">
            You consent to receive communications from Chainline Supply electronically, including via
            email and SMS. You agree that all agreements, notices, disclosures, and other
            communications we provide electronically satisfy any legal requirement that such
            communications be in writing. You are responsible for maintaining a valid email address
            and phone number in your account settings.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            28. Export Compliance
          </h2>
          <p className="text-sm">
            You agree to comply with all applicable U.S. export control laws and regulations. You
            represent and warrant that you are not located in a country subject to U.S. trade
            sanctions or embargoes, and that you are not on any restricted party list maintained by
            the U.S. government. We currently ship only within the United States and do not offer
            international shipping.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            29. Contact Information
          </h2>
          <p className="text-sm">
            If you have any questions, concerns, or requests regarding these Terms, please contact
            us:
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
      </div>

      <div className="mt-12 pt-8 border-t border-[var(--border)] text-sm text-[var(--text-dim)]">
        <p>{siteConfig.legal.entityName}</p>
        <p>500 Madison Ave, Suite 20, New York, NY 10022</p>
        <p>{siteConfig.email} | {siteConfig.phone}</p>
      </div>
    </div></PolicyDocument>
  );
}

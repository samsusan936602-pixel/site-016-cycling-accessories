import { siteConfig } from '@/config/site';
import { PolicyDocument } from '@/components/layout/PolicyDocument';

export const metadata = {
  title: 'Cookie Policy —Chainline Supply',
  alternates: { canonical: '/cookie-policy' },
  description:
    'Cookie Policy for Chainline Supply LLC. Learn about the necessary-only cookies we use and how to manage them.',
};

export default function CookiePolicyPage() {
  return (
    <PolicyDocument><div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="font-[var(--display-font)] font-bold text-3xl text-[var(--text)] mb-8">
        Cookie Policy
      </h1>
      <div className="space-y-6 text-[var(--text-secondary)] font-[var(--body-font)] leading-relaxed">
        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            1. What Are Cookies?
          </h2>
          <p className="text-sm">
            Cookies are small text files that a website stores on your browser or device when you
            visit. They allow the website to remember your actions and preferences over a period of
            time, enabling essential functionality such as maintaining your shopping cart, keeping
            you logged in, and completing checkout securely. Cookies are widely used across the web
            and are a standard part of modern browsing.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            2. Our Cookie Philosophy: Necessary Only
          </h2>
          <p className="text-sm">
            Chainline Supply uses only strictly necessary cookies. We do not use analytics cookies,
            advertising cookies, tracking pixels, or third-party behavioral tracking cookies. We do
            not profile users for targeted advertising. Our cookies exist solely to make the Site
            function properly and securely. Because we only use necessary cookies, we do not display
            a cookie consent banner—all cookies on this Site are required for core functionality and
            cannot be disabled without breaking site features.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            3. Types of Cookies We Use
          </h2>
          <p className="text-sm">The following table describes the specific cookies we set:</p>
          <div className="mt-2 overflow-x-auto">
            <table className="text-sm w-full border-collapse">
              <thead>
                <tr className="border-b border-[var(--border)]">
                  <th className="text-left py-2 pr-4 text-[var(--text)]">Cookie Name</th>
                  <th className="text-left py-2 pr-4 text-[var(--text)]">Purpose</th>
                  <th className="text-left py-2 pr-4 text-[var(--text)]">Duration</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[var(--border)]">
                  <td className="py-2 pr-4">session_id</td>
                  <td className="py-2 pr-4">Maintains your session and keeps you logged in</td>
                  <td className="py-2 pr-4">Session (deleted when browser closes)</td>
                </tr>
                <tr className="border-b border-[var(--border)]">
                  <td className="py-2 pr-4">cart_id</td>
                  <td className="py-2 pr-4">Stores your shopping cart contents</td>
                  <td className="py-2 pr-4">30 days</td>
                </tr>
                <tr className="border-b border-[var(--border)]">
                  <td className="py-2 pr-4">csrf_token</td>
                  <td className="py-2 pr-4">Protects against cross-site request forgery during checkout</td>
                  <td className="py-2 pr-4">Session</td>
                </tr>
                <tr className="border-b border-[var(--border)]">
                  <td className="py-2 pr-4">pref_currency</td>
                  <td className="py-2 pr-4">Remembers your currency preference (USD)</td>
                  <td className="py-2 pr-4">1 year</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            4. Third-Party Cookies
          </h2>
          <p className="text-sm">
            Our payment processor (Stripe) may set strictly necessary cookies during the checkout
            process to ensure payment security and fraud prevention. These cookies are required by
            the payment processor and are governed by their privacy policy. We do not control these
            cookies. No other third-party cookies are set on the Site. We do not integrate with
            social media tracking pixels, advertising networks, or web analytics platforms.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            5. Managing and Deleting Cookies
          </h2>
          <p className="text-sm">
            You can manage or delete cookies at any time through your browser settings. Most modern
            browsers allow you to: view all cookies currently stored on your device; delete
            individual or all cookies; block cookies from specific sites; or block all cookies
            entirely. Please note that blocking necessary cookies will prevent you from adding items
            to your cart, logging in, and completing checkout. Instructions for managing cookies vary
            by browser:
          </p>
          <ul className="text-sm mt-2 space-y-1 list-disc pl-5">
            <li>Chrome: Settings &gt; Privacy and security &gt; Cookies and other site data</li>
            <li>Firefox: Settings &gt; Privacy &amp; Security &gt; Cookies and Site Data</li>
            <li>Safari: Preferences &gt; Privacy &gt; Manage Website Data</li>
            <li>Edge: Settings &gt; Cookies and site permissions &gt; Manage and delete cookies</li>
          </ul>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            6. CCPA and Cookie Tracking
          </h2>
          <p className="text-sm">
            Under the California Consumer Privacy Act (CCPA) as amended by the CPRA, &quot;cookies&quot; are
            considered a form of tracking technology. Because Chainline Supply only uses strictly
            necessary cookies and does not sell or share personal information for cross-context
            behavioral advertising, no &quot;Do Not Sell My Personal Information&quot; opt-out is required.
            However, California residents still have the right to know what information is collected
            and to request deletion. For more information, see our Privacy Policy at /privacy.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            7. Changes to This Cookie Policy
          </h2>
          <p className="text-sm">
            If we change our cookie practices—for example, if we begin using analytics or advertising
            cookies in the future—we will update this policy, display a cookie consent banner, and
            provide granular opt-in controls before setting any non-essential cookies. The &quot;Last
            Updated&quot; date below will reflect the most recent revision. We encourage you to review
            this page periodically.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            8. Contact Information
          </h2>
          <p className="text-sm">
            If you have any questions about this Cookie Policy or our use of cookies, please contact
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

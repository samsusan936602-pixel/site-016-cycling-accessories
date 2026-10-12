import { siteConfig } from '@/config/site';
import { PolicyDocument } from '@/components/layout/PolicyDocument';

export const metadata = {
  title: 'Returns Policy —Chainline Supply',
  alternates: { canonical: '/returns' },
  description:
    'Returns Policy for Chainline Supply LLC. 7-day return window, condition requirements, and return process details.',
};

export default function ReturnsPage() {
  return (
    <PolicyDocument><div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="font-[var(--display-font)] font-bold text-3xl text-[var(--text)] mb-8">
        Returns Policy
      </h1>
      <div className="space-y-6 text-[var(--text-secondary)] font-[var(--body-font)] leading-relaxed">
        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            1. Return Window
          </h2>
          <p className="text-sm">
            Chainline Supply accepts returns within {siteConfig.returnsWindowDays} days of the delivery
            date confirmed by the carrier&apos;s tracking information. The {siteConfig.returnsWindowDays}-day
            window begins on the date the package is marked as delivered, not the date you open or
            inspect it. Returns postmarked after the {siteConfig.returnsWindowDays}-day window will
            not be accepted and will be returned to the sender at the customer&apos;s expense. We
            encourage you to inspect your products immediately upon receipt.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            2. Condition Requirements
          </h2>
          <p className="text-sm">
            To be eligible for a return, items must be in new, unused, and resalable condition. Products
            must be free of installation marks, scratches, dirt, grease, or other signs of use. All
            hardware (screws, bolts, washers, brackets, adapters) must be included. Items that have been
            installed on a bike, modified, painted, or otherwise altered are not eligible for return. We
            reserve the right to assess the condition of returned items and to reject returns that do
            not meet these requirements.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            3. Original Packaging Required
          </h2>
          <p className="text-sm">
            All returned items must include their original product packaging, including boxes,
            blister packs, bags, inserts, and any included manuals or documentation. Items returned
            without original packaging, or in damaged packaging, may be subject to a 20% restocking
            fee or may be rejected entirely. Please pack return items carefully to prevent damage
            during transit—use the original shipping box or a sturdy alternative with adequate
            padding.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            4. Non-Returnable Items
          </h2>
          <p className="text-sm">The following items are non-returnable for hygiene and customization reasons:</p>
          <ul className="text-sm mt-2 space-y-1 list-disc pl-5">
            <li>Opened cable management kits, sleeves, or routing channels that have been cut or installed</li>
            <li>Custom-cut or made-to-order products (e.g., custom-length pedal plates, personalized engraving)</li>
            <li>Clearance or final-sale items (clearly marked on the product page)</li>
            <li>Gift cards</li>
            <li>Items returned outside the {siteConfig.returnsWindowDays}-day return window</li>
          </ul>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            5. Return Label Process
          </h2>
          <p className="text-sm">
            To initiate a return, email {siteConfig.email} with your order number and the reason for
            the return. Upon approval, we will email you a prepaid return shipping label. The cost of
            return shipping ($6.99) will be deducted from your refund. For free returns due to our
            error (wrong item, defective product), the return label will be provided at no charge.
            Affix the label to the original shipping box (or a sturdy alternative), seal it securely,
            and drop it off at the designated carrier location. Keep your return tracking number for
            reference.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            6. Exchange Policy
          </h2>
          <p className="text-sm">
            We offer exchanges for items of equal or lesser value within the {siteConfig.returnsWindowDays}-day
            return window. To request an exchange, follow the same return process and indicate the
            desired replacement item in your email. If the replacement item costs more than the
            original, you will be charged the difference. If it costs less, the difference will be
            refunded to your original payment method. Exchanges are subject to product availability.
            If the desired item is out of stock, a refund will be processed instead.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            7. High-Value Items ($500+)
          </h2>
          <p className="text-sm">
            Returns for orders totaling $500.00 or more require shipping insurance. When we issue your
            prepaid return label, insurance will be included at no additional cost to you. High-value
            returns must be sent with signature confirmation. Please retain the return tracking number
            and signature confirmation receipt until your refund is processed. If a high-value return
            is lost or damaged in transit without insurance, Chainline Supply is not liable for the loss.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            8. Damaged or Defective Items
          </h2>
          <p className="text-sm">
            If you receive a damaged or defective item, contact us within 48 hours of delivery at{' '}
            {siteConfig.email} with photos of the damage and your order number. We will arrange for a
            free replacement or full refund, including return shipping at no cost to you. Do not
            attempt to repair or modify defective items, as this may void your eligibility for a
            return or warranty claim. If the damage is cosmetic and you prefer to keep the item, we
            may offer a partial refund or store credit at our discretion.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            9. Refund Processing Time
          </h2>
          <p className="text-sm">
            We process eligible refunds after receiving and inspecting your returned item.
            Refunds are issued to the original payment method. Depending on your bank
            or credit card issuer, it may take an additional 5–10 business days for the refund to
            appear on your statement. You will receive an email confirmation when your refund has been
            processed. For more details, see our Refund Policy at /refund.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            10. Restocking Fees
          </h2>
          <p className="text-sm">
            A 15% restocking fee may apply to returns that are not due to our error, product defects,
            or damage in transit. Items returned without original packaging may incur a 20% restocking
            fee. Restocking fees are deducted from your refund amount. The restocking fee is waived
            for returns of damaged, defective, or incorrectly shipped items. We will notify you if a
            restocking fee applies before processing your refund.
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

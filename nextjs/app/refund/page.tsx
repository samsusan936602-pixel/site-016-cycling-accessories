import { siteConfig } from '@/config/site';
import { PolicyDocument } from '@/components/layout/PolicyDocument';

export const metadata = {
  title: 'Refund Policy —Chainline Supply',
  alternates: { canonical: '/refund' },
  description:
    'Refund Policy for Chainline Supply LLC. Refund eligibility, processing times, and non-refundable items.',
};

export default function RefundPage() {
  return (
    <PolicyDocument><div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="font-[var(--display-font)] font-bold text-3xl text-[var(--text)] mb-8">
        Refund Policy
      </h1>
      <div className="space-y-6 text-[var(--text-secondary)] font-[var(--body-font)] leading-relaxed">
        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            1. Refund Eligibility
          </h2>
          <p className="text-sm">
            A refund may be issued in the following circumstances: (a) you return an eligible item
            within the {siteConfig.returnsWindowDays}-day return window in accordance with our Returns
            Policy; (b) you receive a damaged or defective product; (c) you receive the wrong item
            due to our error; (d) your order is cancelled before it ships; or (e) we decline your
            order after payment has been processed. Items must meet the condition and packaging
            requirements outlined in our Returns Policy to qualify for a refund. Refunds are not
            guaranteed and are subject to inspection of returned items.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            2. Original Payment Method
          </h2>
          <p className="text-sm">
            All refunds are issued to the original payment method used for the purchase. If you paid
            by credit or debit card, the refund will be credited to the same card. If you paid via
            PayPal or another digital wallet, the refund will be sent to the same account. We cannot
            refund to a different card or account. If your original payment method is no longer
            active, please contact your bank or card issuer—they will typically redirect the refund
            to your replacement account.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            3. Refund Processing Time
          </h2>
          <p className="text-sm">
            We process eligible refunds after receiving and inspecting your returned item.
            After processing, your bank or credit card issuer may take an additional 5–10
            business days to post the refund to your account. PayPal posting times depend on the
            payment provider. If you have not received your refund after 10 business days from our
            processing confirmation email, please contact your bank first, then contact us at{' '}
            {siteConfig.email} if the issue persists.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            4. Partial Refunds
          </h2>
          <p className="text-sm">
            Partial refunds may be issued in the following situations: (a) items are returned with
            missing accessories or original packaging (up to 20% deduction); (b) items show minor
            signs of handling but are otherwise in resalable condition (up to 15% restocking fee);
            (c) cosmetic damage was reported but the customer chooses to keep the item (negotiated
            partial refund); or (d) only part of an order is returned. We will clearly communicate
            any deductions and the final refund amount before processing.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            5. Shipping Cost Refunds
          </h2>
          <p className="text-sm">
            Original shipping charges are non-refundable for voluntary returns (returns due to
            customer preference or change of mind). If the return is due to our error (wrong item
            shipped, defective product, or damage in transit), we will refund the full original
            shipping cost. Return shipping costs are handled as described in our Returns Policy:
            prepaid return labels are provided, with the cost ($6.99) deducted from the refund for
            voluntary returns, or at no charge for returns due to our error.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            6. Non-Refundable Items
          </h2>
          <p className="text-sm">The following items are non-refundable:</p>
          <ul className="text-sm mt-2 space-y-1 list-disc pl-5">
            <li>Gift cards and store credit vouchers</li>
            <li>Clearance or final-sale items (clearly marked at time of purchase)</li>
            <li>Custom-cut or made-to-order products</li>
            <li>Opened cable management kits that have been cut or installed</li>
            <li>Items returned outside the {siteConfig.returnsWindowDays}-day return window</li>
            <li>Items that have been installed, modified, painted, or altered</li>
          </ul>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            7. Exchange Price Differences
          </h2>
          <p className="text-sm">
            If you exchange an item for a product of higher value, you will be charged the price
            difference at the time the exchange is processed. If you exchange for a lower-value item,
            the difference will be refunded to your original payment method within 5–10 business
            days. If the desired exchange item is out of stock, a full refund will be processed
            instead. Price adjustments due to sales or promotions that occur after your original
            purchase are not applied to exchanges.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            8. Promotional and Bundled Items
          </h2>
          <p className="text-sm">
            If you received a free or discounted promotional item with your purchase and you return
            the qualifying item, the promotional item must also be returned in unused condition. If
            the promotional item is not returned, its retail value will be deducted from your refund.
            For bundled products (e.g., a pump and repair tool sold together at a
            discount), partial returns will be refunded at the prorated individual item price, not
            the bundled discount price. This ensures fair pricing for all customers.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            9. Cancellation Before Shipping
          </h2>
          <p className="text-sm">
            You may cancel your order before it has shipped at no charge. To request a cancellation,
            email {siteConfig.email} as soon as possible with your order number. If the order has not
            yet been processed for shipping, we will cancel it and issue a full refund within 5–10 business days. If the order has already been handed off to the carrier, it cannot be
            cancelled and must be returned according to our Returns Policy. We process orders
            quickly, so we recommend contacting us immediately if you need to cancel.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            10. Store Credit Option
          </h2>
          <p className="text-sm">
            In lieu of a refund to your original payment method, you may request store credit for
            any eligible return. Store credit refunds are processed after the return is approved
            and carry no restocking fee. Store credit can be used for any future
            purchase on the Site and does not expire. To request store credit, indicate your
            preference when initiating the return. Once store credit is issued, it cannot be
            converted to a card refund.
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

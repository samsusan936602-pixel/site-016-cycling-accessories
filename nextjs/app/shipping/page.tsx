import { siteConfig } from '@/config/site';
import { PolicyDocument } from '@/components/layout/PolicyDocument';

export const metadata = {
  title: 'Shipping Policy —Chainline Supply',
  alternates: { canonical: '/shipping' },
  description:
    'Shipping Policy for Chainline Supply LLC. Processing times, shipping methods, rates, and delivery information.',
};

export default function ShippingPage() {
  return (
    <PolicyDocument><div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="font-[var(--display-font)] font-bold text-3xl text-[var(--text)] mb-8">
        Shipping Policy
      </h1>
      <div className="space-y-6 text-[var(--text-secondary)] font-[var(--body-font)] leading-relaxed">
        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            1. Order Processing Time
          </h2>
          <p className="text-sm">
            Orders are processed after payment confirmation. Business days
            are Monday through Friday, excluding federal holidays. Orders placed on weekends or
            holidays will be processed on the next business day. During peak seasons (such as Black
            Friday, Cyber Monday, and new product launches), processing may take up to 3 business
            days. You will receive a confirmation email with tracking information once your order
            ships.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            2. Shipping Methods and Rates
          </h2>
          <p className="text-sm">We offer the following shipping methods within the United States:</p>
          <ul className="text-sm mt-2 space-y-1 list-disc pl-5">
            <li>
              <strong>Standard Shipping:</strong> 3–5 business days, ${siteConfig.shipping.standardRate} flat
              rate. Free on orders of ${siteConfig.shipping.freeThreshold}.00 or more.
            </li>
            <li>
              <strong>Express Shipping:</strong> 1–2 business days, ${siteConfig.shipping.expressRate} flat
              rate. Available for in-stock items only.
            </li>
          </ul>
          <p className="text-sm mt-2">
            Shipping rates are calculated at checkout based on the selected method. Rates are flat
            and do not vary by weight or destination within the contiguous United States. Oversized
            items (such as large floor pumps or bundle packs) may incur an additional handling fee, which
            will be displayed at checkout.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            3. Free Shipping Threshold
          </h2>
          <p className="text-sm">
            Free standard shipping is automatically applied to all orders totaling ${siteConfig.shipping.freeThreshold}.00
            or more (before tax) shipped within the contiguous United States. The free shipping
            benefit applies only to standard shipping; if you select express shipping, the express
            rate of ${siteConfig.shipping.expressRate} will apply regardless of order total. Free shipping does
            not apply to orders shipped to Alaska, Hawaii, or APO/FPO addresses.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            4. Shipping Destinations
          </h2>
          <p className="text-sm">
            Chainline Supply currently ships only to addresses within the United States, including the
            48 contiguous states, Alaska, Hawaii, and APO/FPO/DPO military addresses. We do not
            offer international shipping at this time. We are working to expand our shipping
            capabilities and will update this policy when international destinations become
            available.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            5. Alaska and Hawaii Shipping
          </h2>
          <p className="text-sm">
            We ship to Alaska and Hawaii via standard shipping only. Contact us for a delivery
            estimate for your destination. Express shipping is not available for Alaska and Hawaii. Free shipping
            does not apply to Alaska or Hawaii orders; standard shipping rates apply. Additional
            surcharges may apply for oversized or heavy items shipped to these destinations. Any
            surcharges will be calculated and displayed at checkout.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            6. APO/FPO/DPO Military Shipping
          </h2>
          <p className="text-sm">
            We proudly support our military customers and ship to APO, FPO, and DPO addresses via
            USPS Priority Mail. Delivery time depends on the overseas destination; contact us for
            an estimate. Free shipping does not apply to APO/FPO/DPO addresses; standard
            shipping rates apply. Please ensure the correct military address format is used at
            checkout, including the unit and APO/FPO/DPO designation. Restricted items (such as
            lithium batteries, if applicable) may not be eligible for APO/FPO shipping.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            7. PO Box Shipping
          </h2>
          <p className="text-sm">
            We ship to PO Box addresses via USPS only. Oversized items that exceed USPS size
            limitations cannot be shipped to PO Boxes and require a physical street address. If your
            order contains an oversized item and you have provided a PO Box address, we will contact
            you to obtain a physical address. To avoid delays, please provide a physical shipping
            address when ordering large items such as floor pumps or bundle packs.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            8. Order Tracking
          </h2>
          <p className="text-sm">
            Once your order ships, you will receive a shipping confirmation email containing a
            tracking number and a link to track your package. You can also track your order by
            logging into your account and viewing your order history. Tracking information may take
            up to 24 hours to update after you receive the shipping confirmation email. If you have
            not received tracking information within 3 business days of placing your order, please
            contact us at {siteConfig.email}.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            9. Shipping Delays
          </h2>
          <p className="text-sm">
            Estimated delivery times are not guaranteed. Chainline Supply is not responsible for
            shipping delays caused by carriers, weather events, natural disasters, holidays, customs
            inspections, incorrect addresses, or other events beyond our control. If your package is
            significantly delayed (more than 5 business days beyond the estimated delivery date),
            please contact us and we will work with the carrier to locate your shipment. We are not
            liable for packages delayed after they have been handed off to the carrier.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            10. Damaged or Lost in Transit
          </h2>
          <p className="text-sm">
            If your package arrives damaged, please contact us within 48 hours of delivery at{' '}
            {siteConfig.email} with photos of the damaged packaging and product. We will file a
            claim with the carrier and arrange for a replacement or refund. If your package is marked
            as delivered but you cannot locate it, please check with neighbors and household members
            first, then contact the carrier directly. If the package remains missing, contact us
            within 5 business days and we will initiate a carrier investigation. For high-value
            orders ($500+), additional insurance is included at no extra cost.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            11. Incorrect Address
          </h2>
          <p className="text-sm">
            You are responsible for providing an accurate and complete shipping address at checkout.
            If an incorrect address is provided and the package is returned to us, you will be
            responsible for additional shipping charges to resend the order. If the package is
            delivered to an incorrect address due to your error, we are not responsible for
            retrieving it. If we make an error in the shipping address, we will resend the order at
            no additional cost. Please double-check your shipping address before placing your order.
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

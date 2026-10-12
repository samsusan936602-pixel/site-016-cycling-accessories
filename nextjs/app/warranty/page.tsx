import { siteConfig } from '@/config/site';
import { PolicyDocument } from '@/components/layout/PolicyDocument';

export const metadata = {
  title: 'Warranty Policy —Chainline Supply',
  alternates: { canonical: '/warranty' },
  description:
    'Warranty Policy for Chainline Supply LLC. 1-year warranty on cycling accessories, 30-day warranty on soft goods.',
};

export default function WarrantyPage() {
  return (
    <PolicyDocument><div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="font-[var(--display-font)] font-bold text-3xl text-[var(--text)] mb-8">
        Warranty Policy
      </h1>
      <div className="space-y-6 text-[var(--text-secondary)] font-[var(--body-font)] leading-relaxed">
        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            1. Warranty Coverage Period
          </h2>
          <p className="text-sm">
            Chainline Supply LLC provides the following limited warranty periods, measured from the
            date of purchase:
          </p>
          <ul className="text-sm mt-2 space-y-1 list-disc pl-5">
            <li>
              <strong>Cycling Accessories (1 Year):</strong> Mounts, locks, bags, pumps, tools,
              care products, and components are covered by a one (1) year limited warranty against
              defects in materials and workmanship.
            </li>
            <li>
              <strong>Soft Goods (30 Days):</strong> Cycling gloves, apparel, and fabric-based
              products are covered by a thirty (30) day limited warranty against defects in materials
              and workmanship. Normal wear and tear is not covered.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            2. What Is Covered
          </h2>
          <p className="text-sm">
            This warranty covers manufacturing defects including but not limited to: structural
            failures in metal components (cracks, fractures, or breaks under normal use); defective
            welds or fastener holes; misaligned or improperly machined mounting surfaces; corrosion
            or coating defects (powder coat chipping, anodizing flaws) present at time of delivery;
            defective hardware (snapped bolts, stripped threads); and functional failures of moving
            parts in adjustable accessories. The warranty ensures that products will perform as
            described on the product page under normal and intended use.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            3. What Is Not Covered
          </h2>
          <p className="text-sm">This warranty does not cover:</p>
          <ul className="text-sm mt-2 space-y-1 list-disc pl-5">
            <li>Damage caused by improper installation, over-torquing, or use of incorrect tools</li>
            <li>Damage from misuse, abuse, neglect, or unauthorized modifications</li>
            <li>Normal wear and tear, including surface scratches, fading, or patina</li>
            <li>Damage from accidents, drops, impacts, or natural disasters</li>
            <li>Compatibility issues with third-party bikes, frames, or stems not listed as compatible</li>
            <li>Products purchased from unauthorized resellers or second-hand markets</li>
            <li>Cosmetic damage that does not affect product function</li>
            <li>Labor costs for removal, installation, or bike disassembly</li>
            <li>Consequential or incidental damages</li>
          </ul>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            4. Non-Transferable
          </h2>
          <p className="text-sm">
            This warranty is non-transferable and extends only to the original purchaser who bought
            the product directly from Chainline Supply or an authorized retailer. Proof of purchase
            from Chainline Supply is required. If you sell, gift, or otherwise transfer the product to
            another person, the warranty does not carry over. Second-hand purchases are not covered
            under any circumstances, even if within the original warranty period.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            5. Proof of Purchase
          </h2>
          <p className="text-sm">
            To file a warranty claim, you must provide proof of purchase. Acceptable proof includes:
            the order confirmation email, a printed or digital receipt from chainlinesupply.com, or an
            order number that we can verify in our system. The purchase date on the proof of purchase
            determines the start of the warranty period. Without valid proof of purchase, we cannot
            process a warranty claim. Please retain your order confirmation for the duration of the
            warranty period.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            6. How to File a Warranty Claim
          </h2>
          <p className="text-sm">
            To file a warranty claim, contact us at {siteConfig.email} with the following
            information:
          </p>
          <ul className="text-sm mt-2 space-y-1 list-disc pl-5">
            <li>Your full name and contact information</li>
            <li>Order number and date of purchase</li>
            <li>Product name and SKU (found on the product page or packaging)</li>
            <li>Description of the defect, including when it was discovered</li>
            <li>Clear photos or a short video showing the defect</li>
          </ul>
          <p className="text-sm mt-2">
            We will review your claim and respond with next steps. Contact us for a status update. Do not
            send products back without prior authorization—we will provide a return authorization and
            prepaid shipping label if the claim is approved.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            7. Shipping for Warranty Claims
          </h2>
          <p className="text-sm">
            If your warranty claim is approved, Chainline Supply will provide a prepaid return shipping
            label at no cost to you. You are responsible for securely packaging the product for
            return shipment. If the product is damaged in transit due to inadequate packaging, the
            claim may be voided. Return shipping for approved warranty claims is fully covered by
            Chainline Supply. Replacement products will be shipped back to you at no charge via
            standard shipping.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            8. Remedies
          </h2>
          <p className="text-sm">
            For approved warranty claims, Chainline Supply will, at its sole discretion, provide one of
            the following remedies:
          </p>
          <ul className="text-sm mt-2 space-y-1 list-disc pl-5">
            <li>
              <strong>Repair:</strong> We will repair the defective product or component if repair is
              feasible.
            </li>
            <li>
              <strong>Replace:</strong> We will send a replacement product of equal or similar
              specification. If the exact product is discontinued, we will offer a comparable
              substitute.
            </li>
            <li>
              <strong>Refund:</strong> If repair and replacement are not possible, we will issue a
              full or partial refund based on the product&apos;s original purchase price.
            </li>
          </ul>
          <p className="text-sm mt-2">
            The choice of remedy is at Chainline Supply&apos; discretion and depends on product
            availability, the nature of the defect, and other relevant factors.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            9. Limitations and Exclusions
          </h2>
          <p className="text-sm">
            This warranty is the sole and exclusive warranty provided by Chainline Supply for its
            products. No agent, employee, or representative of Chainline Supply has the authority to
            modify, extend, or expand this warranty. All implied warranties, including
            merchantability and fitness for a particular purpose, are limited in duration to the
            warranty period stated above. Chainline Supply shall not be liable for any indirect,
            incidental, special, or consequential damages arising from the use of any product. Some
            states do not allow limitations on implied warranties or exclusion of consequential
            damages, so the above limitations may not apply to you.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            10. State-Specific Rights
          </h2>
          <p className="text-sm">
            This warranty gives you specific legal rights, and you may also have other rights that
            vary from state to state. Some states do not allow limitations on how long an implied
            warranty lasts or the exclusion or limitation of incidental or consequential damages, so
            the above limitations or exclusions may not apply to you. This warranty is in addition to
            any rights you may have under applicable state consumer protection laws. For questions
            about your specific state&apos;s warranty laws, consult your state attorney general&apos;s office
            or a qualified attorney.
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

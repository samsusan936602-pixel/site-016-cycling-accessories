import { siteConfig } from '@/config/site';
import { PolicyDocument } from '@/components/layout/PolicyDocument';

export const metadata = {
  title: 'Proposition 65 Warning —Chainline Supply',
  alternates: { canonical: '/prop65' },
  description:
    'California Proposition 65 warning for Chainline Supply products. Information about chemical exposures and consumer rights.',
};

export default function Prop65Page() {
  return (
    <PolicyDocument><div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="font-[var(--display-font)] font-bold text-3xl text-[var(--text)] mb-8">
        Proposition 65 Warning
      </h1>
      <div className="space-y-6 text-[var(--text-secondary)] font-[var(--body-font)] leading-relaxed">
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-lg p-4">
          <p className="text-sm font-semibold text-[var(--text)]">
            ⚠ WARNING: Cancer and Reproductive Harm —www.P65Warnings.ca.gov
          </p>
        </div>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            1. What Is Proposition 65?
          </h2>
          <p className="text-sm">
            Proposition 65 (officially the Safe Drinking Water and Toxic Enforcement Act of 1986) is
            a California law that requires businesses to provide warnings to California residents
            about significant exposures to chemicals that cause cancer, birth defects, or other
            reproductive harm. The law is administered by the California Office of Environmental
            Health Hazard Assessment (OEHHA), a division of the California Environmental Protection
            Agency. Proposition 65 warnings are required even if the exposure level is far below
            federal safety standards. More information is available at the OEHHA website:{' '}
            <a
              href="https://www.p65warnings.ca.gov"
               className="text-accent-dim underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              www.P65Warnings.ca.gov
            </a>
            .
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            2. Why Chainline Supply Provides This Warning
          </h2>
          <p className="text-sm">
            Chainline Supply provides this Proposition 65 warning to comply with California law. Some
            of our products are made from materials or use manufacturing processes that may involve
            chemicals listed under Proposition 65. While we believe our products are safe for their
            intended use, California law requires us to inform customers about potential exposures to
            listed chemicals, even when those exposures are well below levels that the U.S. Food and
            Drug Administration, Consumer Product Safety Commission, or other federal agencies
            consider safe.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            3. Lead and Cadmium Warning
          </h2>
          <p className="text-sm">
            Some metal components in our cycling accessories—including steel brackets, aluminum
            stems and seatposts, zinc-plated hardware, and powder-coated surfaces—may contain trace
            amounts of lead or cadmium. These elements can be present in metal alloys, plating, or
            coating processes at levels detectable under Proposition 65 standards. The potential
            exposure from handling these products is minimal, but California requires disclosure.
            Wash your hands after handling metal components, especially before eating or drinking.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            4. Phthalates Warning
          </h2>
          <p className="text-sm">
            Some soft goods and rubberized components—such as handlebar grips, saddle covers,
            phone mounts, vinyl valve caps, frame protection film, and cable sheaths—may contain
            phthalates,
            a group of chemicals used to make plastics and rubber more flexible. Phthalates are
            listed under Proposition 65 as chemicals known to the State of California to cause
            reproductive harm. Exposure from occasional contact with these products is very low, but
            we provide this warning as required by California law.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            5. Product Categories Affected
          </h2>
          <p className="text-sm">
            The following product categories may carry Proposition 65 warnings due to material
            composition:
          </p>
          <ul className="text-sm mt-2 space-y-1 list-disc pl-5">
            <li>Metal components such as handlebars, seatposts, stems, and brackets (lead, chromium)</li>
            <li>Zinc-plated or galvanized hardware and fasteners (lead, chromium)</li>
            <li>Powder-coated and anodized surfaces (lead)</li>
            <li>Rubber components such as handlebar grips, saddle covers, and phone mounts (phthalates)</li>
            <li>Vinyl components such as valve caps and cable sheaths (phthalates)</li>
            <li>Fabric components such as frame protection film, saddle bags, and bar tape (phthalates)</li>
          </ul>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            6. No Known Exposure for Most Products
          </h2>
          <p className="text-sm">
            For the majority of our products—particularly those made from anodized aluminum, stainless
            steel hardware, and untreated fabric—the potential exposure to Proposition 65-listed
            chemicals is negligible or non-existent. However, because the Proposition 65 threshold is
            set very conservatively (often 1,000 times lower than federal safety standards), we
            provide the warning out of an abundance of caution and to ensure full compliance with
            California law. The presence of a warning does not necessarily mean the product will cause
            harm.
          </p>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            7. Consumer Guidance
          </h2>
          <p className="text-sm">
            To minimize any potential exposure to listed chemicals:
          </p>
          <ul className="text-sm mt-2 space-y-1 list-disc pl-5">
            <li>Wash your hands with soap and water after handling metal components or hardware.</li>
            <li>Do not eat, drink, or smoke while installing or adjusting cycling accessories.</li>
            <li>Keep products away from children and pets.</li>
            <li>Use products only as intended—do not grind, cut, or heat metal components, which could release particles or fumes.</li>
            <li>For rubberized products, avoid prolonged skin contact and wash hands after use.</li>
          </ul>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            8. Additional Resources
          </h2>
          <p className="text-sm">
            For more information about Proposition 65, listed chemicals, and your bikehts as a
            California consumer, visit:
          </p>
          <ul className="text-sm mt-2 space-y-1 list-disc pl-5">
            <li>
              OEHHA Proposition 65 Portal:{' '}
              <a
                href="https://www.p65warnings.ca.gov"
                className="text-accent-dim underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                www.P65Warnings.ca.gov
              </a>
            </li>
            <li>
              OEHHA Chemical List:{' '}
              <a
                href="https://oehha.ca.gov/proposition-65/proposition-65-list"
                className="text-accent-dim underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                oehha.ca.gov/proposition-65/proposition-65-list
              </a>
            </li>
            <li>California Environmental Protection Agency: cal EPA headquarters, Sacramento, CA</li>
          </ul>
        </section>

        <section>
          <h2 className="font-[var(--display-font)] text-lg text-[var(--text)] mb-2">
            9. Contact Information
          </h2>
          <p className="text-sm">
            If you have any questions about this Proposition 65 warning or the materials used in our
            products, please contact us:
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

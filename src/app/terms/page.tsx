import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `The terms that govern use of ${SITE.name}'s website and products.`,
  alternates: { canonical: "/terms" },
};

const SECTIONS = [
  {
    title: "1. Acceptance of terms",
    body: `By accessing this website or using any GenieApps product (Facilit8, AssetPro, Genie) or service (consulting, solar), you agree to these terms. If you're using our services on behalf of an organisation, you confirm you have authority to bind that organisation.`,
  },
  {
    title: "2. Services described",
    body: "GenieApps provides enterprise software products, technology consulting services, and solar power design, installation and maintenance services, each governed additionally by the specific order form, statement of work, or subscription agreement executed for that engagement.",
  },
  {
    title: "3. Accounts & product use",
    body: "Product customers are responsible for maintaining the confidentiality of account credentials and for all activity under their account, and agree to use our products only for lawful business purposes consistent with the applicable subscription agreement.",
  },
  {
    title: "4. Fees & payment",
    body: "Fees for products, consulting engagements and solar projects are set out in the applicable order form, proposal or statement of work. Unless otherwise agreed in writing, invoices are due within 30 days of issue.",
  },
  {
    title: "5. Intellectual property",
    body: "GenieApps retains all rights to its products, underlying software, and consulting methodologies. Customer data entered into our products remains the customer's property. Deliverables explicitly commissioned under a signed statement of work are governed by the IP terms in that document.",
  },
  {
    title: "6. Solar installations",
    body: "Solar design, installation and EPC services are subject to a separate installation agreement covering site access, permitting responsibilities, warranty terms and maintenance scope, which takes precedence over these general terms for matters it addresses.",
  },
  {
    title: "7. Warranties & disclaimers",
    body: "We warrant that services will be performed with reasonable skill and care. Except as expressly stated here or in an applicable order form, our products and services are provided \"as is\" to the extent permitted by law.",
  },
  {
    title: "8. Limitation of liability",
    body: "To the extent permitted by applicable law, GenieApps' aggregate liability arising from these terms or any order form is limited to the fees paid for the relevant service in the twelve months preceding the claim, except for liability that cannot be limited by law.",
  },
  {
    title: "9. Termination",
    body: "Either party may terminate a subscription or engagement per the notice period specified in the applicable order form or statement of work. Sections intended to survive termination (including IP, confidentiality and limitation of liability) remain in effect.",
  },
  {
    title: "10. Governing law",
    body: "These terms are governed by the laws of the Federal Republic of Nigeria, without regard to conflict-of-law principles, unless a signed order form specifies otherwise for a particular engagement.",
  },
  {
    title: "11. Changes to these terms",
    body: "We may update these terms from time to time; material changes will be reflected by an updated \"last revised\" date. Continued use of our website or products after changes take effect constitutes acceptance.",
  },
  {
    title: "12. Contact",
    body: `Questions about these terms can be sent to ${SITE.email}.`,
  },
];

export default function TermsPage() {
  return (
    <section className="bg-paper pt-[calc(var(--header-height)+56px)] pb-28">
      <Container className="max-w-3xl">
        <div className="text-[13px] font-bold uppercase tracking-[0.16em] text-teal-600">Legal</div>
        <h1 className="mt-4 font-display text-[clamp(1.9rem,4vw,2.7rem)] font-bold text-slate-heading">
          Terms of Service
        </h1>
        <p className="mt-3 text-[14px] text-slate">Last revised: 1 August 2026</p>

        <div className="mt-12 space-y-10">
          {SECTIONS.map((section) => (
            <div key={section.title}>
              <h2 className="font-display text-[17px] font-bold text-slate-heading">{section.title}</h2>
              <p className="mt-2.5 text-[15px] leading-relaxed text-slate">{section.body}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

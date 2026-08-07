import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${SITE.name} collects, uses and protects your data.`,
  alternates: { canonical: "/privacy" },
};

const SECTIONS = [
  {
    title: "1. Who we are",
    body: `${SITE.legalName} ("GenieApps", "we", "us") provides enterprise software (Facilit8, AssetPro, Genie), technology consulting, and solar power design and installation. This policy explains what personal data we collect through our website and services, why, and what rights you have over it.`,
  },
  {
    title: "2. Data we collect",
    body: "Contact and enquiry data you submit through our forms (name, email, phone, company, message); usage data about how you interact with our website and products (pages visited, feature usage, device and browser information); and, for product customers, operational data your organisation enters into Facilit8, AssetPro or Genie (which remains your data — see section 6).",
  },
  {
    title: "3. How we use it",
    body: "To respond to enquiries and provide requested quotes or demos; to operate, maintain and improve our products; to send service-related communications and, where you've opted in, occasional product or company updates; and to meet legal and regulatory obligations.",
  },
  {
    title: "4. Legal basis for processing",
    body: "Where the Nigeria Data Protection Act / NDPR or another applicable data protection law requires a legal basis, we rely on: your consent (e.g. newsletter sign-up), performance of a contract (e.g. delivering a product or consulting engagement you've purchased), and our legitimate interests (e.g. improving our services, preventing fraud) balanced against your rights.",
  },
  {
    title: "5. Sharing your data",
    body: "We do not sell personal data. We share data with sub-processors strictly necessary to run our services (e.g. hosting, email delivery, payment processing), each bound by a data processing agreement, and with authorities where required by law.",
  },
  {
    title: "6. Your organisation's data in our products",
    body: "For Facilit8, AssetPro and Genie customers, your organisation's operational data (work orders, asset records, workflow content) is controlled by your organisation, not GenieApps. We process it as a data processor under your organisation's instructions and applicable data processing agreement.",
  },
  {
    title: "7. Data retention",
    body: "We retain contact and enquiry data for as long as needed to respond and for a reasonable period afterward for record-keeping, and product data for the duration of the customer relationship plus any period required by contract or law, after which it is deleted or anonymised.",
  },
  {
    title: "8. Your rights",
    body: "Subject to applicable law, you may request access to, correction of, deletion of, or a copy of your personal data, and may withdraw consent for optional communications at any time. Contact us using the details below to exercise these rights.",
  },
  {
    title: "9. Security",
    body: "We use industry-standard technical and organisational measures — encryption in transit, access controls, and regular review of our security practices — to protect personal data against unauthorised access, loss or misuse.",
  },
  {
    title: "10. Changes to this policy",
    body: "We may update this policy from time to time. Material changes will be reflected by an updated \"last revised\" date and, where appropriate, communicated directly.",
  },
  {
    title: "11. Contact",
    body: `Questions about this policy or your data can be sent to ${SITE.email}.`,
  },
];

export default function PrivacyPage() {
  return (
    <section className="bg-paper pt-[calc(var(--header-height)+56px)] pb-28">
      <Container className="max-w-3xl">
        <div className="text-[13px] font-bold uppercase tracking-[0.16em] text-teal-600">Legal</div>
        <h1 className="mt-4 font-display text-[clamp(1.9rem,4vw,2.7rem)] font-bold text-slate-heading">
          Privacy Policy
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

import type { Metadata } from "next";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import SiteHeroShell from "@/components/site-hero-shell";
import SiteSection from "@/components/site-section";

export const metadata: Metadata = {
  title: "Contact | CoGenesis",
  description:
    "Get in touch with CoGenesis for collaboration and conversation around AI and life-science co-evolution.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#0A0A0B] text-[#F5F7FA]">
      <SiteHeader currentPath="/contact" />

      <main>
        <SiteHeroShell>
            <p className="mb-6 text-sm uppercase tracking-[0.28em] text-white/45">
              Contact
            </p>

            <h1 className="max-w-4xl text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
              Start a thoughtful conversation with CoGenesis.
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-white/68 sm:text-xl">
              If you are exploring AI, cognitive augmentation, integration interfaces, or human capability expansion, we would love to connect.
            </p>
        </SiteHeroShell>

        <SiteSection>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8">
              <p className="text-sm uppercase tracking-[0.22em] text-white/40">
                General Inquiries
              </p>
              <p className="mt-4 text-lg text-white/75">
                Reach out for partnership interest, product feedback, or general questions.
              </p>
              <a
                href="mailto:hello@cogenesis.ai"
                className="mt-8 inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-medium text-[#0A0A0B] transition hover:bg-white/90"
              >
                hello@cogenesis.ai
              </a>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8">
              <p className="text-sm uppercase tracking-[0.22em] text-white/40">
                Collaboration
              </p>
              <p className="mt-4 text-lg text-white/75">
                We are focused on AI and life-science co-evolution, cognitive expansion, and future intelligence systems, and we welcome deep collaboration in these areas.
              </p>
              <p className="mt-8 text-sm text-white/55">
                Please include a short introduction and relevant collaboration context.
              </p>
            </div>
          </div>
        </SiteSection>
      </main>

      <SiteFooter />
    </div>
  );
}

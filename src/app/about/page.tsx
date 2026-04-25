import type { Metadata } from "next";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import SiteHeroShell from "@/components/site-hero-shell";
import SiteSection from "@/components/site-section";

export const metadata: Metadata = {
  title: "About | CoGenesis",
  description:
    "Learn about CoGenesis, our methodology, research focus, and long-term vision.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#0A0A0B] text-[#F5F7FA]">
      <SiteHeader currentPath="/about" />
  
        <main>
          <SiteHeroShell>
              <p className="mb-6 text-sm uppercase tracking-[0.28em] text-white/45">
                About CoGenesis
              </p>
  
              <h1 className="max-w-4xl text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
                At the intersection of AI and life sciences,
                we explore pathways for human capability expansion.
              </h1>
  
              <p className="mt-8 max-w-2xl text-lg leading-8 text-white/68 sm:text-xl">
                CoGenesis focuses on the co-evolution of human cognition and artificial intelligence, advancing ideas into practice through verifiable methods.
              </p>
          </SiteHeroShell>
  
          <SiteSection>
            <div className="grid gap-10 md:grid-cols-[0.85fr_1.15fr]">
              <div>
                <p className="mb-4 text-sm uppercase tracking-[0.22em] text-white/40">
                  Our Perspective
                </p>
                <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                  AI is more than an efficiency tool.
                </h2>
              </div>
  
              <div className="space-y-6 text-lg leading-8 text-white/68">
                <p>
                  Across history, technology has expanded labor, communication, and knowledge systems. Artificial intelligence now reaches a deeper frontier: cognition itself.
                </p>
                <p>
                  CoGenesis believes the long-term significance of AI goes beyond automation. What matters most is how it can reshape human cognition, creativity, and agency.
                </p>
              </div>
            </div>
          </SiteSection>
  
          <SiteSection>
            <div className="mb-12">
              <p className="mb-4 text-sm uppercase tracking-[0.22em] text-white/40">
                Research Directions
              </p>
              <h2 className="max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl">
                Three long-term pathways.
              </h2>
            </div>
  
            <div className="grid gap-6 md:grid-cols-3">
              <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-7">
                <p className="text-sm text-white/35">01</p>
                <h3 className="mt-5 text-xl font-medium">Human-AI Co-Evolution</h3>
                <p className="mt-3 leading-7 text-white/65">
                  Exploring deeper collaboration models between human agency and artificial intelligence.
                </p>
              </div>
  
              <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-7">
                <p className="text-sm text-white/35">02</p>
                <h3 className="mt-5 text-xl font-medium">Cognitive Expansion</h3>
                <p className="mt-3 leading-7 text-white/65">
                  Investigating how intelligent systems can strengthen memory, reasoning, perception, and creativity.
                </p>
              </div>
  
              <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-7">
                <p className="text-sm text-white/35">03</p>
                <h3 className="mt-5 text-xl font-medium">Future Integration Interfaces</h3>
                <p className="mt-3 leading-7 text-white/65">
                  Reimagining connection interfaces across intelligence, embodiment, and human presence.
                </p>
              </div>
            </div>
          </SiteSection>
  
          <SiteSection>
            <div className="rounded-[2rem] border border-white/10 bg-gradient-to-b from-white/[0.05] to-white/[0.02] px-8 py-14 sm:px-12 sm:py-16">
              <p className="mb-4 text-sm uppercase tracking-[0.22em] text-white/40">
                Principles
              </p>
              <h2 className="max-w-3xl text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                Technology should expand human possibility, not replace human agency.
              </h2>
  
              <div className="mt-10 space-y-8">
                <div className="border-b border-white/10 pb-8">
                  <p className="text-sm text-white/35">01</p>
                  <p className="mt-3 max-w-3xl text-xl leading-8 text-white/90">
                    AI should expand human capability rather than reduce autonomous decision-making.
                  </p>
                </div>
  
                <div className="border-b border-white/10 pb-8">
                  <p className="text-sm text-white/35">02</p>
                  <p className="mt-3 max-w-3xl text-xl leading-8 text-white/90">
                    The future of intelligence must be shaped through deep research, responsibility, and long-term imagination.
                  </p>
                </div>
  
                <div>
                  <p className="text-sm text-white/35">03</p>
                  <p className="mt-3 max-w-3xl text-xl leading-8 text-white/90">
                    We prioritize enhancement technologies that increase freedom, dignity, and expressive range.
                  </p>
                </div>
              </div>
            </div>
          </SiteSection>
  
          <SiteSection>
            <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr]">
              <div>
                <p className="mb-4 text-sm uppercase tracking-[0.22em] text-white/40">
                  Long-term View
                </p>
                <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                  Beyond automation, toward new capability forms.
                </h2>
              </div>
  
              <div className="space-y-6 text-lg leading-8 text-white/68">
                <p>
                  We see AI as a foundational capability system that can reshape thinking, creativity, and collaboration, not just productivity.
                </p>
                <p>
                  CoGenesis advances this direction by focusing on key questions, technical systems, and principles that define the next stage of intelligence.
                </p>
              </div>
            </div>
          </SiteSection>
  
          <SiteSection>
            <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] px-8 py-16 text-center sm:px-12">
              <p className="mb-4 text-sm uppercase tracking-[0.22em] text-white/40">
                Contact
              </p>
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Start a conversation.
              </h2>
              <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-white/68">
                If you are exploring AI, cognitive augmentation, integration interfaces, or human capability expansion, we would like to hear from you.
              </p>
              <a
                href="mailto:hello@cogenesis.ai"
                className="mt-8 inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-medium text-[#0A0A0B] transition hover:bg-white/90"
              >
                Contact Us
              </a>
            </div>
          </SiteSection>
        </main>
  
      <SiteFooter />
    </div>
  );
}
import type { Metadata } from "next";
import Link from "next/link";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import SiteHeroShell from "@/components/site-hero-shell";
import SiteSection from "@/components/site-section";

export const metadata: Metadata = {
  title: "CoGenesis | AI × Bio Co-Evolution",
  description:
    "At the intersection of AI and life sciences, redefining the boundaries of human capability.",
};

const capabilityTracks = [
  {
    id: "01",
    title: "Neuro-AI Systems",
    description:
      "Building intelligence systems that align with human cognitive processes to amplify memory, attention, and reasoning capacity.",
    outputs: "Neuro-adaptive models, cognitive amplification stacks",
  },
  {
    id: "02",
    title: "Bio-Digital Interfaces",
    description:
      "Designing high-fidelity interfaces between biological signals and machine intelligence to translate human intent with precision.",
    outputs: "Signal translation layers, embodied interaction prototypes",
  },
  {
    id: "03",
    title: "Human Augmentation Protocols",
    description:
      "Turning enhancement theory into testable pathways with safety constraints, measurable outcomes, and long-term upgrade trajectories.",
    outputs: "Enhancement roadmaps, safety benchmarks, trial frameworks",
  },
];

const activePrograms = [
  {
    name: "Cognitive Augmentation Program",
    status: "Live",
    detail:
      "Applied research combining AI modeling, neuroscience signals, and behavioral science to expand human cognitive performance.",
  },
  {
    name: "AI + Bio Prototype Platform",
    status: "In Development",
    detail:
      "An experimental platform integrating biological input streams with adaptive AI systems in real-world scenarios.",
  },
  {
    name: "Capability Expansion Practice Network",
    status: "Open",
    detail:
      "Collaboration with clinics, labs, and frontier organizations aligned with responsible human enhancement practices.",
  },
];

const sectionImages = {
  hero: "/images/hero-main.png",
  cognitive: "/images/capability-neuro-ai.png",
  interaction: "/images/capability-bio-interface.png",
  responsible: "/images/capability-augmentation.png",
  programs: "/images/programs-earth.png",
  contact: "/images/contact-future.png",
};

const capabilityVisualById: Record<string, string> = {
  "01": sectionImages.cognitive,
  "02": sectionImages.interaction,
  "03": sectionImages.responsible,
};

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0A0A0B] text-[#F5F7FA]">
      <SiteHeader currentPath="/" />

      <main id="top">
        <SiteHeroShell
          containerClassName="flex min-h-[92vh] flex-col justify-center py-24"
          leftGlowClassName="absolute left-1/2 top-24 h-72 w-72 -translate-x-1/2 rounded-full bg-blue-500/12 blur-3xl"
        >
          <div
            className="pointer-events-none absolute inset-0 -z-10 bg-cover bg-center opacity-45"
            style={{ backgroundImage: `url(${sectionImages.hero})` }}
          />
          <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-[#06070E]/75 via-[#070911]/82 to-[#0A0A0B]" />

          <p className="mb-6 text-sm uppercase tracking-[0.28em] text-white/50">
            AI × BIO CO-EVOLUTION
          </p>

          <h1 className="max-w-5xl text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
            At the intersection of AI and life sciences,
            <br className="hidden md:block" />
            redefining the boundaries of human capability.
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-white/78 sm:text-xl">
            CoGenesis operates at the frontier of artificial intelligence and life sciences, exploring long-term pathways to expand cognitive, physiological, and agency capabilities through verifiable and practical systems.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#capabilities"
              className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-medium text-[#0A0A0B] transition hover:bg-white/90"
            >
                Explore AI + Bio Stack
            </a>
            <a
              href="#programs"
              className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/[0.02] px-6 py-3 text-sm font-medium text-white transition hover:border-white/35 hover:bg-white/5"
            >
                View Enhancement Programs
            </a>
          </div>

          <div className="mt-16 grid max-w-4xl gap-6 border-t border-white/15 pt-8 text-sm text-white/70 sm:grid-cols-3">
            <div>
              <p className="text-white/45">Core Focus</p>
              <p className="mt-2">Human capability expansion (AI × Bio)</p>
            </div>
            <div>
              <p className="text-white/45">Primary Work</p>
              <p className="mt-2">Cognitive uplift, fusion interfaces, protocol design</p>
            </div>
            <div>
              <p className="text-white/45">Operating Model</p>
              <p className="mt-2">Verifiable R&amp;D with strict safety boundaries</p>
            </div>
          </div>
        </SiteHeroShell>

        <SiteSection id="vision" className="scroll-mt-24">
          <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="mb-4 text-sm uppercase tracking-[0.22em] text-white/40">
                Vision
              </p>
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                AI + bio convergence is the key path to capability expansion.
              </h2>
            </div>

            <div className="space-y-6 text-lg leading-8 text-white/78">
              <p>
                Most technologies improve tools; our mission is to improve human capability itself. Through the convergence of machine intelligence and life sciences, we explore long-term expansion of cognition and physiology.
              </p>
              <p>
                We treat future capability forms as engineering challenges, not slogans. CoGenesis continuously builds and validates practical pathways for cognitive, perceptual, and adaptive enhancement.
              </p>
            </div>
          </div>
        </SiteSection>

        <SiteSection id="capabilities" className="scroll-mt-24">
          <div className="mb-12">
            <p className="mb-4 text-sm uppercase tracking-[0.22em] text-white/40">
              Capabilities
            </p>
            <h2 className="max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl">
              Core systems for redefining capability boundaries.
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {capabilityTracks.map((track) => (
              <div
                key={track.title}
                className="overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-b from-white/[0.06] to-white/[0.02] transition hover:border-white/30 hover:from-white/[0.09] hover:to-white/[0.04]"
              >
                <div
                  className="relative h-44 border-b border-white/12 bg-cover bg-center"
                  style={{
                    backgroundImage: `linear-gradient(180deg, rgba(6,10,24,0.05) 0%, rgba(6,10,24,0.62) 100%), url(${capabilityVisualById[track.id]})`,
                  }}
                />
                <div className="p-7">
                <p className="text-sm text-white/45">{track.id}</p>
                <h3 className="mt-5 text-xl font-medium">{track.title}</h3>
                <p className="mt-3 leading-7 text-white/75">{track.description}</p>
                <p className="mt-5 border-t border-white/10 pt-4 text-sm text-white/60">
                  <span className="text-white/45">Outputs:</span> {track.outputs}
                </p>
                </div>
              </div>
            ))}
          </div>
        </SiteSection>

        <SiteSection id="programs" className="scroll-mt-24">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <div className="mb-12">
                <p className="mb-4 text-sm uppercase tracking-[0.22em] text-white/40">
                  Active Programs
                </p>
                <h2 className="max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl">
                  From thesis to executable programs.
                </h2>
                <p className="mt-5 max-w-3xl text-lg leading-8 text-white/72">
                  We run measurable programs that connect biological data, intelligent systems, and real-world outcomes through iterative development cycles.
                </p>
              </div>

              <div className="space-y-8">
                {activePrograms.map((program, index) => (
                  <div
                    key={program.name}
                    className={`${index < activePrograms.length - 1 ? "border-b border-white/12 pb-8" : ""}`}
                  >
                    <div className="flex flex-wrap items-center gap-3">
                      <p className="text-lg font-medium text-white/95">{program.name}</p>
                      <span className="inline-flex rounded-full border border-blue-400/35 bg-blue-400/10 px-3 py-1 text-xs uppercase tracking-[0.18em] text-blue-200/90">
                        {program.status}
                      </span>
                    </div>
                    <p className="mt-4 max-w-3xl text-lg leading-8 text-white/76">
                      {program.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative min-h-[320px] overflow-hidden rounded-3xl border border-white/15">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${sectionImages.programs})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#05070F]/92 via-[#060913]/70 to-transparent" />
              <div className="relative flex h-full items-end p-7">
                <p className="max-w-sm text-lg leading-7 text-white/86">
                  We collaborate with frontier teams to validate safe and scalable pathways for human capability enhancement.
                </p>
              </div>
            </div>
          </div>
        </SiteSection>

        <SiteSection id="principles" className="scroll-mt-24">
          <div className="rounded-[2rem] border border-white/10 bg-gradient-to-b from-white/[0.05] to-white/[0.02] px-8 py-14 sm:px-12 sm:py-16">
            <p className="mb-4 text-sm uppercase tracking-[0.22em] text-white/40">Principles</p>
            <h2 className="max-w-3xl text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              Capability expansion must balance ambition and discipline.
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/68">
              We pursue enhancement through rigorous experimentation, measurable outcomes, and strict safety boundaries. Technology should strengthen human agency, not diminish it.
            </p>
            <div className="mt-10 grid gap-4 text-sm text-white/70 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-white/[0.02] px-4 py-4">
                Enhancement grounded in life sciences
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.02] px-4 py-4">
                Measurable cognitive uplift
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.02] px-4 py-4">
                Safety and ethics by default
              </div>
            </div>
          </div>
        </SiteSection>

        <SiteSection id="contact">
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] px-8 py-16 text-center sm:px-12">
            <div
              className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-28"
              style={{ backgroundImage: `url(${sectionImages.contact})` }}
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#070912]/70 via-[#080B14]/85 to-[#090B12]/95" />
            <div className="relative">
            <p className="mb-4 text-sm uppercase tracking-[0.22em] text-white/40">
              Contact
            </p>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Build the next capability systems with us.
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-white/68">
              If you are building at the intersection of AI, life sciences, and capability expansion, CoGenesis is open to deep collaboration across research, productization, and deployment.
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition hover:bg-white/90"
            >
              Start a Conversation
            </Link>
            </div>
          </div>
        </SiteSection>
      </main>

      <SiteFooter />
    </div>
  );
}
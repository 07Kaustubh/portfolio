import { Badge } from "@/components/ui/badge";
import { GlassCard } from "@/components/ui/card";
import { FadeUp } from "@/components/motion";
import { PERSONAL, EXPERIENCE, EDUCATION, SKILLS } from "@/data/personal";
import { Briefcase, GraduationCap, MapPin } from "@/components/icons";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "Software Developer at Zenithra Tech (MapMyIndia) building IoT manufacturing platforms and LLM evaluation tools.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-20">
      <FadeUp>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">About</h1>
        <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
          {PERSONAL.description}
        </p>
        <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4" />
          {PERSONAL.location}
        </div>
      </FadeUp>

      {/* Experience */}
      <section className="mt-16">
        <FadeUp>
          <h2 className="flex items-center gap-2 text-xl font-semibold mb-6">
            <Briefcase className="h-5 w-5" /> Experience
          </h2>
        </FadeUp>
        <div className="space-y-6">
          {EXPERIENCE.map((exp, i) => (
            <FadeUp key={i} delay={i * 0.1}>
              <GlassCard className="p-6">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="font-semibold text-lg">{exp.role}</h3>
                    <p className="text-accent font-medium">{exp.company}</p>
                  </div>
                  <Badge variant="outline">{exp.period}</Badge>
                </div>
                <p className="mt-3 text-sm text-muted-foreground">{exp.description}</p>
                <ul className="mt-4 space-y-2">
                  {exp.highlights.map((highlight, j) => (
                    <li key={j} className="flex gap-2 text-sm">
                      <span className="text-accent mt-1.5 h-1.5 w-1.5 rounded-full bg-accent flex-shrink-0" />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* Education */}
      <section className="mt-16">
        <FadeUp>
          <h2 className="flex items-center gap-2 text-xl font-semibold mb-6">
            <GraduationCap className="h-5 w-5" /> Education
          </h2>
        </FadeUp>
        <div className="space-y-4">
          {EDUCATION.map((edu, i) => (
            <FadeUp key={i} delay={i * 0.1}>
              <GlassCard className="p-6">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="font-semibold">{edu.degree}</h3>
                    <p className="text-sm text-muted-foreground">{edu.institution}</p>
                  </div>
                  <Badge variant="outline">{edu.year}</Badge>
                </div>
              </GlassCard>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* What I Bring */}
      <section className="mt-16">
        <FadeUp>
          <h2 className="text-xl font-semibold mb-6">What I Bring</h2>
        </FadeUp>
        <FadeUp delay={0.1}>
          <GlassCard className="p-6">
            <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
              <p>
                I work across the full stack — from React frontends to Python backends, from PyQt5 desktop apps to React Native mobile apps. My work at Zenithra Tech involves building systems that factory operators use daily, which means reliability isn&apos;t optional.
              </p>
              <p>
                What differentiates me: I&apos;ve built production systems where a bug means a physical device doesn&apos;t get tested correctly on an assembly line. That constraint teaches you to think about error handling, state machines, and protocol integrity differently than a typical web app.
              </p>
              <p>
                On the AI side, I&apos;ve gone beyond just using LLMs — I&apos;ve built evaluation infrastructure to measure whether an AI agent can actually fix real bugs. The Multi-SWE-Bench project evaluates autonomous coding capabilities with rigorous metrics.
              </p>
            </div>
          </GlassCard>
        </FadeUp>
      </section>
    </div>
  );
}

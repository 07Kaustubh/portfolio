import { Badge } from "@/components/ui/badge";
import { GlassCard } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FadeUp } from "@/components/motion";
import { MultiSWEBenchDiagram } from "@/components/diagrams/multi-swebench-diagram";
import { FEATURED_PROJECTS } from "@/data/projects";
import { ArrowLeft, GithubIcon, ExternalLink } from "@/components/icons";
import Link from "next/link";
import type { Metadata } from "next";

const project = FEATURED_PROJECTS.find(p => p.slug === "multi-swebench")!;

export const metadata: Metadata = {
  title: project.title,
  description: project.description,
};

export default function MultiSWEBenchPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-20">
      {/* Back button */}
      <FadeUp>
        <Button variant="ghost" asChild className="mb-8 -ml-3">
          <Link href="/projects">
            <ArrowLeft className="h-4 w-4" /> Back to Projects
          </Link>
        </Button>
      </FadeUp>

      {/* Header */}
      <FadeUp>
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <Badge variant="secondary">{project.category}</Badge>
          <Badge variant="outline">{project.period}</Badge>
          <Badge variant="outline">{project.role}</Badge>
        </div>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{project.title}</h1>
        <p className="mt-2 text-lg text-accent font-medium">{project.subtitle}</p>
      </FadeUp>

      {/* Links */}
      <FadeUp delay={0.1}>
        <div className="mt-6 flex gap-3">
          {project.githubUrl && (
            <Button variant="outline" asChild>
              <Link href={project.githubUrl} target="_blank">
                <GithubIcon className="h-4 w-4" /> View Source
              </Link>
            </Button>
          )}
        </div>
      </FadeUp>

      {/* Overview */}
      <FadeUp delay={0.15}>
        <section className="mt-12">
          <h2 className="text-xl font-semibold mb-4">Overview</h2>
          <p className="text-muted-foreground leading-relaxed">{project.description}</p>
        </section>
      </FadeUp>

      {/* Metrics */}
      <FadeUp delay={0.2}>
        <section className="mt-10">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {project.metrics.map((metric) => (
              <GlassCard key={metric.label} className="p-4 text-center">
                <p className="text-2xl font-bold font-mono text-accent">{metric.value}</p>
                <p className="mt-1 text-xs text-muted-foreground">{metric.label}</p>
              </GlassCard>
            ))}
          </div>
        </section>
      </FadeUp>

      {/* The Problem */}
      <FadeUp>
        <section className="mt-12">
          <h2 className="text-xl font-semibold mb-4">The Problem</h2>
          <GlassCard className="p-6">
            <p className="text-muted-foreground leading-relaxed">
              Evaluating whether frontier LLMs can function as autonomous coding agents requires more than running a few prompts.
              You need reproducible evaluation infrastructure: containerized repo environments, standardized datasets,
              multi-configuration testing (temperature sweep), and rigorous metrics (Pass@K with unbiased estimators).
              The OpenHands benchmarks framework provided the foundation, but extending it to the Multi-SWE-bench Rust dataset
              with Kimi K2.5 via AWS Bedrock required building a complete evaluation pipeline from scratch.
            </p>
          </GlassCard>
        </section>
      </FadeUp>

      {/* Architecture */}
      <FadeUp>
        <section className="mt-12">
          <h2 className="text-xl font-semibold mb-4">Architecture</h2>
          <GlassCard className="p-6 overflow-x-auto">
            <MultiSWEBenchDiagram className="w-full min-w-[700px] text-foreground" />
          </GlassCard>
        </section>
      </FadeUp>

      {/* Key Decisions */}
      <FadeUp>
        <section className="mt-12">
          <h2 className="text-xl font-semibold mb-4">Key Technical Decisions</h2>
          <div className="space-y-4">
            <GlassCard className="p-5">
              <h3 className="font-medium mb-2">4-Temperature Sweep for Pass@K Analysis</h3>
              <p className="text-sm text-muted-foreground">
                Instead of running at a single temperature, I evaluated across T=0.0, 0.2, 0.5, and 0.8. This enables
                the unbiased Pass@K estimator (Chen et al. 2021) which requires multiple attempts per instance to compute
                the probability that at least one of K samples solves the task.
              </p>
            </GlassCard>
            <GlassCard className="p-5">
              <h3 className="font-medium mb-2">Per-Repo Docker Isolation</h3>
              <p className="text-sm text-muted-foreground">
                Each of the 10 Rust repos gets its own Docker image with the correct toolchain, dependencies, and test harness.
                The agent operates inside the container with `git reset --hard` to the base commit, ensuring complete isolation
                between evaluation instances.
              </p>
            </GlassCard>
            <GlassCard className="p-5">
              <h3 className="font-medium mb-2">Trajectory-Level Behavioral Analysis</h3>
              <p className="text-sm text-muted-foreground">
                Beyond pass/fail metrics, a 450+ line analyzer extracts behavioral patterns from agent tool-use across
                thousands of turns — identifying whether agents over-explore, under-test, or fail to read error messages.
                This goes beyond &ldquo;did it work&rdquo; to &ldquo;how does it think.&rdquo;
              </p>
            </GlassCard>
          </div>
        </section>
      </FadeUp>

      {/* Implementation Highlights */}
      <FadeUp>
        <section className="mt-12">
          <h2 className="text-xl font-semibold mb-4">Implementation Highlights</h2>
          <ul className="space-y-3">
            {project.highlights.map((highlight, i) => (
              <li key={i} className="flex gap-3 text-sm text-muted-foreground">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-accent flex-shrink-0" />
                {highlight}
              </li>
            ))}
          </ul>
        </section>
      </FadeUp>

      {/* Tech Stack */}
      <FadeUp>
        <section className="mt-12">
          <h2 className="text-xl font-semibold mb-4">Tech Stack</h2>
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <Badge key={tech} variant="secondary" className="text-sm">
                {tech}
              </Badge>
            ))}
          </div>
        </section>
      </FadeUp>

      {/* Lessons Learned */}
      <FadeUp>
        <section className="mt-12">
          <h2 className="text-xl font-semibold mb-4">What I Learned</h2>
          <GlassCard className="p-6">
            <div className="space-y-3 text-sm text-muted-foreground leading-relaxed">
              <p>
                <strong className="text-foreground">LLM evaluation is infrastructure-heavy.</strong> Most of the engineering
                effort goes into reproducibility — Docker images, data formatting, run orchestration — not the analysis itself.
              </p>
              <p>
                <strong className="text-foreground">Temperature matters more than you&apos;d expect.</strong> The Pass@K curves
                across temperatures revealed non-obvious patterns: higher temperatures sometimes helped on problems where the
                deterministic path led to a dead end.
              </p>
              <p>
                <strong className="text-foreground">Failure analysis is more valuable than success metrics.</strong> Knowing
                that 40% of failures are &ldquo;no_patch&rdquo; (agent gave up) vs 30% &ldquo;test_failure&rdquo; (agent tried but was wrong)
                tells you fundamentally different things about model capability.
              </p>
            </div>
          </GlassCard>
        </section>
      </FadeUp>
    </div>
  );
}

import { Badge } from "@/components/ui/badge";
import { GlassCard } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FadeUp } from "@/components/motion";
import { TCUEOLDiagram } from "@/components/diagrams/tcueol-diagram";
import { FEATURED_PROJECTS } from "@/data/projects";
import { ArrowLeft, Lock } from "@/components/icons";
import Link from "next/link";
import type { Metadata } from "next";

const project = FEATURED_PROJECTS.find(p => p.slug === "tcueol-store")!;

export const metadata: Metadata = {
  title: project.title,
  description: project.description,
};

export default function TCUEOLStorePage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-20">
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
          <Badge variant="outline" className="gap-1">
            <Lock className="h-3 w-3" /> Work Project — {project.company}
          </Badge>
          <Badge variant="outline">{project.period}</Badge>
          <Badge variant="outline">{project.role}</Badge>
        </div>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{project.title}</h1>
        <p className="mt-2 text-lg text-accent font-medium">{project.subtitle}</p>
      </FadeUp>

      {/* Overview */}
      <FadeUp delay={0.1}>
        <section className="mt-12">
          <h2 className="text-xl font-semibold mb-4">Overview</h2>
          <p className="text-muted-foreground leading-relaxed">{project.description}</p>
        </section>
      </FadeUp>

      {/* Metrics */}
      <FadeUp delay={0.15}>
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
              In a factory producing IoT telematics devices, every unit must be tracked from raw material arrival through
              multiple testing stations, firmware configuration, labeling, and packing. Operators at 10+ stations need
              role-specific dashboards. The warehouse needs FIFO material allocation with real-time inventory.
              Different device types require different testing workflows, and each device type needed its own isolated
              data store to prevent cross-contamination between product lines.
            </p>
          </GlassCard>
        </section>
      </FadeUp>

      {/* Architecture */}
      <FadeUp>
        <section className="mt-12">
          <h2 className="text-xl font-semibold mb-4">Architecture</h2>
          <GlassCard className="p-6 overflow-x-auto">
            <TCUEOLDiagram className="w-full min-w-[700px] text-foreground" />
          </GlassCard>
        </section>
      </FadeUp>

      {/* Key Decisions */}
      <FadeUp>
        <section className="mt-12">
          <h2 className="text-xl font-semibold mb-4">Key Technical Decisions</h2>
          <div className="space-y-4">
            <GlassCard className="p-5">
              <h3 className="font-medium mb-2">Database-Per-Device-Type Pattern</h3>
              <p className="text-sm text-muted-foreground">
                Each product variant (e.g., &ldquo;AX1&rdquo;, &ldquo;SCAN1&rdquo;) gets its own MongoDB database. A service
                locator pattern maps device names to DeviceManager instances at startup. This prevents data leakage between
                product lines and allows independent schema evolution per device type.
              </p>
            </GlassCard>
            <GlassCard className="p-5">
              <h3 className="font-medium mb-2">Blueprint-Based Route Architecture</h3>
              <p className="text-sm text-muted-foreground">
                Flask Blueprints separate Info (production tracking), Store (warehouse), Device Admin, and Store Admin
                into independent modules with their own route/controller layers. This allows different teams to work
                on different modules without merge conflicts.
              </p>
            </GlassCard>
            <GlassCard className="p-5">
              <h3 className="font-medium mb-2">Real-Time Updates via Socket.IO</h3>
              <p className="text-sm text-muted-foreground">
                Factory operators need instant feedback when a device passes/fails a station. Socket.IO provides real-time
                bidirectional communication, allowing dashboards to update instantly without polling.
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
                <strong className="text-foreground">Factory software has zero tolerance for ambiguity.</strong> When a physical
                device is on the assembly line, the software must be 100% clear about which station it&apos;s at, which tests
                it&apos;s passed, and what happens next. State machine thinking is essential.
              </p>
              <p>
                <strong className="text-foreground">Role-based dashboards are harder than RBAC.</strong> Authorization is one thing.
                Designing 10+ different operator UIs that each show exactly the right data for that role — with no room for
                confusion on a noisy factory floor — is a design challenge beyond typical web apps.
              </p>
              <p>
                <strong className="text-foreground">Database-per-device-type scales differently.</strong> The pattern works well for
                isolation but requires careful management of connections and startup initialization. The service locator
                pattern was key to keeping this manageable.
              </p>
            </div>
          </GlassCard>
        </section>
      </FadeUp>
    </div>
  );
}

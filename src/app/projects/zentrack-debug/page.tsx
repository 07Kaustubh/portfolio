import { Badge } from "@/components/ui/badge";
import { GlassCard } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FadeUp } from "@/components/motion";
import { ZentrackDiagram } from "@/components/diagrams/zentrack-diagram";
import { FEATURED_PROJECTS } from "@/data/projects";
import { ArrowLeft, Lock } from "@/components/icons";
import Link from "next/link";
import type { Metadata } from "next";

const project = FEATURED_PROJECTS.find(p => p.slug === "zentrack-debug")!;

export const metadata: Metadata = {
  title: project.title,
  description: project.description,
};

export default function ZentrackDebugPage() {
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
              Field engineers deploying IoT telematics devices need a single tool to read and write device parameters —
              GPS settings, GPRS configuration, CAN bus settings, security flags — regardless of whether they&apos;re connected
              via Serial, USB, Bluetooth, or TCP. Each device type has different parameters, and hardware engineers frequently
              add new device profiles. The tool must work offline, handle unreliable connections gracefully, and support
              multiple communication protocols through a unified interface.
            </p>
          </GlassCard>
        </section>
      </FadeUp>

      {/* Architecture */}
      <FadeUp>
        <section className="mt-12">
          <h2 className="text-xl font-semibold mb-4">Architecture</h2>
          <GlassCard className="p-6 overflow-x-auto">
            <ZentrackDiagram className="w-full min-w-[700px] text-foreground" />
          </GlassCard>
        </section>
      </FadeUp>

      {/* Key Decisions */}
      <FadeUp>
        <section className="mt-12">
          <h2 className="text-xl font-semibold mb-4">Key Technical Decisions</h2>
          <div className="space-y-4">
            <GlassCard className="p-5">
              <h3 className="font-medium mb-2">JSON-Driven Dynamic UI</h3>
              <p className="text-sm text-muted-foreground">
                Rather than hardcoding UI screens for each device type, the entire parameter interface is defined in JSON config files.
                A PageFactory and WidgetFactory render appropriate input widgets (text, checkbox, dropdown, popup) based on the
                config definition. Adding a new device profile means creating a new JSON file — zero Python code changes.
              </p>
            </GlassCard>
            <GlassCard className="p-5">
              <h3 className="font-medium mb-2">Transport Abstraction Layer</h3>
              <p className="text-sm text-muted-foreground">
                Serial (pyserial), USB (pyusb), BLE (bleak), and TCP sockets all implement a common interface through
                the CommunicationManager. The CommandProcessor doesn&apos;t know or care which transport is active —
                it sends commands through a unified API. Transport switching is handled at the UI level.
              </p>
            </GlassCard>
            <GlassCard className="p-5">
              <h3 className="font-medium mb-2">Custom Binary Protocol with CRC-8</h3>
              <p className="text-sm text-muted-foreground">
                The $ZEN protocol frames commands with parent/child byte codes, payload data, and CRC-8 integrity checking.
                A command queue with retry logic and configurable timeouts handles the unreliable nature of field communication
                channels — especially BLE and flaky serial connections.
              </p>
            </GlassCard>
            <GlassCard className="p-5">
              <h3 className="font-medium mb-2">Monolith → Service-Oriented Refactor</h3>
              <p className="text-sm text-muted-foreground">
                The original application was a single 3000+ line file. I led the refactor into a modular architecture:
                UI factories, command processing, transport management, data handling, and protocol services each in their
                own module. This enabled parallel development and reduced the blast radius of changes.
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
                <strong className="text-foreground">Config-driven architecture is an investment that pays off exponentially.</strong> The
                initial complexity of building the JSON → UI pipeline was significant, but every new device profile since then
                has been a &lt;30 minute task instead of days of Python development.
              </p>
              <p>
                <strong className="text-foreground">Hardware communication is inherently unreliable.</strong> Every transport has
                its quirks — BLE drops connections, serial ports have buffer overflows, USB devices disconnect randomly.
                Command queuing with retries isn&apos;t a nice-to-have; it&apos;s essential infrastructure.
              </p>
              <p>
                <strong className="text-foreground">Refactoring a monolith requires discipline, not heroics.</strong> The key was
                extracting modules one at a time with clear interfaces, not rewriting everything at once. Each extraction
                was tested independently before integrating.
              </p>
            </div>
          </GlassCard>
        </section>
      </FadeUp>
    </div>
  );
}

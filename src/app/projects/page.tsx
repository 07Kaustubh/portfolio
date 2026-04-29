import Link from "next/link";
import { ArrowUpRight, GithubIcon, Lock } from "@/components/icons";
import { Badge } from "@/components/ui/badge";
import { GlassCard } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FadeUp, StaggerContainer, StaggerItem } from "@/components/motion";
import { FEATURED_PROJECTS, SECONDARY_PROJECTS } from "@/data/projects";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Featured projects including LLM evaluation pipelines, IoT manufacturing platforms, and desktop debug tools.",
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-20">
      <FadeUp>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Projects</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl">
          Deep dives into production systems — from LLM evaluation pipelines to IoT manufacturing platforms.
          Each case study covers the problem, architecture, and impact.
        </p>
      </FadeUp>

      {/* Featured Projects */}
      <section className="mt-16">
        <FadeUp>
          <h2 className="text-xl font-semibold mb-6">Featured Case Studies</h2>
        </FadeUp>
        <StaggerContainer className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {FEATURED_PROJECTS.map((project) => (
            <StaggerItem key={project.slug}>
              <Link href={`/projects/${project.slug}`}>
                <GlassCard className="group h-full p-6 transition-all duration-300 hover:border-accent/30 hover:scale-[1.02]">
                  <div className="flex items-center gap-2 mb-3">
                    <Badge variant="secondary" className="text-xs">
                      {project.category}
                    </Badge>
                    {project.proprietary && (
                      <Badge variant="outline" className="text-xs gap-1">
                        <Lock className="h-3 w-3" /> Work Project
                      </Badge>
                    )}
                  </div>
                  <h3 className="text-lg font-semibold group-hover:text-accent transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
                    {project.subtitle}
                  </p>
                  <p className="mt-3 text-sm text-muted-foreground line-clamp-3">
                    {project.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 5).map((tech) => (
                      <Badge key={tech} variant="glass" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                    {project.stack.length > 5 && (
                      <Badge variant="glass" className="text-xs">
                        +{project.stack.length - 5}
                      </Badge>
                    )}
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-2">
                    {project.metrics.slice(0, 4).map((metric) => (
                      <div key={metric.label} className="text-center">
                        <p className="text-sm font-mono font-bold text-accent">
                          {metric.value}
                        </p>
                        <p className="text-xs text-muted-foreground">{metric.label}</p>
                      </div>
                    ))}
                  </div>
                </GlassCard>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      {/* Secondary Projects */}
      <section className="mt-20">
        <FadeUp>
          <h2 className="text-xl font-semibold mb-6">Other Projects</h2>
        </FadeUp>
        <StaggerContainer className="grid gap-4 sm:grid-cols-2">
          {SECONDARY_PROJECTS.map((project) => (
            <StaggerItem key={project.slug}>
              <GlassCard className="p-5">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="secondary" className="text-xs">
                        {project.category}
                      </Badge>
                    </div>
                    <h3 className="font-semibold">{project.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {project.subtitle}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 4).map((tech) => (
                        <Badge key={tech} variant="glass" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div className="flex gap-2 ml-4">
                    {project.liveUrl && (
                      <Button variant="ghost" size="icon" asChild>
                        <Link href={project.liveUrl} target="_blank" aria-label="Live demo">
                          <ArrowUpRight className="h-4 w-4" />
                        </Link>
                      </Button>
                    )}
                    {project.githubUrl && (
                      <Button variant="ghost" size="icon" asChild>
                        <Link href={project.githubUrl} target="_blank" aria-label="GitHub">
                          <GithubIcon className="h-4 w-4" />
                        </Link>
                      </Button>
                    )}
                  </div>
                </div>
              </GlassCard>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>
    </div>
  );
}

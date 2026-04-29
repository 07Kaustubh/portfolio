import Link from "next/link";
import { ArrowRight, Download, GithubIcon, LinkedinIcon } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { GlassCard } from "@/components/ui/card";
import { FadeUp, StaggerContainer, StaggerItem } from "@/components/motion";
import { HeroClient } from "@/components/sections/hero-client";
import { PERSONAL, STATS, SKILLS } from "@/data/personal";
import { FEATURED_PROJECTS } from "@/data/projects";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-6xl px-6">
      {/* Hero Section */}
      <section className="flex min-h-[calc(100vh-4rem)] flex-col justify-center py-20">
        <FadeUp>
          <div className="flex items-center gap-3 mb-6">
            {PERSONAL.available && (
              <Badge variant="outline" className="gap-1.5">
                <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                Available for opportunities
              </Badge>
            )}
          </div>
        </FadeUp>

        <FadeUp delay={0.1}>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            I build{" "}
            <HeroClient />
          </h1>
        </FadeUp>

        <FadeUp delay={0.2}>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground sm:text-xl">
            {PERSONAL.description}
          </p>
        </FadeUp>

        <FadeUp delay={0.3}>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button asChild size="lg">
              <Link href="/projects">
                View Projects <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href={PERSONAL.resumeUrl} target="_blank">
                <Download className="h-4 w-4" /> Resume
              </Link>
            </Button>
            <div className="flex items-center gap-2 ml-2">
              <Button variant="ghost" size="icon" asChild>
                <Link href={PERSONAL.github} target="_blank" aria-label="GitHub">
                  <GithubIcon className="h-5 w-5" />
                </Link>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <Link href={PERSONAL.linkedin} target="_blank" aria-label="LinkedIn">
                  <LinkedinIcon className="h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </FadeUp>
      </section>

      {/* Stats Bento Grid */}
      <section className="py-20">
        <FadeUp>
          <h2 className="text-2xl font-bold mb-8">At a Glance</h2>
        </FadeUp>
        <StaggerContainer className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {STATS.map((stat) => (
            <StaggerItem key={stat.label}>
              <GlassCard className="p-6 text-center">
                <p className="text-3xl font-bold font-mono text-accent">{stat.value}</p>
                <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
              </GlassCard>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      {/* Featured Projects */}
      <section className="py-20">
        <FadeUp>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold">Featured Projects</h2>
            <Button variant="ghost" asChild>
              <Link href="/projects">
                View all <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </FadeUp>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {FEATURED_PROJECTS.map((project, i) => (
            <FadeUp key={project.slug} delay={i * 0.1}>
              <Link href={`/projects/${project.slug}`}>
                <GlassCard className="group h-full p-6 transition-all duration-300 hover:border-accent/30 hover:scale-[1.02]">
                  <div className="flex items-center gap-2 mb-3">
                    <Badge variant="secondary" className="text-xs">
                      {project.category}
                    </Badge>
                    {project.proprietary && (
                      <Badge variant="outline" className="text-xs">
                        Work Project
                      </Badge>
                    )}
                  </div>
                  <h3 className="text-lg font-semibold group-hover:text-accent transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {project.subtitle}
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
                </GlassCard>
              </Link>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-20">
        <FadeUp>
          <h2 className="text-2xl font-bold mb-8">Tech Stack</h2>
        </FadeUp>
        <StaggerContainer className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Object.entries(SKILLS).map(([category, skills]) => (
            <StaggerItem key={category}>
              <GlassCard className="p-5">
                <h3 className="text-sm font-medium text-muted-foreground capitalize mb-3">
                  {category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <Badge key={skill} variant="secondary">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </GlassCard>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>
    </div>
  );
}

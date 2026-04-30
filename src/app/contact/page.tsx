import { ContactForm } from "@/components/sections/contact-form";
import { FadeUp } from "@/components/motion";
import { GlassCard } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PERSONAL } from "@/data/personal";
import { GithubIcon, LinkedinIcon, Mail, Download } from "@/components/icons";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch — available for full-stack, IoT, and AI engineering opportunities.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-20">
      <FadeUp>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Get in Touch</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Available for full-time positions, contract work, and interesting collaborations.
          Let&apos;s talk about building something great together.
        </p>
      </FadeUp>

      <div className="mt-12 grid gap-8 lg:grid-cols-2">
        {/* Contact Form */}
        <FadeUp delay={0.1}>
          <GlassCard className="p-6">
            <h2 className="text-lg font-semibold mb-4">Send a Message</h2>
            <ContactForm />
          </GlassCard>
        </FadeUp>

        {/* Contact Info */}
        <FadeUp delay={0.2}>
          <div className="space-y-6">
            <GlassCard className="p-6">
              <h2 className="text-lg font-semibold mb-4">Connect</h2>
              <div className="space-y-3">
                <Link
                  href={`mailto:${PERSONAL.email}`}
                  className="flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Mail className="h-5 w-5" />
                  {PERSONAL.email}
                </Link>
                <Link
                  href={PERSONAL.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  <GithubIcon className="h-5 w-5" />
                  github.com/07Kaustubh
                </Link>
                <Link
                  href={PERSONAL.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  <LinkedinIcon className="h-5 w-5" />
                  LinkedIn Profile
                </Link>
              </div>
            </GlassCard>

            <GlassCard className="p-6">
              <h2 className="text-lg font-semibold mb-4">Resume</h2>
              <p className="text-sm text-muted-foreground mb-4">
                Download my full resume for a comprehensive overview of my experience, skills, and projects.
              </p>
              <Button asChild variant="outline">
                <Link href={PERSONAL.resumeUrl} target="_blank">
                  <Download className="h-4 w-4" /> Download Resume (PDF)
                </Link>
              </Button>
            </GlassCard>
          </div>
        </FadeUp>
      </div>
    </div>
  );
}

import { PERSONAL } from "@/data/personal";

export function JsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PERSONAL.name,
    jobTitle: PERSONAL.title,
    description: PERSONAL.description,
    url: "https://kaustubhbhargava.dev",
    sameAs: [PERSONAL.github, PERSONAL.linkedin],
    knowsAbout: [
      "Full Stack Development",
      "IoT Systems",
      "LLM Evaluation",
      "React",
      "Next.js",
      "Python",
      "Flask",
      "FastAPI",
      "TypeScript",
      "MongoDB",
      "PostgreSQL",
      "Docker",
      "PyQt5",
    ],
    worksFor: {
      "@type": "Organization",
      name: "Zenithra Tech (MapMyIndia)",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/<\/script>/gi, "<\\/script>"),
      }}
    />
  );
}

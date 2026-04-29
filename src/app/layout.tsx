import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Providers } from "@/components/providers";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import "./globals.css";
import { JsonLd } from "@/components/json-ld";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kaustubhbhargava.dev"),
  title: {
    default: "Kaustubh Bhargava | Full-Stack Developer",
    template: "%s | Kaustubh Bhargava",
  },
  description:
    "Full-stack developer building IoT manufacturing platforms, desktop debug tools, and LLM evaluation pipelines. Software Developer at Zenithra Tech (MapMyIndia).",
  keywords: [
    "Full Stack Developer",
    "Software Engineer",
    "React",
    "Next.js",
    "Python",
    "Flask",
    "FastAPI",
    "IoT",
    "LLM Evaluation",
    "TypeScript",
  ],
  authors: [{ name: "Kaustubh Bhargava" }],
  creator: "Kaustubh Bhargava",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Kaustubh Bhargava — Full-Stack Developer",
    description:
      "Building production systems that track devices, evaluate LLMs, and ship real products.",
    siteName: "Kaustubh Bhargava",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kaustubh Bhargava — Full-Stack Developer",
    description:
      "Building production systems that track devices, evaluate LLMs, and ship real products.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col antialiased">
        <Providers>
          <Navbar />
          <JsonLd />
          <main className="flex-1 pt-16">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}

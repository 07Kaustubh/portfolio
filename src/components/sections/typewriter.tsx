"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const roles = [
  "Production Systems",
  "IoT Platforms",
  "LLM Evaluation Tools",
  "Full-Stack Web Apps",
  "Desktop Debug Tools",
];

export function TypeWriter() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const timeout = isDeleting ? 40 : 80;

    if (!isDeleting && charIndex === currentRole.length) {
      setTimeout(() => setIsDeleting(true), 2000);
      return;
    }

    if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
      return;
    }

    const timer = setTimeout(() => {
      setCharIndex((prev) => prev + (isDeleting ? -1 : 1));
    }, timeout);

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, roleIndex]);

  return (
    <>
      <span className="text-accent" aria-hidden="true">
        {roles[roleIndex].slice(0, charIndex)}
        <motion.span
          animate={{ opacity: [1, 0] }}
          transition={{ duration: 0.5, repeat: Infinity, repeatType: "reverse" }}
          className="inline-block w-[3px] h-[1em] bg-accent ml-0.5 align-middle"
        />
      </span>
      <span className="sr-only">Production Systems, IoT Platforms, LLM Evaluation Tools, Full-Stack Web Apps, and Desktop Debug Tools</span>
    </>
  );
}

"use client";

import * as React from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { motion } from "motion/react";
import { ArrowRight, Sparkles, Trophy, Users } from "lucide-react";
import { Button } from "@/components/atoms/Button";
import { Badge } from "@/components/atoms/Badge";

// Lazy load 3D component to improve initial performance
const Trophy3D = dynamic(
  () => import("@/components/3d/Trophy3D").then((mod) => mod.Trophy3D),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center">
        <div className="h-32 w-32 animate-pulse rounded-full bg-gradient-to-br from-award-gold/30 to-helmo-orange/30" />
      </div>
    ),
  }
);

const stats = [
  { icon: Trophy, label: "Projets", value: "50+" },
  { icon: Users, label: "Votants", value: "500+" },
  { icon: Sparkles, label: "Helmoney", value: "10K" },
];

export function HeroSection() {
  return (
    <section
      className="relative min-h-[calc(100vh-4rem)] overflow-hidden bg-gradient-hero"
      aria-labelledby="hero-heading"
    >
      {/* Background decoration */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute -left-1/4 top-0 h-96 w-96 rounded-full bg-helmo-orange/10 blur-3xl" />
        <div className="absolute -right-1/4 bottom-0 h-96 w-96 rounded-full bg-neon-purple/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-32">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Text Content */}
          <motion.div
            className="text-center lg:text-left"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              <Badge variant="award" size="lg" className="mb-6">
                <Sparkles className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                Edition 2026
              </Badge>
            </motion.div>

            {/* Heading */}
            <h1
              id="hero-heading"
              className="text-balance font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
            >
              <span className="text-gradient-helmo">HELMo</span>
              <br />
              <span className="text-foreground">Entrepreneurship Award</span>
            </h1>

            {/* Description */}
            <motion.p
              className="mx-auto mt-6 max-w-xl text-pretty text-lg text-muted-foreground lg:mx-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              Decouvrez et votez pour les projets les plus innovants des
              etudiants et alumni de HELMo. Utilisez vos{" "}
              <strong className="text-primary">10 000 Helmoney</strong> pour
              soutenir vos favoris !
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Button
                variant="award"
                size="xl"
                rightIcon={<ArrowRight className="h-5 w-5" />}
                asChild
              >
                <Link href="/vote">Commencer a voter</Link>
              </Button>
              <Button variant="outline" size="xl" asChild>
                <Link href="/awards">Voir les projets</Link>
              </Button>
            </motion.div>

            {/* Stats */}
            <motion.div
              className="mt-12 flex justify-center gap-8 lg:justify-start"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className="text-center"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                >
                  <div className="flex items-center justify-center gap-1.5">
                    <stat.icon
                      className="h-4 w-4 text-primary"
                      aria-hidden="true"
                    />
                    <span className="text-2xl font-bold text-foreground">
                      {stat.value}
                    </span>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {stat.label}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* 3D Trophy */}
          <motion.div
            className="relative mx-auto aspect-square w-full max-w-md lg:max-w-none"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            <Trophy3D className="h-full w-full" />

            {/* Glow effect */}
            <div
              className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-gradient-to-br from-helmo-orange/20 via-transparent to-award-gold/20 blur-2xl"
              aria-hidden="true"
            />
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.5 }}
      >
        <motion.div
          className="flex flex-col items-center gap-2 text-muted-foreground"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <span className="text-xs uppercase tracking-widest">Defiler</span>
          <svg
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
}

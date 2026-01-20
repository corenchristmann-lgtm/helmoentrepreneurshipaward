"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Sparkles, Trophy, Users, Award } from "lucide-react";
import { Button } from "@/components/atoms/Button";
import { Badge } from "@/components/atoms/Badge";

const stats = [
  { icon: Trophy, label: "Projets", value: "50+" },
  { icon: Users, label: "Votants", value: "500+" },
  { icon: Sparkles, label: "Helmoney", value: "10K" },
];

export function HeroSection() {
  return (
    <section
      className="relative min-h-[80vh] overflow-hidden bg-gradient-hero"
      aria-labelledby="hero-heading"
    >
      {/* Background decoration - Mobile optimized */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute -left-1/4 top-0 h-64 w-64 rounded-full bg-helmo-orange/10 blur-3xl" />
        <div className="absolute -right-1/4 bottom-0 h-64 w-64 rounded-full bg-neon-purple/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-lg px-4 py-12">
        {/* Trophy Icon - Mobile friendly alternative to 3D */}
        <motion.div
          className="mb-8 flex justify-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="relative">
            <div className="flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-award-gold to-helmo-orange shadow-2xl">
              <Award className="h-14 w-14 text-white" aria-hidden="true" />
            </div>
            {/* Glow effect */}
            <div className="absolute inset-0 -z-10 rounded-full bg-award-gold/30 blur-xl" />
          </div>
        </motion.div>

        {/* Text Content - Mobile centered */}
        <motion.div
          className="text-center"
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
            <Badge variant="award" size="lg" className="mb-4">
              <Sparkles className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
              Edition 2026
            </Badge>
          </motion.div>

          {/* Heading - Mobile sized */}
          <h1
            id="hero-heading"
            className="text-balance font-display text-3xl font-bold tracking-tight"
          >
            <span className="text-gradient-helmo">HELMo</span>
            <br />
            <span className="text-foreground">Entrepreneurship Award</span>
          </h1>

          {/* Description - Mobile optimized */}
          <motion.p
            className="mx-auto mt-4 max-w-xs text-pretty text-base text-muted-foreground"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Votez pour vos projets preferes avec vos{" "}
            <strong className="text-primary">10 000 Helmoney</strong> !
          </motion.p>

          {/* CTA Buttons - Mobile stack */}
          <motion.div
            className="mt-6 flex flex-col gap-3"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Button
              variant="award"
              size="lg"
              fullWidth
              rightIcon={<ArrowRight className="h-5 w-5" />}
              asChild
            >
              <Link href="/vote">Commencer a voter</Link>
            </Button>
            <Button variant="outline" size="lg" fullWidth asChild>
              <Link href="/awards">Voir les projets</Link>
            </Button>
          </motion.div>

          {/* Stats - Mobile row */}
          <motion.div
            className="mt-8 flex justify-center gap-6"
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
                <div className="flex items-center justify-center gap-1">
                  <stat.icon
                    className="h-4 w-4 text-primary"
                    aria-hidden="true"
                  />
                  <span className="text-xl font-bold text-foreground">
                    {stat.value}
                  </span>
                </div>
                <span className="text-xs text-muted-foreground">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-4 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.5 }}
      >
        <motion.div
          className="flex flex-col items-center gap-1 text-muted-foreground"
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <span className="text-xs uppercase tracking-widest">Defiler</span>
          <svg
            className="h-4 w-4"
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

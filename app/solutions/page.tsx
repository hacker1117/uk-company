"use client";

import Link from "next/link";
import { useI18n } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Lightbulb,
  Settings,
  GraduationCap,
  DollarSign,
  Shield,
  CheckCircle2,
} from "lucide-react";

export default function Solutions() {
  const { t } = useI18n();

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-primary/5 to-background py-20 sm:py-28">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl">
              {t.solutions.title}
            </h1>
            <p className="text-lg text-muted-foreground sm:text-xl">
              {t.solutions.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 sm:py-32">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
              {t.solutions.services.title}
            </h2>
          </div>
          <div className="grid gap-8 md:grid-cols-3 max-w-6xl mx-auto">
            {/* Strategic Planning */}
            <div className="rounded-2xl border bg-card p-8 shadow-sm transition-all hover:shadow-md">
              <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-lg bg-primary/10">
                <Lightbulb className="h-7 w-7 text-primary" />
              </div>
              <h3 className="mb-3 text-xl font-bold">
                {t.solutions.services.strategy.title}
              </h3>
              <p className="text-muted-foreground">
                {t.solutions.services.strategy.description}
              </p>
              <ul className="mt-6 space-y-2">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">
                    AI Readiness Assessment
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">
                    Digital Transformation Roadmap
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">
                    ROI Analysis & Planning
                  </span>
                </li>
              </ul>
            </div>

            {/* Model Customization */}
            <div className="rounded-2xl border bg-card p-8 shadow-sm transition-all hover:shadow-md">
              <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-lg bg-primary/10">
                <Settings className="h-7 w-7 text-primary" />
              </div>
              <h3 className="mb-3 text-xl font-bold">
                {t.solutions.services.custom.title}
              </h3>
              <p className="text-muted-foreground">
                {t.solutions.services.custom.description}
              </p>
              <ul className="mt-6 space-y-2">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">
                    Custom AI Model Development
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">
                    Integration with Existing Systems
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">
                    Performance Optimization
                  </span>
                </li>
              </ul>
            </div>

            {/* Employee Training */}
            <div className="rounded-2xl border bg-card p-8 shadow-sm transition-all hover:shadow-md">
              <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-lg bg-primary/10">
                <GraduationCap className="h-7 w-7 text-primary" />
              </div>
              <h3 className="mb-3 text-xl font-bold">
                {t.solutions.services.training.title}
              </h3>
              <p className="text-muted-foreground">
                {t.solutions.services.training.description}
              </p>
              <ul className="mt-6 space-y-2">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">
                    AI Literacy Workshops
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">
                    Hands-on Technical Training
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">
                    Ongoing Support & Guidance
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Advantages Section */}
      <section className="bg-muted/50 py-24 sm:py-32">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
              {t.solutions.advantages.title}
            </h2>
          </div>
          <div className="grid gap-8 md:grid-cols-2 max-w-4xl mx-auto">
            {/* Cost Reduction */}
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <DollarSign className="h-6 w-6 text-primary" />
                </div>
              </div>
              <div>
                <h3 className="mb-2 text-xl font-bold">
                  {t.solutions.advantages.cost.title}
                </h3>
                <p className="text-muted-foreground">
                  {t.solutions.advantages.cost.description}
                </p>
              </div>
            </div>

            {/* Data Security */}
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
              </div>
              <div>
                <h3 className="mb-2 text-xl font-bold">
                  {t.solutions.advantages.security.title}
                </h3>
                <p className="text-muted-foreground">
                  {t.solutions.advantages.security.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 sm:py-32">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center rounded-2xl border bg-card p-12 shadow-sm">
            <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Ready to Start Your AI Journey?
            </h2>
            <p className="mb-8 text-lg text-muted-foreground">
              Schedule a consultation to discuss your specific needs
            </p>
            <Link href="/contact">
              <Button size="lg">
                {t.solutions.cta}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

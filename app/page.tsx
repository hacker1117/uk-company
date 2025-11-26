"use client";

import Link from "next/link";
import { useI18n } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Users, Target, TrendingUp } from "lucide-react";

export default function Home() {
  const { t } = useI18n();

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 via-background to-background">
        <div className="absolute inset-0 bg-grid-pattern opacity-5" />
        <div className="container relative mx-auto px-4 py-24 sm:py-32">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-8 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm text-primary">
              <Sparkles className="h-4 w-4" />
              <span className="font-medium">AI-Powered Solutions</span>
            </div>
            <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              {t.home.hero.title}
            </h1>
            <p className="mb-8 text-lg text-muted-foreground sm:text-xl">
              {t.home.hero.subtitle}
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Link href="/contact">
                <Button size="lg" className="w-full sm:w-auto">
                  {t.home.hero.ctaConsult}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/products">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto"
                >
                  {t.home.hero.ctaTry}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Business Model Section */}
      <section className="py-24 sm:py-32">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
              {t.home.business.title}
            </h2>
          </div>
          <div className="grid gap-8 md:grid-cols-2 max-w-5xl mx-auto">
            {/* AI Consulting */}
            <div className="relative overflow-hidden rounded-2xl border bg-card p-8 shadow-sm transition-all hover:shadow-md">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-3 text-2xl font-bold">
                {t.home.business.consulting.title}
              </h3>
              <p className="text-muted-foreground">
                {t.home.business.consulting.description}
              </p>
              <Link
                href="/solutions"
                className="mt-6 inline-flex items-center text-sm font-medium text-primary hover:underline"
              >
                Learn more
                <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </div>

            {/* SaaS Tools */}
            <div className="relative overflow-hidden rounded-2xl border bg-card p-8 shadow-sm transition-all hover:shadow-md">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <TrendingUp className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-3 text-2xl font-bold">
                {t.home.business.saas.title}
              </h3>
              <p className="text-muted-foreground">
                {t.home.business.saas.description}
              </p>
              <Link
                href="/products"
                className="mt-6 inline-flex items-center text-sm font-medium text-primary hover:underline"
              >
                Explore products
                <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="bg-muted/50 py-24 sm:py-32">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
              {t.home.trust.title}
            </h2>
          </div>
          <div className="grid gap-8 md:grid-cols-3 max-w-5xl mx-auto">
            {/* Expertise */}
            <div className="text-center">
              <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <Target className="h-8 w-8 text-primary" />
              </div>
              <h3 className="mb-2 text-xl font-bold">
                {t.home.trust.expertise.title}
              </h3>
              <p className="text-muted-foreground">
                {t.home.trust.expertise.description}
              </p>
            </div>

            {/* Innovation */}
            <div className="text-center">
              <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <Sparkles className="h-8 w-8 text-primary" />
              </div>
              <h3 className="mb-2 text-xl font-bold">
                {t.home.trust.innovation.title}
              </h3>
              <p className="text-muted-foreground">
                {t.home.trust.innovation.description}
              </p>
            </div>

            {/* Practical */}
            <div className="text-center">
              <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <TrendingUp className="h-8 w-8 text-primary" />
              </div>
              <h3 className="mb-2 text-xl font-bold">
                {t.home.trust.practical.title}
              </h3>
              <p className="text-muted-foreground">
                {t.home.trust.practical.description}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 sm:py-32">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center rounded-2xl border bg-card p-12 shadow-sm">
            <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Ready to Transform Your Business?
            </h2>
            <p className="mb-8 text-lg text-muted-foreground">
              Get in touch with us to discuss your AI transformation journey
            </p>
            <Link href="/contact">
              <Button size="lg">
                {t.home.hero.ctaConsult}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

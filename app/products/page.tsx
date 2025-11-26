"use client";

import { useState } from "react";
import { useI18n } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import {
  Zap,
  Brain,
  Layers,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

export default function Products() {
  const { t } = useI18n();
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setEmail("");
      setSubmitted(false);
    }, 3000);
  };

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-primary/5 to-background py-20 sm:py-28">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl">
              {t.products.title}
            </h1>
            <p className="text-lg text-muted-foreground sm:text-xl">
              {t.products.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 sm:py-32">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
              {t.products.features.title}
            </h2>
          </div>
          <div className="grid gap-8 md:grid-cols-3 max-w-6xl mx-auto">
            {/* Workflow Automation */}
            <div className="rounded-2xl border bg-card p-8 shadow-sm transition-all hover:shadow-md">
              <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-lg bg-primary/10">
                <Zap className="h-7 w-7 text-primary" />
              </div>
              <h3 className="mb-3 text-xl font-bold">
                {t.products.features.automation.title}
              </h3>
              <p className="text-muted-foreground mb-6">
                {t.products.features.automation.description}
              </p>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">
                    Automated task scheduling
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">
                    Smart workflow triggers
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">
                    Bulk operations support
                  </span>
                </li>
              </ul>
            </div>

            {/* Intelligent Assistance */}
            <div className="rounded-2xl border bg-card p-8 shadow-sm transition-all hover:shadow-md">
              <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-lg bg-primary/10">
                <Brain className="h-7 w-7 text-primary" />
              </div>
              <h3 className="mb-3 text-xl font-bold">
                {t.products.features.intelligence.title}
              </h3>
              <p className="text-muted-foreground mb-6">
                {t.products.features.intelligence.description}
              </p>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">
                    Contextual suggestions
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">
                    Predictive analytics
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">
                    Natural language interface
                  </span>
                </li>
              </ul>
            </div>

            {/* Seamless Integration */}
            <div className="rounded-2xl border bg-card p-8 shadow-sm transition-all hover:shadow-md">
              <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-lg bg-primary/10">
                <Layers className="h-7 w-7 text-primary" />
              </div>
              <h3 className="mb-3 text-xl font-bold">
                {t.products.features.integration.title}
              </h3>
              <p className="text-muted-foreground mb-6">
                {t.products.features.integration.description}
              </p>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">
                    REST API & webhooks
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">
                    Popular app integrations
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">
                    Custom connectors
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Waitlist Section */}
      <section className="bg-muted/50 py-24 sm:py-32">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl">
            <div className="rounded-2xl border bg-card p-8 sm:p-12 shadow-sm text-center">
              <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
                {t.products.waitlist.title}
              </h2>
              <p className="mb-8 text-lg text-muted-foreground">
                {t.products.waitlist.description}
              </p>
              {submitted ? (
                <div className="flex items-center justify-center gap-2 text-primary">
                  <CheckCircle2 className="h-5 w-5" />
                  <span className="font-medium">
                    Thanks for joining! We&apos;ll be in touch soon.
                  </span>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
                >
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t.products.waitlist.placeholder}
                    required
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  />
                  <Button type="submit" className="whitespace-nowrap">
                    {t.products.waitlist.button}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </form>
              )}
              <p className="mt-6 text-xs text-muted-foreground">
                We respect your privacy. No spam, unsubscribe anytime.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="py-24 sm:py-32">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
              Perfect for Teams Who Value Time
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From startups to enterprises, our tools help teams work smarter
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto">
            {[
              "Marketing Teams",
              "Sales Operations",
              "Customer Support",
              "Product Teams",
            ].map((team) => (
              <div
                key={team}
                className="rounded-lg border bg-card p-6 text-center shadow-sm hover:shadow-md transition-all"
              >
                <h3 className="font-semibold">{team}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

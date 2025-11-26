"use client";

import { useI18n } from "@/lib/i18n";
import { Target, Users, Award, Lightbulb, Rocket, Heart } from "lucide-react";

export default function About() {
  const { t } = useI18n();

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-primary/5 to-background py-20 sm:py-28">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl">
              {t.about.title}
            </h1>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-24 sm:py-32">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            <div className="text-center mb-12">
              <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <Target className="h-8 w-8 text-primary" />
              </div>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-6">
                {t.about.vision.title}
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {t.about.vision.description}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="bg-muted/50 py-24 sm:py-32">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            <div className="text-center mb-12">
              <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-6">
                {t.about.team.title}
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {t.about.team.description}
              </p>
            </div>

            {/* Team Highlights */}
            <div className="grid gap-6 md:grid-cols-3 mt-16">
              <div className="rounded-lg border bg-card p-6 text-center shadow-sm">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <Award className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">10+ Years</h3>
                <p className="text-sm text-muted-foreground">
                  Combined industry experience
                </p>
              </div>
              <div className="rounded-lg border bg-card p-6 text-center shadow-sm">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <Rocket className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">50+ Projects</h3>
                <p className="text-sm text-muted-foreground">
                  Successfully delivered
                </p>
              </div>
              <div className="rounded-lg border bg-card p-6 text-center shadow-sm">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <Heart className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">100% Client</h3>
                <p className="text-sm text-muted-foreground">
                  Satisfaction rate
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 sm:py-32">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-6">
                {t.about.values.title}
              </h2>
            </div>
            <div className="grid gap-8 md:grid-cols-3">
              {/* Innovation */}
              <div className="text-center">
                <div className="mb-6 inline-flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
                  <Lightbulb className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-3">
                  {t.about.values.innovation}
                </h3>
                <p className="text-muted-foreground">
                  We embrace cutting-edge technology and creative thinking to
                  solve complex challenges
                </p>
              </div>

              {/* Pragmatic */}
              <div className="text-center">
                <div className="mb-6 inline-flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
                  <Target className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-3">
                  {t.about.values.pragmatic}
                </h3>
                <p className="text-muted-foreground">
                  We focus on practical solutions that deliver real business
                  value and measurable results
                </p>
              </div>

              {/* Excellence */}
              <div className="text-center">
                <div className="mb-6 inline-flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
                  <Award className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-3">
                  {t.about.values.excellence}
                </h3>
                <p className="text-muted-foreground">
                  We maintain the highest standards in everything we do, from
                  code quality to client service
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="bg-primary/5 py-24 sm:py-32">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-6">
              Our Mission
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              To democratize AI technology and make it accessible to businesses
              of all sizes, enabling them to compete and thrive in the digital
              age.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Clock, Headphones, MailCheck, Send, ShieldCheck } from 'lucide-react';
import { PageSeo } from '@/components/seo/PageSeo';
import PublicWorkflowNav from '@/components/public/PublicWorkflowNav';
import GlobalFooter from '@/components/GlobalFooter';
import { QuickSendPlacementForm } from '@/components/landing/QuickSendPlacementForm';
import { PlacementLiveTestEmbed } from '@/components/placement/PlacementLiveTestEmbed';
import { PlacementReportExample } from '@/components/placement/PlacementReportExample';
import { PlacementTestDetails } from '@/components/placement/PlacementTestDetails';
import { PLACEMENT_TEST_JSON_LD, PLACEMENT_TEST_RELATED_LINKS, PLACEMENT_TEST_SEO } from '@/constants/placementTestSeo';

const HERO_TRUST_SIGNALS = [
  { icon: ShieldCheck, label: 'No account or card required' },
  { icon: Clock, label: 'Adaptive 63-72 questions (20-30 min)' },
  { icon: Headphones, label: 'Includes audio listening & speaking' },
  { icon: MailCheck, label: 'Full CEFR report sent to your email' },
];

const AFTER_SEND_STEPS = [
  {
    step: '1',
    title: 'Share one link in 15 seconds',
    description: 'Send the unique link by email, WhatsApp, or Messenger. Your student opens it on phone or laptop with no signup.',
  },
  {
    step: '2',
    title: 'Student completes the adaptive diagnostic',
    description: 'Questions adjust across A1-C2 in grammar, vocabulary, workplace reading, audio listening, speaking, and coaching goals.',
  },
  {
    step: '3',
    title: 'Review the report, then plan lesson one',
    description: 'Open your emailed report for skill results and AI analysis. Then request 3 lesson proposals and a learning path, ready for your review.',
  },
];

const PlacementTestPage: React.FC = () => (
  <div className="min-h-screen bg-background">
    <PageSeo
      title={PLACEMENT_TEST_SEO.title}
      description={PLACEMENT_TEST_SEO.description}
      path={PLACEMENT_TEST_SEO.path}
      jsonLd={PLACEMENT_TEST_JSON_LD}
    />
    <PublicWorkflowNav />
    <main>
      <section id="placement-send" className="scroll-mt-24 border-b border-border bg-gradient-to-b from-primary/5 via-background to-background px-4 py-10 sm:py-14">
        <div className="mx-auto grid max-w-6xl items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-6 lg:col-span-6">
            <div className="space-y-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                <Send className="h-3.5 w-3.5" />Free AI Placement Test for 1:1 Adult Tutors
              </span>
              <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-5xl sm:leading-[1.1]">
                Send a real CEFR placement test before lesson one.
              </h1>
              <p className="text-base leading-7 text-muted-foreground">
                Enter your student's name and your email. Share the link on WhatsApp or by email, and review their skill results and AI analysis when they finish. Then generate 3 lesson proposals and a learning path from the report.
              </p>
            </div>

            <div className="rounded-3xl border border-primary/20 bg-card p-5 shadow-md sm:p-6">
              <div className="mb-4 flex items-center justify-between gap-2">
                <h2 className="text-base font-semibold text-foreground">Send placement test to your student</h2>
                <span className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground">Free · 7-day link</span>
              </div>
              <QuickSendPlacementForm showTryFullTest />
            </div>

            <ul className="grid gap-2.5 sm:grid-cols-2" aria-label="Placement test highlights">
              {HERO_TRUST_SIGNALS.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-2 text-xs font-medium text-muted-foreground sm:text-sm">
                  <Icon className="h-4 w-4 shrink-0 text-primary" />
                  <span>{label}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <PlacementLiveTestEmbed />
          </div>
        </div>
      </section>

      <section className="px-4 py-12 sm:py-16" aria-labelledby="placement-workflow-heading">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">How it works</p>
            <h2 id="placement-workflow-heading" className="mt-2 text-2xl font-bold text-foreground sm:text-3xl">
              From first inquiry to a ready lesson 1 plan
            </h2>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {AFTER_SEND_STEPS.map((item) => (
              <article key={item.step} className="rounded-2xl border border-border bg-card p-5">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                  {item.step}
                </div>
                <h3 className="mt-4 text-base font-semibold text-foreground">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.description}</p>
              </article>
            ))}
          </div>
          <p className="mt-6 flex items-center gap-2 text-xs text-muted-foreground">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
            Already have an Edooqoo account? Send tests from any student profile or claim any completed report in one click.
          </p>
        </div>
      </section>
      <PlacementReportExample />
      <PlacementTestDetails />
      <section className="border-t border-border px-4 py-12" aria-labelledby="placement-related-heading">
        <div className="mx-auto max-w-6xl">
          <h2 id="placement-related-heading" className="text-xl font-bold text-foreground sm:text-2xl">
            Keep reading about placement and level checks
          </h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {PLACEMENT_TEST_RELATED_LINKS.map((item) => (
              <li key={item.href}>
                {item.spa ? (
                  <Link to={item.href} className="group flex h-full flex-col rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/40">
                    <span className="flex items-center gap-1 text-sm font-semibold text-foreground group-hover:text-primary">{item.label}<ArrowRight className="h-3.5 w-3.5" /></span>
                    <span className="mt-1 text-sm leading-6 text-muted-foreground">{item.note}</span>
                  </Link>
                ) : (
                  <a href={item.href} className="group flex h-full flex-col rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/40">
                    <span className="flex items-center gap-1 text-sm font-semibold text-foreground group-hover:text-primary">{item.label}<ArrowRight className="h-3.5 w-3.5" /></span>
                    <span className="mt-1 text-sm leading-6 text-muted-foreground">{item.note}</span>
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
    <GlobalFooter />
  </div>
);

export default PlacementTestPage;
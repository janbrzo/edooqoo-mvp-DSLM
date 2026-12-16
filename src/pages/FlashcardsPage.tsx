import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, Clock, Layers, Link2, ShieldCheck, Sparkles } from 'lucide-react';
import { PageSeo } from '@/components/seo/PageSeo';
import PublicWorkflowNav from '@/components/public/PublicWorkflowNav';
import GlobalFooter from '@/components/GlobalFooter';
import FlashcardLivePreview from '@/components/features/FlashcardLivePreview';
import { QuickSendFlashcardsForm } from '@/components/landing/QuickSendFlashcardsForm';
import { PublicFlashcardsDetails } from '@/components/flashcards/PublicFlashcardsDetails';
import { FLASHCARDS_RELATED_LINKS } from '@/constants/flashcardsPageContent';
import { FLASHCARDS_JSON_LD, FLASHCARDS_SEO } from '@/constants/flashcardsSeo';
import type { PublicFlashcardSet } from '@/lib/flashcards/publicFlashcardsApi';

const HERO_TRUST_SIGNALS = [
  { icon: ShieldCheck, label: 'No account or card required' },
  { icon: Layers, label: 'Up to 12 words or phrases per set' },
  { icon: Link2, label: 'Study link copied automatically' },
  { icon: Clock, label: 'Link works for 30 days' },
];

const relatedCard = 'group flex h-full flex-col rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/40';

/** No-account flashcard generator: the word box on one half, the clickable set on the other. */
const FlashcardsPage: React.FC = () => {
  const location = useLocation();
  const [generated, setGenerated] = useState<PublicFlashcardSet | null>(null);

  return (
    <div className="min-h-screen bg-background">
      <PageSeo title={FLASHCARDS_SEO.title} description={FLASHCARDS_SEO.description} path={FLASHCARDS_SEO.path} jsonLd={FLASHCARDS_JSON_LD} />
      <PublicWorkflowNav />
      <main>
        <section id="flashcards-generator" className="scroll-mt-24 border-b border-border bg-gradient-to-b from-primary/5 via-background to-background px-4 py-10 sm:py-14">
          <div className="mx-auto grid max-w-6xl items-start gap-8 lg:grid-cols-2 lg:gap-10">
            <div className="min-w-0 space-y-6">
              <div className="space-y-4">
                <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                  <Sparkles aria-hidden="true" className="h-3.5 w-3.5" />Free flashcard maker for 1:1 English tutors
                </span>
                <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-5xl sm:leading-[1.1]">
                  Turn lesson vocabulary into flashcards your student can study today.
                </h1>
                <p className="text-base leading-7 text-muted-foreground">
                  Paste the words from your lesson. Each one becomes a card with a definition, an example sentence and a CEFR label. Try the set on this page, then share the study link.
                </p>
              </div>

              <div className="rounded-3xl border border-primary/20 bg-card p-5 shadow-md sm:p-6">
                <div className="mb-4 flex items-center justify-between gap-2">
                  <h2 className="text-base font-semibold text-foreground">Make a flashcard set for your student</h2>
                  <span className="shrink-0 rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground">Free · 30-day link</span>
                </div>
                <QuickSendFlashcardsForm initialSet={generated} onGenerated={setGenerated} onReset={() => setGenerated(null)} />
              </div>

              {generated ? (
                <p data-testid="flashcards-account-bridge" className="rounded-2xl border border-border bg-muted/40 p-4 text-sm leading-6 text-muted-foreground">
                  This link keeps practice in your student's browser. In a tutor account the set is saved with the student, and you see which cards they remembered before the next lesson.{' '}
                  <Link to="/signup" state={{ from: location.pathname + location.search }} className="font-medium text-primary underline-offset-4 hover:underline">
                    Keep your sets in an account
                  </Link>
                </p>
              ) : (
                <ul className="grid gap-2.5 sm:grid-cols-2" aria-label="Flashcard maker highlights">
                  {HERO_TRUST_SIGNALS.map(({ icon: Icon, label }) => (
                    <li key={label} className="flex items-center gap-2 text-xs font-medium text-muted-foreground sm:text-sm">
                      <Icon aria-hidden="true" className="h-4 w-4 shrink-0 text-primary" />
                      <span>{label}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="min-w-0 lg:sticky lg:top-24">
              <FlashcardLivePreview
                cards={generated?.cards}
                label={generated ? 'Your flashcard set' : undefined}
                title={generated ? 'Vocabulary from your lesson' : undefined}
                notice={generated ? 'Practice preview. Ratings here are not saved.' : 'Example set. Generate your own to replace it. Ratings here are not saved.'}
              />
            </div>
          </div>
        </section>

        <PublicFlashcardsDetails />

        <section className="border-t border-border px-4 py-12" aria-labelledby="flashcards-related-heading">
          <div className="mx-auto max-w-6xl">
            <h2 id="flashcards-related-heading" className="text-xl font-bold text-foreground sm:text-2xl">Keep reading about vocabulary practice</h2>
            <ul className="mt-6 grid gap-4 md:grid-cols-3">
              {FLASHCARDS_RELATED_LINKS.map(item => {
                const body = (
                  <>
                    <span className="flex items-center gap-1 text-sm font-semibold text-foreground group-hover:text-primary">{item.label}<ArrowRight aria-hidden="true" className="h-3.5 w-3.5" /></span>
                    <span className="mt-1 text-sm leading-6 text-muted-foreground">{item.note}</span>
                  </>
                );
                return (
                  <li key={item.href}>
                    {item.spa ? <Link to={item.href} className={relatedCard}>{body}</Link> : <a href={item.href} className={relatedCard}>{body}</a>}
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      </main>
      <GlobalFooter />
    </div>
  );
};

export default FlashcardsPage;

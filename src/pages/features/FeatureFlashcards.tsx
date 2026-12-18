import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import FeaturePageLayout from '@/components/features/FeaturePageLayout';
import FlashcardLivePreview from '@/components/features/FlashcardLivePreview';
import { QuickSendFlashcardsForm } from '@/components/landing/QuickSendFlashcardsForm';
import type { PublicFlashcardSet } from '@/lib/flashcards/publicFlashcardsApi';
import { Button } from '@/components/ui/button';
import FeatureBenefits from '@/components/features/FeatureBenefits';
import FlashcardAccountWorkflowSteps from '@/components/features/FlashcardAccountWorkflowSteps';
import FlashcardComparisonMatrix from '@/components/features/FlashcardComparisonMatrix';
import FeatureReferenceLink from '@/components/features/FeatureReferenceLink';
import FeatureFAQ from '@/components/features/FeatureFAQ';
import FeatureCTA from '@/components/features/FeatureCTA';
import DSLMBadge from '@/components/features/DSLMBadge';
import RelatedFeatures from '@/components/features/RelatedFeatures';
import FeatureWorkflowMap from '@/components/features/FeatureWorkflowMap';
import { ArrowRight, Brain, Check, Layers, Repeat, Zap, Link2 } from 'lucide-react';
import { FEATURE_FLASHCARDS_JSON_LD, FEATURE_FLASHCARDS_SEO } from '@/constants/featureFlashcardsSeo';

const ForgettingCurveDiagram = () => (
  <div className="max-w-lg mx-auto">
    <svg viewBox="0 0 400 180" className="w-full">
      <text x="10" y="15" className="fill-foreground text-[10px] font-medium">Memory Retention</text>
      {/* Axes */}
      <line x1="40" y1="20" x2="40" y2="160" stroke="hsl(var(--border))" strokeWidth="1" />
      <line x1="40" y1="160" x2="390" y2="160" stroke="hsl(var(--border))" strokeWidth="1" />
      {/* Without review: steep decline */}
      <path d="M40,30 Q100,90 180,140 Q250,155 390,158" fill="none" stroke="hsl(var(--destructive))" strokeWidth="2" strokeDasharray="4" />
      <text x="300" y="150" className="fill-destructive text-[9px]">Without review</text>
      {/* With SM-2: sawtooth pattern */}
      <path d="M40,30 L80,70 L80,35 L130,75 L130,38 L200,72 L200,40 L290,68 L290,42 L390,58" fill="none" stroke="hsl(var(--primary))" strokeWidth="2" />
      <text x="300" y="50" className="fill-primary text-[9px] font-medium">With SM-2</text>
      {/* Labels */}
      <text x="40" y="175" className="fill-muted-foreground text-[8px]">Day 1</text>
      <text x="200" y="175" className="fill-muted-foreground text-[8px]">Day 14</text>
      <text x="370" y="175" className="fill-muted-foreground text-[8px]">Day 60</text>
    </svg>
  </div>
);

const benefits = [
  { icon: Brain, title: 'SM-2 scheduling logic', description: 'Spaced-repetition scheduling based on SM-2 logic. Cards the student struggles with appear more often.' },
  { icon: Repeat, title: 'Auto-generated from worksheets', description: 'One click creates a flashcard set from any worksheet. Vocabulary, key phrases, grammar patterns: extracted automatically.' },
  { icon: Link2, title: 'Word-level skill context', description: 'Each word/card can act as a vocabulary nano-skill context item while SM-2 progress records retention behavior.' },
  { icon: Zap, title: 'Student Hub access', description: 'Students study through their Hub: no app needed. Share via link. Track progress in real-time.' },
];

const faqItems = [
  { question: 'What is the SM-2 algorithm?', answer: 'SM-2 (SuperMemo 2) is a spaced repetition algorithm developed by Piotr Wozniak. It schedules review intervals from the student\'s previous performance: easier cards appear less frequently, and harder cards appear more often.' },
  { question: 'Can I create flashcards manually?', answer: 'Yes. While auto-generation from worksheets is the fastest method, you can also create cards manually. Set the front text, back text, example sentence, and CEFR level for each card.' },
  { question: 'Do students need an account?', answer: 'No. Students access flashcards through a shared link or their Student Hub. Access is email-based: no registration, no password, no app to install.' },
  { question: 'Can flashcards be bidirectional?', answer: 'Yes. You can enable bidirectional mode so students practice both directions: English → translation and translation → English. Each direction is tracked separately in the SM-2 algorithm.' },
  { question: 'How do flashcards connect to DSLM?', answer: 'Each flashcard is a word/card-level vocabulary item. Student reviews store per-card SM-2 retention progress, which can support vocabulary continuity in future prep. Teacher review remains part of the lesson decision.' },
];

const FeatureFlashcards: React.FC = () => {
  const location = useLocation();
  const [generated, setGenerated] = useState<PublicFlashcardSet | null>(null);
  return (
  <FeaturePageLayout
    title={FEATURE_FLASHCARDS_SEO.title}
    metaDescription={FEATURE_FLASHCARDS_SEO.description}
    path={FEATURE_FLASHCARDS_SEO.path}
    jsonLd={FEATURE_FLASHCARDS_JSON_LD}
  >
    <section aria-labelledby="account-flashcards-heading" className="border-b border-border px-4 py-8 md:py-10">
      <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="min-w-0 space-y-6 lg:col-span-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            <Layers aria-hidden="true" className="h-3.5 w-3.5" />For adult 1:1 English tutors
          </span>
          <div className="space-y-4">
            <h1 id="account-flashcards-heading" className="text-3xl font-bold leading-tight text-foreground md:text-5xl">
              English flashcards from your lesson vocabulary
            </h1>
            <p className="text-lg leading-relaxed text-muted-foreground">
              Turn the words and phrases from a lesson into a set your adult learner practises between sessions. You review and edit every card, share one link, and see each card's review history before the next lesson.
            </p>
          </div>
          <div className="space-y-3">
            <Button asChild size="lg" className="h-auto min-h-11 w-full whitespace-normal rounded-full px-5 py-3 text-center sm:w-auto">
              <Link to="/signup" state={{ from: location.pathname + location.search }}>
                Start Free Trial with Flashcards<ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </Button>
            <p className="text-xs text-muted-foreground">No credit card required. You decide which vocabulary goes into each set.</p>
            <p className="text-sm text-muted-foreground">
              Want one set right now?{' '}
              <Link to="/flashcards" className="font-medium text-primary underline-offset-4 hover:underline">Make a free set without an account</Link>
            </p>
          </div>
          <ul className="grid gap-3 border-t border-border pt-5 text-sm text-foreground sm:grid-cols-2">
            {[
              'Sets from worksheet vocabulary or your own entries',
              'Editable terms, meanings and example sentences',
              'One study link, with optional practice in both directions',
              'SM-2 scheduling for each card',
            ].map(item => (
              <li key={item} className="flex items-start gap-2">
                <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="min-w-0 rounded-3xl border border-border bg-card p-5 shadow-sm md:p-6 lg:col-span-6">
          <div className="mb-4 max-h-[240px] overflow-y-auto border-b border-border pb-4">
            <h2 className="mb-2 text-sm font-semibold text-foreground">Use your own words</h2>
            <QuickSendFlashcardsForm compact initialSet={generated} onGenerated={setGenerated} onReset={() => setGenerated(null)} />
          </div>
          <FlashcardLivePreview
            variant="embedded"
            className="min-h-0 p-0 md:p-0"
            cards={generated?.cards}
            label={generated ? 'Your flashcard set' : undefined}
            title={generated ? 'Vocabulary from your lesson' : undefined}
            notice={generated ? 'Practice preview. Ratings here are not saved.' : undefined}
          />
        </div>
      </div>
    </section>

    <FlashcardAccountWorkflowSteps />
    <FlashcardComparisonMatrix />
    <FeatureWorkflowMap activeKey="flashcards" />
    <DSLMBadge feature="Flashcards" description="Flashcard work supplies word/card-level vocabulary retention context. It supports future prep without replacing teacher review." />

    {/* Retention context */}
    <section className="py-16 bg-background">
      <div className="max-w-3xl mx-auto px-4">
        <h2 className="text-2xl font-bold text-foreground mb-2 text-center">What flashcards add to the learning loop</h2>
        <p className="text-sm text-muted-foreground text-center mb-8">
          A broad vocabulary goal becomes concrete when each word or phrase is tracked as a card-level item. SM-2 progress then shows which vocabulary needs more exposure between lessons.
        </p>
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            ['Word/card item', 'A card represents a concrete vocabulary item, phrase, or expression.'],
            ['Retention progress', 'Reviews update due dates, quality rating, response time, and mistake counts.'],
            ['Prep context', 'The next lesson can keep vocabulary continuity visible for teacher review.'],
          ].map(([title, description]) => (
            <div key={title} className="rounded-xl border border-border bg-card p-5">
              <h3 className="font-semibold text-foreground">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <FeatureBenefits benefits={benefits} />
    <FeatureFAQ items={faqItems} />
    <FeatureReferenceLink
      href="/spaced-repetition-flashcards-esl.html"
      title="Full guide: spaced repetition flashcards for ESL students"
      description="How spaced repetition supports vocabulary retention for adult learners, and how to use flashcards between 1:1 lessons."
    />
    <FeatureCTA headline="Build vocabulary continuity between lessons" subheadline="Auto-generate flashcards from your worksheets and use review signals for future prep. Start free." />
    <RelatedFeatures currentPath="/features/flashcards" />
  </FeaturePageLayout>
  );
};

export default FeatureFlashcards;

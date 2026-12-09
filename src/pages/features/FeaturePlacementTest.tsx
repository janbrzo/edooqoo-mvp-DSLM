import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import FeaturePageLayout from '@/components/features/FeaturePageLayout';
import FeatureBenefits from '@/components/features/FeatureBenefits';
import PlacementAccountWorkflowSteps from '@/components/features/PlacementAccountWorkflowSteps';
import PlacementComparisonMatrix from '@/components/features/PlacementComparisonMatrix';
import FeatureFAQ from '@/components/features/FeatureFAQ';
import FeatureCTA from '@/components/features/FeatureCTA';
import DSLMBadge from '@/components/features/DSLMBadge';
import RelatedFeatures from '@/components/features/RelatedFeatures';
import FeatureWorkflowMap from '@/components/features/FeatureWorkflowMap';
import FeatureReferenceLink from '@/components/features/FeatureReferenceLink';
import { QuickSendPlacementForm } from '@/components/landing/QuickSendPlacementForm';
import { ArrowRight, Check, ClipboardCheck, Brain, Route, Mic, Send } from 'lucide-react';
import { PlacementLiveTestEmbed } from '@/components/placement/PlacementLiveTestEmbed';
import { Button } from '@/components/ui/button';
import { FEATURE_PLACEMENT_TEST_JSON_LD, FEATURE_PLACEMENT_TEST_SEO } from '@/constants/featurePlacementTestSeo';

const QuickSendSection = () => (
  <section id="send-test" aria-labelledby="send-test-heading" className="px-4 py-12 md:py-16">
    <div className="mx-auto max-w-3xl rounded-3xl border border-primary/20 bg-card p-6 shadow-sm md:p-8">
      <div className="mb-6 space-y-2">
        <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
          <Send className="h-3.5 w-3.5" />Free, no account needed
        </span>
        <h2 id="send-test-heading" className="text-2xl font-bold text-foreground md:text-3xl">No account yet? Send the placement test now</h2>
        <p className="text-sm leading-6 text-muted-foreground">
          Enter your student's first name and your email. You get a test link to share, and the full CEFR report arrives in your inbox when your student finishes.
        </p>
      </div>
      <QuickSendPlacementForm />
    </div>
  </section>
);

const benefits = [
  { icon: ClipboardCheck, title: 'adaptive assessment of 63 to 72 questions', description: 'Multi-skill, CEFR-oriented diagnostic covering grammar, vocabulary, reading, listening, and speaking.' },
  { icon: Brain, title: 'AI-generated profile input', description: 'Detailed learning profile with per-skill CEFR indicators, strengths, weaknesses, and pacing context for teacher review.' },
  { icon: Route, title: 'Roadmap starting point', description: 'Results can initialize profile context, skill scores, confidence signals, and a starting point for pacing and roadmap review.' },
  { icon: Mic, title: 'Speaking & listening', description: 'Not just grammar and vocabulary: the test includes audio comprehension and speaking tasks for a complete assessment.' },
];

const faqItems = [
  { question: 'How long does the test take?', answer: 'Most students complete it in 20-30 minutes. There are 63 to 72 questions across 5 skill areas using a CEFR-oriented diagnostic structure.' },
  { question: 'Does it include speaking and listening?', answer: 'Yes. The listening section uses audio clips. The speaking section includes recording tasks. AI evaluates pronunciation, fluency, and accuracy.' },
  { question: 'Can I customize the test?', answer: 'The placement test uses a standardized, adaptive format designed for maximum diagnostic accuracy. You cannot modify questions, but you can supplement results with your own observations through the Student Knowledge system.' },
  { question: 'How does the test connect to DSLM?', answer: 'Test results initialize the student\'s DSLM profile with baseline skill context. This gives Edooqoo a stronger starting point for future worksheet suggestions, while teacher review remains part of the workflow.' },
  { question: 'Can students retake the test?', answer: 'Yes. You can generate a new test link at any time. Retakes update the DSLM profile with fresh data, which is useful for measuring long-term progress.' },
];

const FeaturePlacementTest: React.FC = () => {
  const location = useLocation();
  return (
  <FeaturePageLayout
    title={FEATURE_PLACEMENT_TEST_SEO.title}
    metaDescription={FEATURE_PLACEMENT_TEST_SEO.description}
    path={FEATURE_PLACEMENT_TEST_SEO.path}
    jsonLd={FEATURE_PLACEMENT_TEST_JSON_LD}
  >
    <section aria-labelledby="account-placement-heading" className="border-b border-border px-4 py-8 md:py-10">
      <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="min-w-0 space-y-6 lg:col-span-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            <ClipboardCheck aria-hidden="true" className="h-3.5 w-3.5" />For adult 1:1 English tutors
          </span>
          <div className="space-y-4">
            <h1 id="account-placement-heading" className="text-3xl font-bold leading-tight text-foreground md:text-5xl">
              Placement Test in your tutor account
            </h1>
            <p className="text-lg leading-relaxed text-muted-foreground">
              Turn a new student's English assessment into a starting point for lesson one. Send the test from your account, review the AI analysis and learner profile, then use their DSLM skill baseline to guide your lesson preparation.
            </p>
          </div>
          <div className="space-y-3">
            <Button asChild size="lg" className="h-auto min-h-11 w-full whitespace-normal rounded-full px-5 py-3 text-center sm:w-auto">
              <Link to="/signup" state={{ from: location.pathname + location.search }}>
                Start Free Trial with Placement Test<ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </Button>
            <p className="text-xs text-muted-foreground">No credit card required. You review the results before planning lessons.</p>
            <Button asChild variant="link" className="h-auto max-w-full justify-start whitespace-normal px-0 py-2 text-left">
              <Link to="/placement-test">Use our free public placement test<ArrowRight aria-hidden="true" className="h-4 w-4" /></Link>
            </Button>
          </div>
          <ul className="grid gap-3 border-t border-border pt-5 text-sm text-foreground sm:grid-cols-2">
            {[
              '63 to 72 adaptive questions, CEFR A1–C2',
              'Listening and recorded speaking tasks',
              'AI analysis and learner profile for review',
              'DSLM baseline for ongoing lesson planning',
            ].map(item => (
              <li key={item} className="flex items-start gap-2">
                <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="min-w-0 lg:col-span-6">
          <PlacementLiveTestEmbed />
        </div>
      </div>
    </section>

    <PlacementAccountWorkflowSteps />
    <PlacementComparisonMatrix />
    <QuickSendSection />
    <FeatureWorkflowMap activeKey="placement-test" />
    <DSLMBadge feature="Placement Test" description="Test results can initialize the student's DSLM profile and provide baseline context before the first recurring prep cycle." />
    <FeatureBenefits benefits={benefits} />
    <FeatureFAQ items={faqItems} />
    <FeatureReferenceLink
      href="/english-placement-test-for-private-tutors.html"
      title="Full guide: English placement test for private tutors"
      description="What the Placement Test measures, how teachers review the results, and how it differs from the public CEFR level test."
    />
    <FeatureReferenceLink
      href="/placement-test"
      title="No account yet? Send a free placement test"
      description="Preview real questions, see an example report and send the test link to your student in under a minute."
      cta="Open the placement test page"
    />
    <FeatureCTA headline="Know your students before you teach them" subheadline="Free placement test with AI analysis. Send it without an account, then sign up to keep the results in the student's profile." />
    <RelatedFeatures currentPath="/features/placement-test" />
  </FeaturePageLayout>
  );
};

export default FeaturePlacementTest;
import React from 'react';
import { ACCOUNT_FLASHCARDS_WORKFLOW } from '@/constants/featureFlashcardsContent';

const FlashcardAccountWorkflowSteps: React.FC = () => (
  <section aria-labelledby="flashcards-workflow-heading" className="px-4 py-12 md:py-16">
    <div className="mx-auto max-w-6xl">
      <p className="text-xs font-semibold uppercase tracking-wider text-primary">In your tutor account</p>
      <h2 id="flashcards-workflow-heading" className="mt-2 max-w-3xl text-2xl font-bold text-foreground md:text-3xl">
        From lesson vocabulary to review history you can teach from
      </h2>
      <p className="mt-3 max-w-3xl text-sm leading-6 text-muted-foreground">
        You choose the vocabulary and check every card. The schedule handles when each card comes back, and you decide what returns to the lesson.
      </p>
      <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {ACCOUNT_FLASHCARDS_WORKFLOW.map(step => (
          <li key={step.number} className="rounded-2xl border border-border bg-card p-5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground" aria-hidden="true">
              {step.number}
            </span>
            <h3 className="mt-4 text-base font-semibold text-foreground">{step.title}</h3>
            <p className="mt-1.5 text-sm leading-6 text-muted-foreground">{step.description}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default FlashcardAccountWorkflowSteps;

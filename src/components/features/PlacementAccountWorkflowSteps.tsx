import React from 'react';
import { ACCOUNT_PLACEMENT_PROFILE_EXAMPLE, ACCOUNT_PLACEMENT_WORKFLOW } from '@/constants/featurePlacementTestContent';

const CEFR_LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as const;

const ProfileExample = () => {
  const profile = ACCOUNT_PLACEMENT_PROFILE_EXAMPLE;
  return (
    <figure className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
      <div className="space-y-5 p-5 md:p-6">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-sm font-semibold text-foreground">Placement Test results</p>
            <p className="text-xs text-muted-foreground">{profile.learner} · {profile.context}</p>
          </div>
          <span className="shrink-0 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-bold text-primary">Suggested {profile.level}</span>
        </div>
        <div className="flex gap-1" aria-hidden="true">
          {CEFR_LEVELS.map(level => (
            <div
              key={level}
              className={`flex-1 rounded-lg border py-2 text-center text-xs font-semibold ${level === profile.level ? 'border-primary bg-primary text-primary-foreground' : 'border-border bg-muted/40 text-muted-foreground'}`}
            >
              {level}
            </div>
          ))}
        </div>
        <ul className="space-y-2">
          {profile.skills.map(item => (
            <li key={item.skill} className="flex items-center gap-3">
              <span className="w-20 shrink-0 text-xs text-foreground">{item.skill}</span>
              <span className="h-2 flex-1 overflow-hidden rounded-full bg-muted" aria-hidden="true">
                <span className="block h-full rounded-full bg-primary" style={{ width: `${item.score}%` }} />
              </span>
              <span className="w-9 shrink-0 text-right font-mono text-xs text-muted-foreground">{item.score}%</span>
              <span className="w-7 shrink-0 text-xs font-semibold text-primary">{item.level}</span>
            </li>
          ))}
        </ul>
        <p className="rounded-xl border border-primary/10 bg-primary/5 p-4 text-xs leading-5 text-foreground">
          <span className="font-semibold">AI summary for your review:</span> {profile.summary}
        </p>
        <div>
          <p className="text-xs font-semibold text-foreground">Lesson suggestions</p>
          <ol className="mt-2 space-y-1.5">
            {profile.suggestions.map((suggestion, index) => (
              <li key={suggestion} className="flex items-start gap-2 text-xs leading-5 text-muted-foreground">
                <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-muted text-[10px] font-semibold text-foreground">{index + 1}</span>
                <span>{suggestion}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <figcaption className="border-t border-border bg-muted/30 px-5 py-3 text-xs leading-5 text-muted-foreground">
        Illustrative example. {profile.learner} is a fictional learner, and the numbers are not real results.
      </figcaption>
    </figure>
  );
};

const PlacementAccountWorkflowSteps: React.FC = () => (
  <section aria-labelledby="account-workflow-heading" className="px-4 py-12 md:py-16">
    <div className="mx-auto max-w-6xl">
      <p className="text-xs font-semibold uppercase tracking-wider text-primary">In your tutor account</p>
      <h2 id="account-workflow-heading" className="mt-2 max-w-3xl text-2xl font-bold text-foreground md:text-3xl">
        From test link to a student profile you can teach from
      </h2>
      <p className="mt-3 max-w-3xl text-sm leading-6 text-muted-foreground">
        The test is the first entry in the student's profile. You stay in charge of the level and of every lesson.
      </p>
      <div className="mt-10 grid items-start gap-10 lg:grid-cols-2">
        <ol className="space-y-8">
          {ACCOUNT_PLACEMENT_WORKFLOW.map(step => (
            <li key={step.number} className="flex gap-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground" aria-hidden="true">
                {step.number}
              </span>
              <div className="min-w-0">
                <h3 className="text-base font-semibold text-foreground">{step.title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-muted-foreground">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
        <ProfileExample />
      </div>
    </div>
  </section>
);

export default PlacementAccountWorkflowSteps;

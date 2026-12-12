import React from 'react';
import { ACCOUNT_FLASHCARDS_COMPARISON, FLASHCARDS_COMPARISON_SOURCES } from '@/constants/featureFlashcardsContent';

const cellBase =
  'block px-4 pb-3 align-top leading-6 before:block before:text-xs before:font-semibold before:uppercase before:tracking-wider before:text-foreground before:content-[attr(data-label)] md:table-cell md:p-4 md:before:hidden';

const ACCOUNT_LABEL = 'Flashcards in your account';

const FlashcardComparisonMatrix: React.FC = () => (
  <section aria-labelledby="flashcards-comparison-heading" className="border-t border-border bg-muted/20 px-4 py-12 md:py-16">
    <div className="mx-auto max-w-6xl">
      <p className="text-xs font-semibold uppercase tracking-wider text-primary">Ways to run vocabulary review</p>
      <h2 id="flashcards-comparison-heading" className="mt-2 max-w-3xl text-2xl font-bold text-foreground md:text-3xl">
        Flashcards in your account vs Anki, Quizlet or a vocabulary notebook
      </h2>
      <p className="mt-3 max-w-3xl text-sm leading-6 text-muted-foreground">
        Each option suits a different way of working. Choose by where you want lesson vocabulary and your student's review history to live.
      </p>
      <div className="mt-8 overflow-x-auto rounded-lg border border-border bg-card" role="region" aria-label="Comparison of ways to run vocabulary review" tabIndex={0}>
        <table className="block w-full border-collapse text-left text-sm md:table md:min-w-[920px]">
          <caption className="sr-only">Anki, Quizlet, a vocabulary notebook and flashcards in a tutor account, compared by starting point, practice between lessons, review routine, lesson preparation and fit</caption>
          <thead className="hidden bg-muted/50 text-foreground md:table-header-group">
            <tr>
              <th scope="col" className="w-[14%] p-4 font-semibold">What to consider</th>
              <th scope="col" className="p-4 font-semibold">Anki</th>
              <th scope="col" className="p-4 font-semibold">Quizlet</th>
              <th scope="col" className="p-4 font-semibold">Vocabulary notebook</th>
              <th scope="col" className="bg-primary/5 p-4 font-semibold">{ACCOUNT_LABEL}</th>
            </tr>
          </thead>
          <tbody className="block md:table-row-group">
            {ACCOUNT_FLASHCARDS_COMPARISON.map(row => (
              <tr key={row.aspect} className="block border-t border-border first:border-t-0 md:table-row md:first:border-t">
                <th scope="row" className="block p-4 pb-3 align-top text-base font-semibold text-foreground md:table-cell md:pb-4 md:text-sm md:font-medium">{row.aspect}</th>
                <td className={`${cellBase} text-muted-foreground`} data-label="Anki">{row.anki}</td>
                <td className={`${cellBase} text-muted-foreground`} data-label="Quizlet">{row.quizlet}</td>
                <td className={`${cellBase} text-muted-foreground`} data-label="Vocabulary notebook">{row.notebook}</td>
                <td className={`${cellBase} text-foreground md:bg-primary/5`} data-label={ACCOUNT_LABEL}>{row.account}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 max-w-3xl text-xs leading-5 text-muted-foreground">
        Anki and Quizlet are described from their own public pages, checked December 2026:{' '}
        {FLASHCARDS_COMPARISON_SOURCES.map((source, index) => (
          <React.Fragment key={source.url}>
            {index > 0 && ', '}
            <a href={source.url} target="_blank" rel="noopener noreferrer nofollow" className="underline underline-offset-2 hover:text-foreground">
              {source.name}
            </a>
          </React.Fragment>
        ))}
        . Their features and plans can change, so check them before you decide.
      </p>
    </div>
  </section>
);

export default FlashcardComparisonMatrix;

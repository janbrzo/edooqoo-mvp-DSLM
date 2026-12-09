import React from 'react';
import { ACCOUNT_PLACEMENT_COMPARISON } from '@/constants/featurePlacementTestContent';

const cellBase =
  'block px-4 pb-3 align-top leading-6 before:block before:text-xs before:font-semibold before:uppercase before:tracking-wider before:text-foreground before:content-[attr(data-label)] md:table-cell md:p-4 md:before:hidden';

const PlacementComparisonMatrix: React.FC = () => (
  <section aria-labelledby="account-comparison-heading" className="border-t border-border bg-muted/20 px-4 py-12 md:py-16">
    <div className="mx-auto max-w-6xl">
      <p className="text-xs font-semibold uppercase tracking-wider text-primary">Ways to assess a new student</p>
      <h2 id="account-comparison-heading" className="mt-2 max-w-3xl text-2xl font-bold text-foreground md:text-3xl">
        Placement Test in your account vs a level-check call or a PDF test
      </h2>
      <p className="mt-3 max-w-3xl text-sm leading-6 text-muted-foreground">
        Each approach answers a different need. Many tutors keep a short intro call to meet the student and use the test for evidence across skills.
      </p>
      <div className="mt-8 overflow-x-auto rounded-lg border border-border bg-card" role="region" aria-label="Comparison of ways to assess a new student" tabIndex={0}>
        <table className="block w-full border-collapse text-left text-sm md:table md:min-w-[760px]">
          <caption className="sr-only">A level-check call, a PDF or Word test and the Placement Test in a tutor account, compared by time, skills, level decision, storage and next step</caption>
          <thead className="hidden bg-muted/50 text-foreground md:table-header-group">
            <tr>
              <th scope="col" className="w-1/6 p-4 font-semibold">What to consider</th>
              <th scope="col" className="p-4 font-semibold">Level-check call</th>
              <th scope="col" className="p-4 font-semibold">PDF or Word test</th>
              <th scope="col" className="bg-primary/5 p-4 font-semibold">Placement Test in your account</th>
            </tr>
          </thead>
          <tbody className="block md:table-row-group">
            {ACCOUNT_PLACEMENT_COMPARISON.map(row => (
              <tr key={row.aspect} className="block border-t border-border first:border-t-0 md:table-row md:first:border-t">
                <th scope="row" className="block p-4 pb-3 align-top text-base font-semibold text-foreground md:table-cell md:pb-4 md:text-sm md:font-medium">{row.aspect}</th>
                <td className={`${cellBase} text-muted-foreground`} data-label="Level-check call">{row.levelCall}</td>
                <td className={`${cellBase} text-muted-foreground`} data-label="PDF or Word test">{row.documentTest}</td>
                <td className={`${cellBase} text-foreground md:bg-primary/5`} data-label="Placement Test in your account">{row.account}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 max-w-3xl text-xs leading-5 text-muted-foreground">
        The Placement Test is a teaching diagnostic, not an official certificate. Its suggested level is for your review.
      </p>
    </div>
  </section>
);

export default PlacementComparisonMatrix;

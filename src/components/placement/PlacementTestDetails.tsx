import { ArrowUp, ExternalLink, Send, UserPlus } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { PLACEMENT_TEST_ALTERNATIVES, PLACEMENT_TEST_ALTERNATIVES_CHECKED, PLACEMENT_TEST_COMPARISON, PLACEMENT_TEST_FAQS, PLACEMENT_TEST_SECTION_OVERVIEW } from '@/constants/placementTestPageContent';

export function PlacementTestDetails() {
  return (
    <>
      <section className="border-t border-border px-4 py-12 sm:py-16" aria-labelledby="placement-coverage-heading">
        <div className="mx-auto max-w-6xl">
          <h2 id="placement-coverage-heading" className="max-w-3xl text-2xl font-bold text-foreground sm:text-3xl">What is in the English placement test?</h2>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-muted-foreground">The adaptive 63-72-question diagnostic has eight sections for adult 1:1 learners. Grammar, vocabulary, reading, listening, writing and speaking provide language evidence; goals and preferences provide teaching context, not proficiency scores.</p>
          <dl className="mt-8 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
            {PLACEMENT_TEST_SECTION_OVERVIEW.map(section => (
              <div key={section.id}>
                <dt className="text-sm font-semibold text-foreground">{section.title}</dt>
                <dd className="mt-2 text-sm leading-6 text-muted-foreground">{section.description}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 max-w-3xl text-sm leading-6 text-muted-foreground">For example, a learner describes where they use English, completes a grammar gap, answers questions about a short text or audio, and records a spoken response. The suggested CEFR starting point (A1-C2) is for teacher review, not an official certificate. Unattempted tasks do not establish a measured skill.</p>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-muted-foreground">The student preview gives a browser-calculated result without AI grading. A submitted teacher report includes AI assessment of writing and speaking once processing is complete. Lesson proposals and a learning path are separate actions requested from that report.</p>
        </div>
      </section>

      <section className="px-4 py-12 sm:py-16" aria-labelledby="placement-comparison-heading">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">Choosing a diagnostic</p>
          <h2 id="placement-comparison-heading" className="mt-2 max-w-3xl text-2xl font-bold text-foreground sm:text-3xl">Edooqoo vs. a multiple-choice-only placement test</h2>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-muted-foreground">A short multiple-choice test can be enough for a quick screening. For an adult 1:1 lesson, spoken responses and learner goals can help you decide what to teach next.</p>
          <div className="mt-8 overflow-x-auto rounded-lg border border-border" role="region" aria-label="Placement test format comparison" tabIndex={0}>
            <table className="w-full min-w-[600px] border-collapse text-left text-sm">
              <caption className="sr-only">Comparison of a fixed multiple-choice-only diagnostic with Edooqoo’s placement workflow</caption>
              <thead className="bg-muted/50 text-foreground"><tr><th scope="col" className="w-1/5 p-4 font-semibold">What to consider</th><th scope="col" className="w-2/5 p-4 font-semibold">Fixed multiple-choice-only test</th><th scope="col" className="w-2/5 bg-primary/5 p-4 font-semibold">Edooqoo Placement Test</th></tr></thead>
              <tbody>{PLACEMENT_TEST_COMPARISON.map(row => <tr key={row.aspect} className="border-t border-border"><th scope="row" className="p-4 align-top font-medium text-foreground">{row.aspect}</th><td className="p-4 align-top leading-6 text-muted-foreground">{row.conventional}</td><td className="bg-primary/5 p-4 align-top leading-6 text-foreground">{row.edooqoo}</td></tr>)}</tbody>
            </table>
          </div>
          <p className="mt-3 text-xs leading-5 text-muted-foreground">This table compares formats. Named tests are compared in the next section.</p>
          <Button asChild variant="link" className="mt-3 h-auto whitespace-normal px-0 text-left">
            <a href="/english-placement-test-for-private-tutors.html">Read the placement-test guide for private tutors<ExternalLink className="h-4 w-4" /></a>
          </Button>
        </div>
      </section>

      <section className="border-t border-border px-4 py-12 sm:py-16" aria-labelledby="placement-alternatives-heading">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">Which test for which purpose</p>
          <h2 id="placement-alternatives-heading" className="mt-2 max-w-3xl text-2xl font-bold text-foreground sm:text-3xl">Edooqoo Placement Test vs EF SET, Cambridge and Duolingo English Test</h2>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-muted-foreground">These tests answer different questions. EF SET and the Duolingo English Test give the learner a score or certificate to show someone else. Cambridge Test your English points to a suitable exam. The Edooqoo Placement Test gives the tutor evidence for planning lessons.</p>
          <div className="mt-8 overflow-x-auto rounded-lg border border-border" role="region" aria-label="Comparison of named English tests" tabIndex={0}>
            <table className="block w-full border-collapse text-left text-sm md:table md:min-w-[760px]">
              <caption className="sr-only">Purpose, format and result of EF SET, Cambridge Test your English, the Duolingo English Test and the Edooqoo Placement Test</caption>
              <thead className="hidden bg-muted/50 text-foreground md:table-header-group"><tr><th scope="col" className="w-1/5 p-4 font-semibold">Test</th><th scope="col" className="p-4 font-semibold">Built for</th><th scope="col" className="p-4 font-semibold">Format</th><th scope="col" className="p-4 font-semibold">What you get</th></tr></thead>
              <tbody className="block md:table-row-group">
                {PLACEMENT_TEST_ALTERNATIVES.map(test => {
                  const own = test.source === null;
                  const cell = `block px-4 pb-3 align-top leading-6 before:block before:text-xs before:font-semibold before:uppercase before:tracking-wider before:text-foreground before:content-[attr(data-label)] md:table-cell md:p-4 md:before:hidden ${own ? 'text-foreground' : 'text-muted-foreground'}`;
                  return (
                    <tr key={test.id} className={`block border-t border-border first:border-t-0 md:table-row md:first:border-t ${own ? 'bg-primary/5' : ''}`}>
                      <th scope="row" className="block p-4 pb-3 align-top text-base font-semibold text-foreground md:table-cell md:pb-4 md:text-sm md:font-medium">
                        {test.name}
                        {test.source && <a href={test.source.href} target="_blank" rel="noopener noreferrer" className="mt-1 block text-xs font-normal text-muted-foreground underline underline-offset-2 hover:text-primary">Source: {test.source.label}</a>}
                      </th>
                      <td className={cell} data-label="Built for">{test.purpose}</td>
                      <td className={cell} data-label="Format">{test.format}</td>
                      <td className={cell} data-label="What you get">{test.outcome}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-3 max-w-3xl text-xs leading-5 text-muted-foreground">Details of other tests come from each provider’s official page, checked in {PLACEMENT_TEST_ALTERNATIVES_CHECKED}, and may change. Edooqoo is not affiliated with EF, Cambridge or Duolingo. If a learner needs a certificate, a certifying test remains the right choice; the placement test helps you decide what to teach.</p>
        </div>
      </section>

      <section className="border-t border-border px-4 py-12 sm:py-16" aria-labelledby="placement-faq-heading">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">Before you send</p>
          <h2 id="placement-faq-heading" className="mt-2 text-2xl font-bold text-foreground sm:text-3xl">English placement test questions</h2>
          <Accordion type="multiple" defaultValue={['account']} className="mt-6">
            {PLACEMENT_TEST_FAQS.map(faq => <AccordionItem key={faq.id} value={faq.id}><AccordionTrigger className="gap-4 text-left text-sm text-foreground sm:text-base">{faq.question}</AccordionTrigger><AccordionContent className="text-sm leading-7 text-muted-foreground">{faq.answer}</AccordionContent></AccordionItem>)}
          </Accordion>
        </div>
      </section>

      <section className="border-t border-border bg-muted/30 px-4 py-12 sm:py-16" aria-labelledby="placement-send-again-heading">
        <div className="mx-auto max-w-3xl text-center">
          <h2 id="placement-send-again-heading" className="text-2xl font-bold text-foreground">Start with your student’s English, not a guess</h2>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">Send the placement test without an account. Review the result, then choose the next lesson.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button asChild className="h-auto min-h-11 whitespace-normal"><a href="#placement-send"><Send className="h-4 w-4" />Send placement test<ArrowUp className="h-4 w-4" /></a></Button>
            <Button asChild variant="outline" className="h-auto min-h-11 whitespace-normal"><a href="/dashboard?action=add-student"><UserPlus className="h-4 w-4" />Send from my teacher account</a></Button>
          </div>
        </div>
      </section>
    </>
  );
}
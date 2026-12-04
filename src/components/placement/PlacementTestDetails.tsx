import { ArrowUp, ExternalLink, Send, UserPlus } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { PLACEMENT_TEST_COMPARISON, PLACEMENT_TEST_FAQS, PLACEMENT_TEST_SECTION_OVERVIEW } from '@/constants/placementTestPageContent';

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
          <p className="mt-3 text-xs leading-5 text-muted-foreground">This compares formats, not named providers. Other placement tests may include additional skills, adaptive questions or teacher reports.</p>
          <Button asChild variant="link" className="mt-3 h-auto whitespace-normal px-0 text-left">
            <a href="/english-placement-test-for-private-tutors.html">Read the placement-test guide for private tutors<ExternalLink className="h-4 w-4" /></a>
          </Button>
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
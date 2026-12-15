import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, ArrowUp, Sparkles } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import {
  FLASHCARDS_CARD_ANATOMY,
  FLASHCARDS_LINK_VS_ACCOUNT,
  FLASHCARDS_PAGE_FAQS,
  FLASHCARDS_PAGE_STEPS,
} from '@/constants/flashcardsPageContent';

const cell = 'block px-4 pb-3 align-top leading-6 before:block before:text-xs before:font-semibold before:uppercase before:tracking-wider before:text-foreground before:content-[attr(data-label)] md:table-cell md:p-4 md:before:hidden';

/** Lower sections of the no-account /flashcards page: steps, card anatomy, link vs account and FAQ. */
export function PublicFlashcardsDetails() {
  const location = useLocation();
  const from = location.pathname + location.search;

  return (
    <>
      <section className="px-4 py-12 sm:py-16" aria-labelledby="flashcards-workflow-heading">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">How it works</p>
            <h2 id="flashcards-workflow-heading" className="mt-2 text-2xl font-bold text-foreground sm:text-3xl">
              From a word list to a study link in three steps
            </h2>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {FLASHCARDS_PAGE_STEPS.map(item => (
              <article key={item.step} className="rounded-2xl border border-border bg-card p-5">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">{item.step}</div>
                <h3 className="mt-4 text-base font-semibold text-foreground">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border px-4 py-12 sm:py-16" aria-labelledby="flashcards-anatomy-heading">
        <div className="mx-auto max-w-6xl">
          <h2 id="flashcards-anatomy-heading" className="max-w-3xl text-2xl font-bold text-foreground sm:text-3xl">What is on each English flashcard?</h2>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-muted-foreground">
            Every card is built around the vocabulary you chose for one adult learner. The generator adds the parts that take time to write and leaves your wording alone.
          </p>
          <dl className="mt-8 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
            {FLASHCARDS_CARD_ANATOMY.map(part => (
              <div key={part.id}>
                <dt className="text-sm font-semibold text-foreground">{part.title}</dt>
                <dd className="mt-2 text-sm leading-6 text-muted-foreground">{part.description}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 max-w-3xl text-sm leading-6 text-muted-foreground">
            Your student reveals each answer and marks it Again or I Know This, the same two ratings used in an Edooqoo study session. The interval shown after each rating follows SM-2 spaced repetition.
          </p>
        </div>
      </section>

      <section className="border-t border-border px-4 py-12 sm:py-16" aria-labelledby="flashcards-account-heading">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">After the first set</p>
          <h2 id="flashcards-account-heading" className="mt-2 max-w-3xl text-2xl font-bold text-foreground sm:text-3xl">A free study link or flashcards in your tutor account</h2>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-muted-foreground">
            The free link is enough for one set after one lesson. When you teach the same student every week, an account keeps the sets together and shows you what they remembered.
          </p>
          <div className="mt-8 overflow-x-auto rounded-lg border border-border" role="region" aria-label="Free study link compared with flashcards in a tutor account" tabIndex={0}>
            <table className="block w-full border-collapse text-left text-sm md:table">
              <caption className="sr-only">What a free flashcard study link includes and what changes in a tutor account</caption>
              <thead className="hidden bg-muted/50 text-foreground md:table-header-group">
                <tr>
                  <th scope="col" className="w-1/5 p-4 font-semibold">What to consider</th>
                  <th scope="col" className="w-2/5 p-4 font-semibold">Free study link</th>
                  <th scope="col" className="w-2/5 bg-primary/5 p-4 font-semibold">Tutor account</th>
                </tr>
              </thead>
              <tbody className="block md:table-row-group">
                {FLASHCARDS_LINK_VS_ACCOUNT.map(row => (
                  <tr key={row.aspect} className="block border-t border-border first:border-t-0 md:table-row md:first:border-t">
                    <th scope="row" className="block p-4 pb-3 align-top text-base font-semibold text-foreground md:table-cell md:pb-4 md:text-sm md:font-medium">{row.aspect}</th>
                    <td className={`${cell} text-muted-foreground`} data-label="Free study link">{row.link}</td>
                    <td className={`${cell} text-foreground md:bg-primary/5`} data-label="Tutor account">{row.account}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Button asChild variant="link" className="mt-4 h-auto whitespace-normal px-0 text-left">
            <Link to="/features/flashcards">See how flashcards work in a tutor account<ArrowRight aria-hidden="true" className="h-4 w-4" /></Link>
          </Button>
        </div>
      </section>

      <section className="border-t border-border px-4 py-12 sm:py-16" aria-labelledby="flashcards-faq-heading">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">Before you share</p>
          <h2 id="flashcards-faq-heading" className="mt-2 text-2xl font-bold text-foreground sm:text-3xl">Flashcard maker questions</h2>
          <Accordion type="multiple" defaultValue={['account']} className="mt-6">
            {FLASHCARDS_PAGE_FAQS.map(faq => (
              <AccordionItem key={faq.id} value={faq.id}>
                <AccordionTrigger className="gap-4 text-left text-sm text-foreground sm:text-base">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-sm leading-7 text-muted-foreground">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section className="border-t border-border bg-muted/30 px-4 py-12 sm:py-16" aria-labelledby="flashcards-again-heading">
        <div className="mx-auto max-w-3xl text-center">
          <h2 id="flashcards-again-heading" className="text-2xl font-bold text-foreground">Give today’s vocabulary a second life</h2>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">Make a set from the words you just taught, or keep every set and its review history in an account.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button asChild className="h-auto min-h-11 whitespace-normal">
              <a href="#flashcards-generator"><Sparkles aria-hidden="true" className="h-4 w-4" />Generate a flashcard set<ArrowUp aria-hidden="true" className="h-4 w-4" /></a>
            </Button>
            <Button asChild variant="outline" className="h-auto min-h-11 whitespace-normal">
              <Link to="/signup" state={{ from }}>Keep sets in a tutor account</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}

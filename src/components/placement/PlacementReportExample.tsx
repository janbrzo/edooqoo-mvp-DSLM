import { ArrowDown, Bot, FileText, Route, Send } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PLACEMENT_REPORT_EXAMPLE as example } from '@/constants/placementTestPageContent';

export function PlacementReportExample() {
  return (
    <section className="border-y border-border bg-muted/30 px-4 py-12 sm:py-16" aria-labelledby="placement-report-example-heading">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">After the test</p>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <h2 id="placement-report-example-heading" className="text-2xl font-bold text-foreground sm:text-3xl">An English level result you can teach from</h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">Review skill gaps and learner goals, then request lesson proposals and a learning path from the completed report.</p>
          </div>
          <Badge variant="outline" className="border-warning/40 bg-warning/10 text-foreground">Illustrative report · Fictional learner</Badge>
        </div>

        <div className="mt-8 overflow-hidden rounded-lg border border-border bg-card shadow-sm" aria-label="Fictional placement report example">
          <header className="flex flex-wrap items-center justify-between gap-4 border-b border-border p-5 sm:p-6">
            <div>
              <p className="text-lg font-semibold text-foreground">Placement Test · {example.learner}</p>
              <p className="mt-1 text-sm text-muted-foreground">{example.context}</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-3xl font-bold text-primary">{example.suggestedLevel}</span>
              <p className="text-xs leading-5 text-muted-foreground">Example starting point<br />Teacher confirmation needed</p>
            </div>
          </header>
          <Tabs defaultValue="skills" className="p-5 sm:p-6">
            <TabsList aria-label="Sample report sections" className="grid h-auto w-full grid-cols-2 gap-1 sm:grid-cols-4">
              <TabsTrigger value="skills">Skill results</TabsTrigger>
              <TabsTrigger value="analysis"><Bot className="mr-1.5 h-4 w-4" aria-hidden="true" />AI analysis</TabsTrigger>
              <TabsTrigger value="lessons"><FileText className="mr-1.5 h-4 w-4" aria-hidden="true" />3 lesson ideas</TabsTrigger>
              <TabsTrigger value="path"><Route className="mr-1.5 h-4 w-4" aria-hidden="true" />Learning path</TabsTrigger>
            </TabsList>
            <div className="min-h-[420px] sm:min-h-[340px]">
              <TabsContent value="skills" className="pt-5">
                <p className="mb-5 text-sm text-muted-foreground">Example task scores, not CEFR percentages or evidence about a real learner.</p>
                <div className="grid gap-5 md:grid-cols-2 md:gap-x-10">
                  {example.skills.map(skill => (
                    <div key={skill.label}>
                      <div className="mb-2 flex items-center justify-between gap-2 text-sm">
                        <span className="font-medium text-foreground">{skill.label}</span>
                        <span className="text-muted-foreground">{skill.score}% · {skill.source}</span>
                      </div>
                      <Progress value={skill.score} className="h-2" aria-label={`Illustrative ${skill.label.toLowerCase()} score`} />
                    </div>
                  ))}
                </div>
                <p className="mt-6 border-t border-border pt-4 text-sm leading-6 text-muted-foreground">In this example, reading provides a useful foundation for spoken project updates. A teacher would verify the speaking priority in conversation.</p>
              </TabsContent>
              <TabsContent value="analysis" className="pt-5">
                <h3 className="text-base font-semibold text-foreground">Example AI analysis</h3>
                <p className="mt-3 max-w-3xl text-sm leading-6 text-foreground">{example.analysis}</p>
                <ul className="mt-5 space-y-3 text-sm leading-6 text-muted-foreground">
                  {example.observations.map(observation => <li key={observation} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-info" aria-hidden="true" />{observation}</li>)}
                </ul>
              </TabsContent>
              <TabsContent value="lessons" className="pt-5">
                <h3 className="text-base font-semibold text-foreground">Example proposals after requesting a plan</h3>
                <ol className="mt-4 grid gap-5 md:grid-cols-3">
                  {example.lessons.map((lesson, index) => <li key={lesson.title} className="border-t-2 border-info/40 pt-4"><p className="text-xs font-semibold text-primary">LESSON {index + 1} · B1</p><h4 className="mt-2 font-semibold text-foreground">{lesson.title}</h4><p className="mt-2 text-sm leading-6 text-foreground">{lesson.goal}</p><p className="mt-2 text-xs leading-5 text-muted-foreground">{lesson.rationale}</p></li>)}
                </ol>
                <p className="mt-5 text-xs leading-5 text-muted-foreground">Choose and review a proposal in your real report before preparing a worksheet. This sample does not generate materials.</p>
              </TabsContent>
              <TabsContent value="path" className="pt-5">
                <h3 className="text-base font-semibold text-foreground">Example four-phase learning path</h3>
                <ol className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {example.phases.map(phase => <li key={phase.weeks} className="border-t-2 border-success/40 pt-4"><p className="text-xs font-semibold text-muted-foreground">{phase.weeks}</p><h4 className="mt-2 font-semibold text-foreground">{phase.title}</h4><p className="mt-2 text-sm leading-6 text-muted-foreground">{phase.goal}</p></li>)}
                </ol>
                <p className="mt-5 text-xs leading-5 text-muted-foreground">An illustrative sequence, not a promised timeline or guaranteed level gain. Review and adapt the plan to the learner.</p>
              </TabsContent>
            </div>
          </Tabs>
          <p className="border-t border-border bg-muted/30 px-5 py-3 text-xs leading-5 text-muted-foreground sm:px-6">All scores, analysis and plans above are fixed examples. No private learner records are loaded and no AI is called.</p>
        </div>
        <Button asChild className="mt-6 h-auto min-h-11 whitespace-normal">
          <a href="#placement-send"><Send className="h-4 w-4" />Send your student a placement test<ArrowDown className="h-4 w-4" /></a>
        </Button>
      </div>
    </section>
  );
}
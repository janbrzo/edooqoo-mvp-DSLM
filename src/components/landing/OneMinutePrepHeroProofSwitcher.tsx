import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  Headphones,
  Layers,
  MessageSquareText,
  MessagesSquare,
  Mic,
  Play,
  Sparkles,
  UserRound,
  Volume2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import TeacherFilmPlayer from '@/components/landing/TeacherFilmPlayer';
import PlacementLiveTestEmbed from '@/components/placement/PlacementLiveTestEmbed';
import FlashcardLivePreview from '@/components/features/FlashcardLivePreview';
import { QuickSendFlashcardsForm } from '@/components/landing/QuickSendFlashcardsForm';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import type { PublicFlashcardSet } from '@/lib/flashcards/publicFlashcardsApi';

const EXAMPLE_WORKSHEET_TOPIC = 'Cross-Cultural Negotiations in Tech';
const previewBodyClass = 'flex min-h-[744px] flex-col sm:min-h-[604px]';
const previewCtaClass = 'mt-auto h-auto min-h-11 w-full whitespace-normal rounded-full px-4 py-2.5';

interface OneMinutePrepHeroProofSwitcherProps {
  onGenerateWorksheet: (topic: string) => void;
  onPreviewPlacementTest: () => void;
  onSendPlacement?: () => void;
}

const WorksheetPreview = ({ onGenerateWorksheet }: { onGenerateWorksheet: (topic: string) => void }) => (
  <div className={previewBodyClass}>
    <div className="flex items-start justify-between gap-3 border-b border-border pb-4">
      <div className="min-w-0">
        <p className="text-xs font-semibold uppercase text-primary">Example worksheet</p>
        <h2 className="mt-1.5 text-xl font-bold leading-tight text-foreground">{EXAMPLE_WORKSHEET_TOPIC}</h2>
      </div>
      <span className="shrink-0 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">B2/C1</span>
    </div>
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2 py-3 text-xs text-muted-foreground">
      <span className="inline-flex items-center gap-1.5"><UserRound className="h-4 w-4 text-primary" />Marta, Senior Product Manager</span>
      <span className="rounded-full border border-border px-2 py-0.5">Adult Business</span>
    </div>

    <section className="rounded-2xl border border-border bg-background p-4" aria-labelledby="preview-audio-task">
      <div className="flex items-center gap-2">
        <Headphones className="h-4 w-4 shrink-0 text-primary" />
        <h3 id="preview-audio-task" className="text-sm font-semibold text-foreground">Audio discussion</h3>
        <span className="ml-auto text-xs text-muted-foreground">1:45</span>
      </div>
      <div className="mt-3 flex items-center gap-3" aria-label="Example audio duration: 1 minute 45 seconds">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground"><Play className="h-3.5 w-3.5 fill-current" /></span>
        <span className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-primary/15"><span className="absolute inset-y-0 left-0 w-2/5 rounded-full bg-primary" /></span>
        <Volume2 className="h-4 w-4 shrink-0 text-muted-foreground" />
      </div>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">Two colleagues renegotiate a launch date. What compromise do they reach?</p>
    </section>

    <section className="mt-3 rounded-2xl border border-border bg-background p-4" aria-labelledby="preview-vocabulary-task">
      <h3 id="preview-vocabulary-task" className="flex items-center gap-2 text-sm font-semibold text-foreground"><BookOpen className="h-4 w-4 text-primary" />Vocabulary in context</h3>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">Choose the phrase that softens a disagreement.</p>
      <p className="mt-2 rounded-xl bg-primary/5 p-3 text-sm italic leading-6 text-foreground">“I see your point, but could we look at it another way?”</p>
    </section>

    <div className="my-3 flex items-start gap-2 text-xs leading-5 text-muted-foreground">
      <MessagesSquare className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
      <span><strong className="font-semibold text-foreground">Speaking roleplay:</strong> Renegotiate a deadline without damaging trust.</span>
    </div>

    <Button className={previewCtaClass} onClick={() => onGenerateWorksheet(EXAMPLE_WORKSHEET_TOPIC)}>
      Generate Worksheet on this Topic<ArrowDown className="h-4 w-4" />
    </Button>
  </div>
);

const HomeworkPreview = () => (
  <div className={previewBodyClass}>
    <div className="border-b border-border pb-4">
      <p className="text-xs font-semibold uppercase text-primary">Example student homework</p>
      <h2 className="mt-1.5 text-xl font-bold leading-tight text-foreground">An unexpected project delay</h2>
      <p className="mt-1 text-xs text-muted-foreground">Past simple vs. past continuous · B2</p>
    </div>
    <div className="mt-4 rounded-2xl border border-border bg-background p-4">
      <div className="flex items-center gap-2"><MessageSquareText className="h-4 w-4 text-primary" /><h3 className="text-sm font-semibold text-foreground">Your task</h3></div>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">Describe what was happening when the client changed the deadline, and explain how your team responded.</p>
      <div className="mt-4 flex items-center gap-3 rounded-xl bg-muted p-3" aria-label="Example student voice answer, 38 seconds">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground"><Mic className="h-4 w-4" /></span>
        <div className="min-w-0 flex-1"><p className="text-xs font-semibold text-foreground">Student voice answer</p><div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-primary/15"><div className="h-full w-3/4 rounded-full bg-primary" /></div></div>
        <span className="text-xs text-muted-foreground">0:38</span>
      </div>
      <p className="mt-3 text-sm italic leading-6 text-foreground">“We were testing the update when the client called.”</p>
    </div>
    <div className="my-4 rounded-2xl border border-primary/20 bg-primary/5 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-sm font-semibold text-foreground">AI-assisted evaluation</h3>
        <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary"><CheckCircle2 className="h-3.5 w-3.5" />Reviewed by Teacher</span>
      </div>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">Past continuous correctly used for the action in progress. Check prepositions in question 2.</p>
      <p className="mt-3 border-t border-border pt-3 text-xs leading-5 text-muted-foreground"><strong className="font-semibold text-foreground">Teacher note:</strong> Clear sequence. Next, practise explaining the response with “so” and “as a result”.</p>
    </div>
    <Button asChild className={previewCtaClass}>
      <Link to="/features/homework">See Homework Workflow<ArrowRight className="h-4 w-4" /></Link>
    </Button>
  </div>
);

const FlashcardsPreview = () => {
  const [generated, setGenerated] = useState<PublicFlashcardSet | null>(null);
  const [generatorOpen, setGeneratorOpen] = useState(false);

  return (
    <div className={previewBodyClass}>
      <FlashcardLivePreview
        variant="embedded"
        className="min-h-0 flex-1 bg-transparent p-0 md:p-0"
        cards={generated?.cards}
        label={generated ? 'Your flashcard set' : undefined}
        title={generated ? 'Vocabulary from your lesson' : undefined}
        notice={generated ? 'Practice preview. Ratings here are not saved.' : undefined}
      />
      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        <Button className="h-auto min-h-11 whitespace-normal rounded-full px-4 py-2.5" onClick={() => setGeneratorOpen(true)}>
          <Sparkles className="h-4 w-4" />{generated ? 'Share or change your set' : 'Use your own words'}
        </Button>
        <Button asChild variant="outline" className="h-auto min-h-11 whitespace-normal rounded-full px-4 py-2.5">
          <Link to="/features/flashcards">Explore Smart Flashcards<ArrowRight className="h-4 w-4" /></Link>
        </Button>
      </div>
      <Dialog open={generatorOpen} onOpenChange={setGeneratorOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
          <DialogHeader>
            <DialogTitle>Flashcards from your lesson words</DialogTitle>
            <DialogDescription>Paste the vocabulary, get a study link and send it to your student. No account needed.</DialogDescription>
          </DialogHeader>
          <QuickSendFlashcardsForm initialSet={generated} onGenerated={setGenerated} onReset={() => setGenerated(null)} />
        </DialogContent>
      </Dialog>
    </div>
  );
};

const FilmPreview = () => (
  <div className={previewBodyClass}>
    <div className="mb-4">
      <p className="text-xs font-semibold uppercase text-primary">Interactive teacher tour</p>
      <h2 className="mt-1.5 text-xl font-bold leading-tight text-foreground">See the tools work together</h2>
      <p className="mt-1 text-xs leading-5 text-muted-foreground">Follow one illustrative student from placement to the next lesson.</p>
    </div>
    <TeacherFilmPlayer />
    <Button asChild className={`${previewCtaClass} mt-4`}>
      <Link to="/one-minute-prep#interactive-tour">Watch Full Teacher Tour<ArrowUpRight className="h-4 w-4" /></Link>
    </Button>
  </div>
);

const ecosystem = [
  { icon: ClipboardCheck, label: 'Placement' },
  { icon: FileText, label: 'Worksheet' },
  { icon: ClipboardCheck, label: 'Homework' },
  { icon: Layers, label: 'Flashcards' },
  { icon: Play, label: 'Next prep' },
];

const OneMinutePrepHeroProofSwitcher: React.FC<OneMinutePrepHeroProofSwitcherProps> = ({ onGenerateWorksheet, onPreviewPlacementTest, onSendPlacement = onPreviewPlacementTest }) => (
  <div className="w-full min-w-0">
    <Tabs defaultValue="worksheet" activationMode="manual">
      <TabsList className="grid h-auto w-full grid-cols-2 gap-1 rounded-full border border-border bg-card/80 p-1.5 shadow-sm sm:grid-cols-5" aria-label="Edooqoo product preview">
        {[
          ['worksheet', 'Worksheet'],
          ['test', 'Placement Test'],
          ['homework', 'Homework'],
          ['flashcards', 'Flashcards'],
          ['film', '1-Minute Loop'],
        ].map(([id, label]) => (
          <TabsTrigger
            key={id}
            value={id}
            className="h-10 whitespace-normal rounded-full px-1.5 text-center text-xs leading-4 last:col-span-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-sm sm:last:col-span-1"
          >
            {label}
          </TabsTrigger>
        ))}
      </TabsList>
      <div className="mt-3 min-h-[800px] rounded-3xl border border-border bg-card/90 p-5 shadow-lg sm:min-h-[660px] sm:p-6">
        <TabsContent value="worksheet" className="mt-0"><WorksheetPreview onGenerateWorksheet={onGenerateWorksheet} /></TabsContent>
        <TabsContent value="test" className="mt-0">
          <div className="h-[744px] sm:h-[604px]">
            <PlacementLiveTestEmbed variant="embedded" showSendAction onSendPlacement={onSendPlacement} />
          </div>
        </TabsContent>
        <TabsContent value="homework" className="mt-0"><HomeworkPreview /></TabsContent>
        <TabsContent value="flashcards" className="mt-0"><FlashcardsPreview /></TabsContent>
        <TabsContent value="film" className="mt-0"><FilmPreview /></TabsContent>
      </div>
    </Tabs>
    <ol className="mt-4 grid grid-cols-5 gap-1" aria-label="Connected teaching workflow">
      {ecosystem.map(({ icon: Icon, label }, index) => (
        <li key={label} className="relative flex min-w-0 flex-col items-center gap-1 text-center text-[10px] font-medium text-muted-foreground sm:text-[11px]">
          <Icon className="h-4 w-4 text-primary" /><span>{label}</span>{index < ecosystem.length - 1 && <ArrowRight className="absolute -right-2 top-0.5 h-3 w-3 text-muted-foreground" />}
        </li>
      ))}
    </ol>
  </div>
);

export default OneMinutePrepHeroProofSwitcher;

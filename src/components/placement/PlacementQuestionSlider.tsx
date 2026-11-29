import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FileText,
  Mic,
  Pause,
  Play,
  Volume2,
  XCircle,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PLACEMENT_PREVIEW_SLIDES } from '@/data/placementPreviewSlides';
import { PUBLIC_PLACEMENT_TEST_PATH } from '@/lib/welcomeTest/publicPlacementTest';
import { cn } from '@/lib/utils';

export const PlacementQuestionSlider: React.FC = () => {
  const [index, setIndex] = useState(0);
  const [selectedBySlide, setSelectedBySlide] = useState<Record<string, string>>({});
  const [showTranscript, setShowTranscript] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioProgress, setAudioProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const slide = PLACEMENT_PREVIEW_SLIDES[index] ?? PLACEMENT_PREVIEW_SLIDES[0];
  const selected = selectedBySlide[slide.id];

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }
    setIsPlaying(false);
    setAudioProgress(0);
    setShowTranscript(false);
  }, [index]);

  const goTo = (nextIndex: number) => {
    const total = PLACEMENT_PREVIEW_SLIDES.length;
    setIndex(((nextIndex % total) + total) % total);
  };

  const toggleAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      return;
    }
    void audio.play().then(
      () => setIsPlaying(true),
      () => setIsPlaying(false),
    );
  };

  const selectOption = (option: string) => {
    setSelectedBySlide((prev) => ({ ...prev, [slide.id]: option }));
  };

  return (
    <section
      aria-label="Interactive placement test question preview"
      className="flex flex-col rounded-3xl border border-border bg-card p-5 shadow-lg sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">Live question preview</p>
          <p className="mt-0.5 text-xs text-muted-foreground">Real items from the adult 1:1 test bank (browser-only preview)</p>
        </div>
        <span className="rounded-full bg-muted px-2.5 py-1 text-xs font-semibold text-muted-foreground">
          {index + 1} / {PLACEMENT_PREVIEW_SLIDES.length}
        </span>
      </div>

      <div role="tablist" aria-label="Question preview categories" className="mt-4 flex flex-wrap gap-1.5">
        {PLACEMENT_PREVIEW_SLIDES.map((item, itemIndex) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={itemIndex === index}
            onClick={() => goTo(itemIndex)}
            className={cn(
              'rounded-full px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
              itemIndex === index
                ? 'bg-primary text-primary-foreground shadow-sm'
                : 'bg-muted/70 text-muted-foreground hover:bg-accent hover:text-foreground',
            )}
          >
            {item.skillLabel}
          </button>
        ))}
      </div>

      <div className="mt-4 flex min-h-[340px] flex-1 flex-col rounded-2xl border border-border bg-background p-4 sm:p-5">
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-primary">{slide.skillLabel}</span>
          <span className="rounded-full border border-primary/20 bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
            {slide.cefrBadge}
          </span>
        </div>

        {slide.passage && (
          <blockquote className="mb-3 rounded-xl border border-border bg-muted/40 p-3 text-xs leading-5 text-foreground sm:text-sm sm:leading-6">
            {slide.passage}
          </blockquote>
        )}

        {slide.kind === 'listening' && slide.audioUrl && (
          <div className="mb-4 rounded-xl border border-primary/20 bg-primary/5 p-3">
            <audio
              ref={audioRef}
              src={slide.audioUrl}
              preload="none"
              onTimeUpdate={(event) => {
                const el = event.currentTarget;
                if (el.duration > 0) setAudioProgress(Math.round((el.currentTime / el.duration) * 100));
              }}
              onEnded={() => {
                setIsPlaying(false);
                setAudioProgress(100);
              }}
            />
            <div className="flex items-center gap-3">
              <Button
                type="button"
                size="sm"
                className="h-9 w-9 shrink-0 rounded-full p-0"
                onClick={toggleAudio}
                aria-label={isPlaying ? 'Pause listening sample' : 'Play listening sample'}
              >
                {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              </Button>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1 font-medium text-foreground">
                    <Volume2 className="h-3.5 w-3.5 text-primary" />Workplace conversation
                  </span>
                  <span>B2 audio clip</span>
                </div>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-primary/15" aria-hidden="true">
                  <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${audioProgress}%` }} />
                </div>
              </div>
            </div>
            {slide.audioTranscript && (
              <div className="mt-2.5">
                <button
                  type="button"
                  onClick={() => setShowTranscript((prev) => !prev)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
                >
                  <FileText className="h-3.5 w-3.5" />
                  {showTranscript ? 'Hide transcript' : 'Show transcript (teacher preview)'}
                </button>
                {showTranscript && (
                  <p className="mt-2 whitespace-pre-line rounded-lg bg-background p-2.5 text-xs leading-5 text-muted-foreground">
                    {slide.audioTranscript}
                  </p>
                )}
              </div>
            )}
          </div>
        )}

        <p className="whitespace-pre-line text-sm font-medium leading-6 text-foreground sm:text-base">{slide.prompt}</p>

        {slide.kind === 'speaking' && (
          <div className="mt-4 rounded-xl border border-border bg-muted/40 p-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Mic className="h-4 w-4" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-foreground">In-browser voice recorder (up to {slide.maxRecordingSeconds ?? 45}s)</p>
                <p className="text-xs leading-5 text-muted-foreground">
                  No app download needed. Students record on phone or laptop, and your report includes transcript and AI speaking feedback.
                </p>
              </div>
            </div>
          </div>
        )}

        {slide.options && slide.options.length > 0 && (
          <div className="mt-4 grid gap-2">
            {slide.options.map((option) => {
              const isSelected = selected === option;
              const isCorrect = slide.correctAnswer ? option === slide.correctAnswer : false;
              const showStatus = isSelected && Boolean(slide.correctAnswer);
              return (
                <button
                  key={option}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => selectOption(option)}
                  className={cn(
                    'flex w-full items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                    !isSelected && 'border-border bg-card text-foreground hover:border-primary/40 hover:bg-primary/5',
                    isSelected && !slide.correctAnswer && 'border-primary bg-primary/10 font-medium text-foreground',
                    showStatus && isCorrect && 'border-success bg-success/10 font-medium text-foreground',
                    showStatus && !isCorrect && 'border-destructive/50 bg-destructive/10 text-foreground',
                  )}
                >
                  <span className="min-w-0 leading-snug">{option}</span>
                  {showStatus && (isCorrect
                    ? <CheckCircle2 className="h-4 w-4 shrink-0 text-success" />
                    : <XCircle className="h-4 w-4 shrink-0 text-destructive" />)}
                </button>
              );
            })}
          </div>
        )}

        <p className="mt-auto pt-4 text-xs leading-5 text-muted-foreground">
          <strong className="font-semibold text-foreground">What you learn:</strong> {slide.teacherNote}
        </p>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Button type="button" variant="outline" size="sm" className="rounded-full" onClick={() => goTo(index - 1)} aria-label="Previous question">
            <ChevronLeft className="h-4 w-4" />Prev
          </Button>
          <Button type="button" variant="outline" size="sm" className="rounded-full" onClick={() => goTo(index + 1)} aria-label="Next question">
            Next<ChevronRight className="h-4 w-4" />
          </Button>
        </div>
        <Button asChild variant="ghost" size="sm" className="rounded-full text-primary">
          <a href={PUBLIC_PLACEMENT_TEST_PATH} target="_blank" rel="noreferrer">
            Try full test as student<ArrowUpRight className="h-4 w-4" />
          </a>
        </Button>
      </div>
    </section>
  );
};

export default PlacementQuestionSlider;
import { Link, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Helmet } from 'react-helmet-async';
import { Loader2, RotateCcw, TriangleAlert } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import FlashcardLivePreview from '@/components/features/FlashcardLivePreview';
import { PUBLIC_FLASHCARD_PROGRESS_PREFIX } from '@/lib/flashcards/previewProgress';
import { getPublicFlashcardSet, PUBLIC_FLASHCARD_TOKEN_PATTERN, PublicFlashcardsError } from '@/lib/flashcards/publicFlashcardsApi';

/** Study page for a no-account flashcard link. Practice stays in the student's browser. */
export default function PublicFlashcardSetPage() {
  const { token = '' } = useParams();
  const validToken = PUBLIC_FLASHCARD_TOKEN_PATTERN.test(token);
  const { data, error, isPending, isFetching, refetch } = useQuery({
    queryKey: ['public-flashcard-set', token],
    queryFn: () => getPublicFlashcardSet(token),
    enabled: validToken,
    retry: false,
    staleTime: Infinity,
  });

  const head = <Helmet><title>Your English flashcards | Edooqoo</title><meta name="robots" content="noindex,nofollow" /></Helmet>;
  const shell = 'min-h-screen bg-gradient-to-br from-background to-secondary/20 p-4';

  if (validToken && isPending) {
    return <div className="flex min-h-screen items-center justify-center">{head}<Loader2 className="h-8 w-8 animate-spin text-primary" aria-label="Loading flashcards" /></div>;
  }

  const unreachable = error instanceof PublicFlashcardsError && error.status === null;
  if (!validToken || error || !data || data.cards.length === 0) {
    return (
      <div className={`${shell} flex items-center justify-center`}>
        {head}
        <Card className="w-full max-w-lg rounded-3xl">
          <CardContent className="space-y-4 py-8 text-center">
            <TriangleAlert className="mx-auto h-10 w-10 text-muted-foreground" aria-hidden="true" />
            <h1 className="text-xl font-semibold">{unreachable ? 'The flashcards could not be loaded' : 'This flashcard set is not available'}</h1>
            <p className="text-sm leading-6 text-muted-foreground">
              {unreachable ? 'Check your connection and try again.' : 'Flashcard links work for 30 days. Ask your teacher for a new link.'}
            </p>
            {unreachable && (
              <Button className="rounded-full" onClick={() => { void refetch(); }} disabled={isFetching}>
                <RotateCcw className="h-4 w-4" />Try again
              </Button>
            )}
          </CardContent>
        </Card>
      </div>
    );
  }

  const count = data.cards.length;
  return (
    <div className={shell}>
      {head}
      <main className="mx-auto w-full max-w-xl space-y-4 py-6">
        <header className="space-y-1 text-center">
          <h1 className="text-2xl font-bold text-foreground">
            {data.studentName ? `${data.studentName}, here are your flashcards` : 'Your English flashcards'}
          </h1>
          <p className="text-sm leading-6 text-muted-foreground">
            {count === 1 ? '1 card' : `${count} cards`} with vocabulary from your lesson{data.teacherName ? `, prepared by ${data.teacherName}` : ''}. Read the word, recall the meaning, then check yourself.
          </p>
        </header>
        <FlashcardLivePreview
          cards={data.cards}
          label={data.teacherName ? `From ${data.teacherName}` : 'From your teacher'}
          title="Vocabulary from your lesson"
          notice="Your progress is kept in this browser only. Come back with the same link to continue."
          storageKey={`${PUBLIC_FLASHCARD_PROGRESS_PREFIX}${token}`}
        />
        <p className="text-center text-xs text-muted-foreground">
          Made with <Link to="/features/flashcards" className="font-medium text-primary underline-offset-4 hover:underline">Edooqoo flashcards for English tutors</Link>
        </p>
      </main>
    </div>
  );
}

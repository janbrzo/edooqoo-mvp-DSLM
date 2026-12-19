import { useState } from 'react';
import { Check, CheckCircle2, Clipboard, Loader2, Mail, MessageCircle, Pencil, Send, Sparkles } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  createPublicFlashcardSet,
  parseFlashcardTerms,
  PUBLIC_FLASHCARD_MAX_TERMS,
  sendPublicFlashcardSet,
  type PublicFlashcardSet,
} from '@/lib/flashcards/publicFlashcardsApi';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

interface QuickSendFlashcardsFormProps {
  /** Lets the page swap its example cards for the generated set. */
  onGenerated?: (set: PublicFlashcardSet) => void;
  /** Called when the teacher goes back to edit the words, so the page can restore its example. */
  onReset?: () => void;
  /** A set generated earlier on this page, so reopening the form keeps its link. */
  initialSet?: PublicFlashcardSet | null;
  /** Compact inline presentation for the homepage preview; the default page form stays unchanged. */
  compact?: boolean;
}

/** Lets a teacher without an account turn lesson vocabulary into a shareable flashcard set. */
export function QuickSendFlashcardsForm({ onGenerated, onReset, initialSet = null, compact = false }: QuickSendFlashcardsFormProps) {
  const [words, setWords] = useState('');
  const [generating, setGenerating] = useState(false);
  const [set, setSet] = useState<PublicFlashcardSet | null>(initialSet);
  const [copied, setCopied] = useState(false);
  const [studentName, setStudentName] = useState('');
  const [studentEmail, setStudentEmail] = useState('');
  const [teacherEmail, setTeacherEmail] = useState('');
  const [teacherName, setTeacherName] = useState('');
  const [sending, setSending] = useState(false);
  const [emailDialogOpen, setEmailDialogOpen] = useState(false);
  const [sent, setSent] = useState<{ studentSent: boolean; teacherConfirmed: boolean } | null>(null);

  const parsed = parseFlashcardTerms(words);

  const copyLink = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      toast.success('Flashcards link copied.');
    } catch {
      setCopied(false);
      toast.error('Select the link and copy it manually.');
    }
  };

  const generate = async () => {
    if (parsed.terms.length === 0) { toast.error('Paste at least one English word or phrase.'); return; }
    setGenerating(true);
    try {
      const created = await createPublicFlashcardSet(parsed.terms);
      setSet(created);
      setSent(null);
      onGenerated?.(created);
      await copyLink(created.setUrl);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Could not create the flashcard set.');
    } finally {
      setGenerating(false);
    }
  };

  const editWords = () => {
    setSet(null);
    setSent(null);
    setCopied(false);
    setEmailDialogOpen(false);
    onReset?.();
  };

  const send = async () => {
    if (!set) return;
    if (!studentName.trim()) { toast.error("Enter your student's first name."); return; }
    if (studentEmail.trim() && !emailPattern.test(studentEmail.trim())) { toast.error("Check the student's email or leave it empty."); return; }
    if (!emailPattern.test(teacherEmail.trim())) { toast.error('Enter your email so you keep a copy of the link.'); return; }
    setSending(true);
    try {
      const response = await sendPublicFlashcardSet({ token: set.token, studentName: studentName.trim(), studentEmail: studentEmail.trim(), teacherEmail: teacherEmail.trim(), teacherName: teacherName.trim() });
      setSent({ studentSent: response.studentSent, teacherConfirmed: response.teacherConfirmed });
      setEmailDialogOpen(false);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Could not send the flashcard set.');
    } finally {
      setSending(false);
    }
  };

  if (!set) {
    return (
      <div className="space-y-3">
        <div className="space-y-1.5">
          <Label htmlFor="quick-flashcards-words">Words or phrases from your lesson</Label>
          <Textarea
            id="quick-flashcards-words"
            rows={compact ? 2 : 4}
            maxLength={1200}
            value={words}
            onChange={(event) => setWords(event.target.value)}
            placeholder="contingency plan, trade-off; follow up on"
            aria-describedby="quick-flashcards-words-hint"
          />
          <p id="quick-flashcards-words-hint" className="text-xs leading-5 text-muted-foreground" aria-live="polite">
            Separate entries with commas or semicolons. {parsed.terms.length} of {PUBLIC_FLASHCARD_MAX_TERMS} cards
            {parsed.overLimit > 0 ? `, ${parsed.overLimit} over the limit will be left out` : ''}
            {parsed.tooLong > 0 ? `, ${parsed.tooLong} too long to use` : ''}.
          </p>
        </div>
        <Button size="lg" className="h-auto min-h-11 w-full rounded-full" onClick={() => { void generate(); }} disabled={generating}>
          {generating ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
          {generating ? 'Writing definitions and examples' : 'Generate flashcard set'}
        </Button>
        {!compact && <p className="text-xs leading-5 text-muted-foreground">No account needed. You get a study link to share with your student.</p>}
      </div>
    );
  }

  const cardCount = set.cards.length;
  const whatsappMessage = encodeURIComponent(
    `Hi${studentName.trim() ? ` ${studentName.trim()}` : ''}, here are your flashcards with vocabulary from our lesson: ${set.setUrl}`,
  );

  return (
    <div className="space-y-4">
      <div role="status" className={`space-y-3 rounded-3xl border border-success/30 bg-success/10 ${compact ? 'p-3' : 'p-5'}`}>
        <div className="flex items-start gap-3">
          <CheckCircle2 className="h-6 w-6 shrink-0 text-success" />
          <div className="space-y-1">
            <p className="font-semibold">
              {cardCount === 1 ? 'Your flashcard is ready.' : `Your ${cardCount} flashcards are ready.`}
              {copied ? ' Link copied.' : ''}
            </p>
            <p className="text-sm leading-6 text-muted-foreground">
              Try the cards in the preview, then share the link. Your student needs no account.
              {set.skippedTerms.length > 0 ? ` Left out: ${set.skippedTerms.join(', ')}.` : ''}
            </p>
          </div>
        </div>
        <div className="flex min-w-0 items-center gap-2">
          <Input readOnly value={set.setUrl} aria-label="Flashcards link" onFocus={(event) => event.target.select()} className="min-w-0 flex-1 text-xs" />
          <Button variant="outline" size="icon" aria-label="Copy link" title={copied ? 'Link copied' : 'Copy link'} className="h-11 w-11 shrink-0 rounded-full" onClick={() => { void copyLink(set.setUrl); }}>
            {copied ? <Check aria-hidden="true" className="h-4 w-4 text-success" /> : <Clipboard aria-hidden="true" className="h-4 w-4" />}
          </Button>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <Button variant="outline" className="h-auto min-h-11 rounded-full px-3 whitespace-normal" disabled={Boolean(sent)} onClick={() => setEmailDialogOpen(true)}>
            <Mail aria-hidden="true" className="h-4 w-4 shrink-0" />Send by email
          </Button>
          <Button asChild variant="outline" className="h-auto min-h-11 rounded-full px-3 whitespace-normal">
            <a href={`https://wa.me/?text=${whatsappMessage}`} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="h-4 w-4" />WhatsApp
            </a>
          </Button>
        </div>
        <Button variant="ghost" size="sm" className="rounded-full" onClick={editWords}>
          <Pencil className="h-4 w-4" />{compact ? 'Reset to example' : 'Change the words'}
        </Button>
      </div>

      {sent && (
        <div role="status" className={`flex items-start gap-3 rounded-3xl border border-border bg-card ${compact ? 'p-3' : 'p-5'}`}>
          <CheckCircle2 className="h-6 w-6 shrink-0 text-success" />
          <p className="text-sm leading-6 text-muted-foreground">
            <span className="font-semibold text-foreground">
              {sent.studentSent ? `Flashcards sent to ${studentName.trim()}.` : `The link for ${studentName.trim()} is ready to share.`}
            </span>{' '}
            {sent.teacherConfirmed ? `A copy of the link is in your inbox at ${teacherEmail.trim()}.` : 'Keep the link above, the copy to your inbox could not be sent.'}
          </p>
        </div>
      )}

      <Dialog open={emailDialogOpen} onOpenChange={(open) => { if (!sending) setEmailDialogOpen(open); }}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Send flashcards by email</DialogTitle>
            <DialogDescription>
              {cardCount === 1 ? 'Your student gets the study link for this flashcard' : `Your student gets the study link for these ${cardCount} flashcards`} and needs no account. You keep a copy of the link.
            </DialogDescription>
          </DialogHeader>
          <form noValidate className="space-y-3" onSubmit={(event) => { event.preventDefault(); void send(); }}>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="quick-flashcards-student-name">Student's first name</Label>
                <Input id="quick-flashcards-student-name" maxLength={80} value={studentName} onChange={(event) => setStudentName(event.target.value)} placeholder="Marta" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="quick-flashcards-student-email">Student's email (optional)</Label>
                <Input id="quick-flashcards-student-email" type="email" value={studentEmail} onChange={(event) => setStudentEmail(event.target.value)} placeholder="student@example.com" />
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="quick-flashcards-teacher-name">Your name (shown to the student)</Label>
                <Input id="quick-flashcards-teacher-name" maxLength={80} autoComplete="name" value={teacherName} onChange={(event) => setTeacherName(event.target.value)} placeholder="Anna" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="quick-flashcards-teacher-email">Your email (a copy of the link arrives here)</Label>
                <Input id="quick-flashcards-teacher-email" type="email" autoComplete="email" value={teacherEmail} onChange={(event) => setTeacherEmail(event.target.value)} placeholder="you@example.com" />
              </div>
            </div>
            <Button type="submit" size="lg" className="h-auto min-h-11 w-full rounded-full" disabled={sending}>
              {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}Send to student
            </Button>
            <p className="text-xs leading-5 text-muted-foreground">The link is valid for 30 days. We use your email only to send you this link.</p>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

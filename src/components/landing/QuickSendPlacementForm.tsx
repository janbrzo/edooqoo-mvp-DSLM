import { useState, type MouseEvent } from 'react';
import { ArrowUpRight, CheckCircle2, Clipboard, Loader2, MessageCircle, Send } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { sendPlacementInvite } from '@/lib/welcomeTest/placementReportApi';
import { PUBLIC_PLACEMENT_TEST_PATH } from '@/lib/welcomeTest/publicPlacementTest';
import { flushPlacementPreviewOnPage } from '@/lib/welcomeTest/publicPlacementHandoff';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

async function copy(value: string) {
  await navigator.clipboard.writeText(value);
}

/** Lets a teacher without an account send the placement test; results come back by email. */
export function QuickSendPlacementForm({ onBack, showTryFullTest = false }: { onBack?: () => void; showTryFullTest?: boolean }) {
  const [studentName, setStudentName] = useState('');
  const [studentEmail, setStudentEmail] = useState('');
  const [teacherEmail, setTeacherEmail] = useState('');
  const [teacherName, setTeacherName] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState<{ testUrl: string; studentSent: boolean; teacherConfirmed: boolean } | null>(null);

  const submit = async () => {
    if (!studentName.trim()) { toast.error("Enter your student's first name."); return; }
    if (studentEmail.trim() && !emailPattern.test(studentEmail.trim())) { toast.error("Check the student's email or leave it empty."); return; }
    if (!emailPattern.test(teacherEmail.trim())) { toast.error('Enter your email so the results reach you.'); return; }
    setSending(true);
    try {
      const response = await sendPlacementInvite({ studentName: studentName.trim(), studentEmail: studentEmail.trim(), teacherEmail: teacherEmail.trim(), teacherName: teacherName.trim() });
      setSent(response);
      try { await copy(response.testUrl); toast.success('Test link copied.'); } catch { /* user can copy manually */ }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Could not create the test link.');
    } finally {
      setSending(false);
    }
  };

  // Same guarantee as "Open full screen": the preview on this page saves the
  // latest answer before the full test opens, so the new tab resumes exactly there.
  const openFullTest = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.type === 'auxclick' && event.button !== 1) return;
    if (flushPlacementPreviewOnPage()) return;
    event.preventDefault();
    toast.error('Your preview progress could not be saved. Allow browser storage and try again.');
  };

  if (sent) {
    const whatsappMessage = encodeURIComponent(
      `Hi ${studentName.trim()}, please complete this short English placement test before our lesson: ${sent.testUrl}`,
    );
    return (
      <div role="status" className="space-y-4 rounded-3xl border border-success/30 bg-success/10 p-5">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="h-6 w-6 shrink-0 text-success" />
          <div className="space-y-1">
            <p className="font-semibold">{sent.studentSent ? `Test sent to ${studentName.trim()}.` : `Test link for ${studentName.trim()} is ready.`}</p>
            <p className="text-sm leading-6 text-muted-foreground">
              Share the link by WhatsApp or Messenger too. When {studentName.trim()} finishes, the full teaching profile arrives at {teacherEmail.trim()}.{sent.teacherConfirmed ? ' A confirmation with this link is in your inbox.' : ''}
            </p>
          </div>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row">
          <Input readOnly value={sent.testUrl} aria-label="Placement test link" onFocus={(event) => event.target.select()} className="text-xs" />
          <Button variant="outline" className="shrink-0 rounded-full" onClick={() => { copy(sent.testUrl).then(() => toast.success('Test link copied.'), () => toast.error('Select the link and copy it manually.')); }}>
            <Clipboard className="h-4 w-4" />Copy link
          </Button>
          <Button asChild variant="outline" className="shrink-0 rounded-full">
            <a href={`https://wa.me/?text=${whatsappMessage}`} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="h-4 w-4" />WhatsApp
            </a>
          </Button>
        </div>
        <p className="text-xs leading-5 text-muted-foreground">The link is valid for 7 days. No account needed.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="quick-send-student-name">Student's first name</Label>
          <Input id="quick-send-student-name" maxLength={80} value={studentName} onChange={(event) => setStudentName(event.target.value)} placeholder="Marta" />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="quick-send-student-email">Student's email (optional)</Label>
          <Input id="quick-send-student-email" type="email" value={studentEmail} onChange={(event) => setStudentEmail(event.target.value)} placeholder="student@example.com" />
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="quick-send-teacher-name">Your name (shown to the student)</Label>
          <Input id="quick-send-teacher-name" maxLength={80} autoComplete="name" value={teacherName} onChange={(event) => setTeacherName(event.target.value)} placeholder="Anna" />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="quick-send-teacher-email">Your email (results arrive here)</Label>
          <Input id="quick-send-teacher-email" type="email" autoComplete="email" value={teacherEmail} onChange={(event) => setTeacherEmail(event.target.value)} placeholder="you@example.com" />
        </div>
      </div>
      <div className={onBack ? 'grid gap-2 sm:grid-cols-2' : 'grid gap-2'}>
        <Button size="lg" className="h-auto min-h-11 rounded-full" onClick={() => { void submit(); }} disabled={sending}>
          {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}Send test and copy link
        </Button>
        {onBack && <Button size="lg" variant="ghost" className="h-auto min-h-11 rounded-full" onClick={onBack}>Back</Button>}
        {showTryFullTest && (
          <Button asChild size="lg" variant="outline" className="h-auto min-h-11 rounded-full">
            <a href={PUBLIC_PLACEMENT_TEST_PATH} target="_blank" rel="noreferrer" onClick={openFullTest} onAuxClick={openFullTest}>Try full test as student<ArrowUpRight className="h-4 w-4" /></a>
          </Button>
        )}
      </div>
      <p className="text-xs leading-5 text-muted-foreground">No account needed. We use your email only to send you the results.</p>
    </div>
  );
}

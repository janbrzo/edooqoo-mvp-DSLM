import React from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, create, type ReactTestInstance, type ReactTestRenderer } from 'react-test-renderer';
import { QuickSendFlashcardsForm } from '../QuickSendFlashcardsForm';

const api = vi.hoisted(() => ({ create: vi.fn(), send: vi.fn() }));
const toast = vi.hoisted(() => ({ success: vi.fn(), error: vi.fn() }));

vi.mock('sonner', () => ({ toast }));
vi.mock('@/lib/flashcards/publicFlashcardsApi', async () => {
  const shared = await import('../../../../supabase/functions/_shared/publicFlashcards');
  return {
    parseFlashcardTerms: shared.parseFlashcardTerms,
    PUBLIC_FLASHCARD_MAX_TERMS: shared.PUBLIC_FLASHCARD_MAX_TERMS,
    createPublicFlashcardSet: api.create,
    sendPublicFlashcardSet: api.send,
  };
});

vi.mock('@/components/ui/dialog', () => ({
  Dialog: ({ children, open }: React.PropsWithChildren<{ open: boolean }>) => (open ? <div role="dialog">{children}</div> : null),
  DialogContent: ({ children }: React.PropsWithChildren) => <div>{children}</div>,
  DialogHeader: ({ children }: React.PropsWithChildren) => <div>{children}</div>,
  DialogTitle: ({ children }: React.PropsWithChildren) => <h2>{children}</h2>,
  DialogDescription: ({ children }: React.PropsWithChildren) => <p>{children}</p>,
}));

const setUrl = 'https://edooqoo.com/flashcards/shared/token_abcdefghijklmnopqrstu';
const generatedSet = {
  token: 'token_abcdefghijklmnopqrstu',
  setUrl,
  cards: [
    { id: 'card-1', frontText: 'trade-off', frontExample: 'Speed is a trade-off.', backText: 'A balance between two things.', cefrLevel: 'C1' },
    { id: 'card-2', frontText: 'follow up on', frontExample: null, backText: 'Check progress later.', cefrLevel: 'B2' },
  ],
  skippedTerms: [] as string[],
  expiresAt: '2027-01-12T00:00:00.000Z',
};
const writeText = vi.fn();
let renderer: ReactTestRenderer | undefined;

const textOf = (node: ReactTestInstance | string): string =>
  typeof node === 'string' ? node : node.children.map(textOf).join('');

const mount = (element: React.ReactElement) => {
  act(() => { renderer = create(element); });
  if (!renderer) throw new Error('Did not mount');
  return renderer;
};

const field = (view: ReactTestRenderer, id: string) => {
  const node = view.root.findAll(item => (item.type === 'input' || item.type === 'textarea') && item.props.id === id)[0];
  if (!node) throw new Error(`Field missing: ${id}`);
  return node;
};
const type = (view: ReactTestRenderer, id: string, value: string) =>
  act(() => field(view, id).props.onChange({ target: { value } }));
const press = async (view: ReactTestRenderer, label: string) => {
  const button = view.root.findAll(item => item.type === 'button').find(node => textOf(node).trim() === label);
  if (!button) throw new Error(`Button missing: ${label}`);
  await act(async () => { button.props.onClick({}); });
};
const linkField = (view: ReactTestRenderer) =>
  view.root.findAll(item => item.type === 'input' && item.props['aria-label'] === 'Flashcards link')[0];
const dialogs = (view: ReactTestRenderer) => view.root.findAll(item => item.type === 'div' && item.props.role === 'dialog');
const submitEmail = async (view: ReactTestRenderer) => {
  const preventDefault = vi.fn();
  await act(async () => { view.root.findByType('form').props.onSubmit({ preventDefault }); });
  expect(preventDefault).toHaveBeenCalled();
};
const generateFrom = async (view: ReactTestRenderer, words: string) => {
  type(view, 'quick-flashcards-words', words);
  await press(view, 'Generate flashcard set');
};

beforeEach(() => {
  vi.clearAllMocks();
  writeText.mockResolvedValue(undefined);
  vi.stubGlobal('navigator', { clipboard: { writeText } });
  api.create.mockResolvedValue(generatedSet);
  api.send.mockResolvedValue({ success: true, setUrl, studentSent: true, teacherConfirmed: true });
});

afterEach(() => {
  act(() => renderer?.unmount());
  renderer = undefined;
  vi.unstubAllGlobals();
});

describe('QuickSendFlashcardsForm', () => {
  it('generates and copies inline in compact mode, then restores the example without losing the entered words', async () => {
    const onGenerated = vi.fn();
    const onReset = vi.fn();
    const view = mount(<QuickSendFlashcardsForm compact onGenerated={onGenerated} onReset={onReset} />);
    expect(field(view, 'quick-flashcards-words').props.rows).toBe(2);
    await generateFrom(view, 'trade-off; follow up on');
    expect(onGenerated).toHaveBeenCalledWith(generatedSet);
    expect(writeText).toHaveBeenCalledWith(setUrl);
    expect(linkField(view).props.value).toBe(setUrl);
    expect(textOf(view.root)).toContain('Link copied.');
    expect(dialogs(view)).toHaveLength(0);
    await press(view, 'Send by email');
    expect(dialogs(view)).toHaveLength(1);
    expect(textOf(dialogs(view)[0])).toContain('Send flashcards by email');
    expect(field(view, 'quick-flashcards-student-name').props.value).toBe('');
    expect(api.send).not.toHaveBeenCalled();
    await press(view, 'Reset to example');
    expect(onReset).toHaveBeenCalledTimes(1);
    expect(field(view, 'quick-flashcards-words').props.value).toBe('trade-off; follow up on');
  });

  it('does not call the generator without a word', async () => {
    const view = mount(<QuickSendFlashcardsForm />);
    await press(view, 'Generate flashcard set');
    expect(api.create).not.toHaveBeenCalled();
    expect(toast.error).toHaveBeenCalledWith('Paste at least one English word or phrase.');
  });

  it('sends the parsed terms, hands the set to the page and copies the link at once', async () => {
    const onGenerated = vi.fn();
    const view = mount(<QuickSendFlashcardsForm onGenerated={onGenerated} />);
    type(view, 'quick-flashcards-words', 'trade-off; follow up on, trade-off');
    expect(textOf(view.root)).toContain('2 of 12 cards');
    await press(view, 'Generate flashcard set');

    expect(api.create).toHaveBeenCalledWith(['trade-off', 'follow up on']);
    expect(onGenerated).toHaveBeenCalledWith(generatedSet);
    expect(linkField(view).props.value).toBe(setUrl);
    expect(writeText).toHaveBeenCalledWith(setUrl);
    expect(toast.success).toHaveBeenCalledWith('Flashcards link copied.');
    expect(textOf(view.root)).toContain('Your 2 flashcards are ready. Link copied.');
    expect(textOf(view.root)).toContain('Send by email');
    expect(dialogs(view)).toHaveLength(0);
  });

  it('keeps the link visible when the browser blocks the clipboard', async () => {
    writeText.mockRejectedValue(new Error('denied'));
    const view = mount(<QuickSendFlashcardsForm />);
    await generateFrom(view, 'deadline');

    expect(linkField(view).props.value).toBe(setUrl);
    expect(toast.error).toHaveBeenCalledWith('Select the link and copy it manually.');
    expect(textOf(view.root)).not.toContain('Link copied.');
  });

  it('copies the same study link through the icon after automatic copying fails', async () => {
    writeText.mockRejectedValueOnce(new Error('denied'));
    const view = mount(<QuickSendFlashcardsForm compact />);
    await generateFrom(view, 'deadline');
    const copyButton = () => view.root.findAll(item => item.type === 'button' && item.props['aria-label'] === 'Copy link')[0];
    expect(copyButton().props.title).toBe('Copy link');
    await act(async () => { copyButton().props.onClick(); });
    expect(writeText).toHaveBeenCalledTimes(2);
    expect(writeText).toHaveBeenLastCalledWith(setUrl);
    expect(copyButton().props.title).toBe('Link copied');
    expect(textOf(view.root)).toContain('Link copied.');
    expect(linkField(view).props.value).toBe(setUrl);
    expect(api.send).not.toHaveBeenCalled();
  });

  it('shows the service message and stays on the words when generation fails', async () => {
    api.create.mockRejectedValue(new Error('Flashcards could not be generated right now. Please try again.'));
    const onGenerated = vi.fn();
    const view = mount(<QuickSendFlashcardsForm onGenerated={onGenerated} />);
    await generateFrom(view, 'deadline');

    expect(toast.error).toHaveBeenCalledWith('Flashcards could not be generated right now. Please try again.');
    expect(onGenerated).not.toHaveBeenCalled();
    expect(writeText).not.toHaveBeenCalled();
    expect(field(view, 'quick-flashcards-words').props.value).toBe('deadline');
  });

  it('names the entries the generator left out', async () => {
    api.create.mockResolvedValue({ ...generatedSet, skippedTerms: ['asdfgh'] });
    const view = mount(<QuickSendFlashcardsForm />);
    await generateFrom(view, 'trade-off, asdfgh');
    expect(textOf(view.root)).toContain('Left out: asdfgh.');
  });

  it('requires a student name and a valid teacher email before sending', async () => {
    const view = mount(<QuickSendFlashcardsForm />);
    await generateFrom(view, 'deadline');
    await press(view, 'Send by email');

    await submitEmail(view);
    expect(toast.error).toHaveBeenCalledWith("Enter your student's first name.");
    type(view, 'quick-flashcards-student-name', 'Marta');
    type(view, 'quick-flashcards-student-email', 'not-an-email');
    await submitEmail(view);
    expect(toast.error).toHaveBeenCalledWith("Check the student's email or leave it empty.");
    type(view, 'quick-flashcards-student-email', '');
    await submitEmail(view);
    expect(toast.error).toHaveBeenCalledWith('Enter your email so you keep a copy of the link.');
    expect(api.send).not.toHaveBeenCalled();
    expect(dialogs(view)).toHaveLength(1);
  });

  it('sends the generated set to the student and confirms it', async () => {
    const view = mount(<QuickSendFlashcardsForm />);
    await generateFrom(view, 'deadline');
    await press(view, 'Send by email');
    type(view, 'quick-flashcards-student-name', ' Marta ');
    type(view, 'quick-flashcards-student-email', 'marta@example.com');
    type(view, 'quick-flashcards-teacher-email', 'anna@example.com');
    await submitEmail(view);

    expect(api.send).toHaveBeenCalledWith({ token: generatedSet.token, studentName: 'Marta', studentEmail: 'marta@example.com', teacherEmail: 'anna@example.com', teacherName: '' });
    expect(textOf(view.root)).toContain('Flashcards sent to Marta.');
    expect(textOf(view.root)).toContain('A copy of the link is in your inbox at anna@example.com.');
    expect(linkField(view).props.value).toBe(setUrl);
    expect(dialogs(view)).toHaveLength(0);
  });

  it('keeps the email window open with the entered details when sending fails', async () => {
    api.send.mockRejectedValue(new Error('This set has already been sent 3 times.'));
    const view = mount(<QuickSendFlashcardsForm compact />);
    await generateFrom(view, 'deadline');
    await press(view, 'Send by email');
    type(view, 'quick-flashcards-student-name', 'Marta');
    type(view, 'quick-flashcards-teacher-email', 'anna@example.com');
    await submitEmail(view);

    expect(toast.error).toHaveBeenCalledWith('This set has already been sent 3 times.');
    expect(dialogs(view)).toHaveLength(1);
    expect(field(view, 'quick-flashcards-student-name').props.value).toBe('Marta');
    expect(textOf(view.root)).not.toContain('Flashcards sent to');
  });

  it('returns to the words and tells the page to restore its example', async () => {
    const onReset = vi.fn();
    const view = mount(<QuickSendFlashcardsForm onReset={onReset} />);
    await generateFrom(view, 'deadline');
    await press(view, 'Change the words');

    expect(onReset).toHaveBeenCalledTimes(1);
    expect(field(view, 'quick-flashcards-words').props.value).toBe('deadline');
  });
});

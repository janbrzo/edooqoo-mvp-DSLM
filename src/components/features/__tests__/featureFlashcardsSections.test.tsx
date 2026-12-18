import React from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, create, type ReactTestInstance, type ReactTestRenderer } from 'react-test-renderer';
import { MemoryRouter } from 'react-router-dom';
import FeatureFlashcards from '@/pages/features/FeatureFlashcards';
import { QuickSendFlashcardsForm } from '@/components/landing/QuickSendFlashcardsForm';
import FlashcardLivePreview from '@/components/features/FlashcardLivePreview';
import type { PublicFlashcardSet } from '@/lib/flashcards/publicFlashcardsApi';
import {
  ACCOUNT_FLASHCARDS_COMPARISON,
  ACCOUNT_FLASHCARDS_WORKFLOW,
  FLASHCARDS_COMPARISON_SOURCES,
} from '@/constants/featureFlashcardsContent';

vi.mock('@/components/features/FeaturePageLayout', () => ({ default: ({ children }: { children: React.ReactNode }) => <main>{children}</main> }));
vi.mock('@/components/landing/QuickSendFlashcardsForm', () => ({ QuickSendFlashcardsForm: () => <div>Inline generator</div> }));
// The accordion needs browser animation frames; render its copy as plain text so it stays checked.
vi.mock('@/components/features/FeatureFAQ', () => ({
  default: ({ items }: { items: { question: string; answer: string }[] }) => (
    <div>{items.map(item => <p key={item.question}>{item.question} {item.answer}</p>)}</div>
  ),
}));
vi.mock('@/components/features/FeatureCTA', () => ({ default: () => null }));
vi.mock('@/components/features/DSLMBadge', () => ({ default: () => null }));
vi.mock('@/components/features/RelatedFeatures', () => ({ default: () => null }));
vi.mock('@/components/features/FeatureWorkflowMap', () => ({ default: () => null }));

let renderer: ReactTestRenderer | undefined;

const textOf = (node: ReactTestInstance | string): string =>
  typeof node === 'string' ? node : node.children.map(textOf).join('');

const mountPage = () => {
  act(() => {
    renderer = create(<MemoryRouter initialEntries={['/features/flashcards']}><FeatureFlashcards /></MemoryRouter>);
  });
  if (!renderer) throw new Error('Did not mount');
  return renderer.root;
};

afterEach(() => {
  act(() => renderer?.unmount());
  renderer = undefined;
});

describe('Flashcards feature page sections', () => {
  it('offers the compact inline generator beside the account copy without opening a dialog', () => {
    const root = mountPage();
    const form = root.findByType(QuickSendFlashcardsForm);
    expect(form.props.compact).toBe(true);
    expect(form.props.initialSet).toBeNull();
    expect(textOf(root)).toContain('Use your own words');
    expect(root.findAllByProps({ role: 'dialog' })).toHaveLength(0);
    expect(root.findByType(FlashcardLivePreview).props.storageKey).toBeUndefined();
    expect(root.findAllByType('a').some(link => link.props.href === '/signup')).toBe(true);
  });

  it('replaces the example with the generated cards and resets practice to the example', () => {
    const root = mountPage();
    const generated: PublicFlashcardSet = {
      token: 'abcdefghijklmnopqrstuvwx',
      setUrl: 'https://example.test/flashcards/shared/abcdefghijklmnopqrstuvwx',
      cards: [{ id: 'own-1', frontText: 'sign off on', frontExample: null, backText: 'Approve officially.', cefrLevel: 'B2' }],
      skippedTerms: [],
      expiresAt: '2027-01-17T00:00:00Z',
    };
    act(() => root.findByType(QuickSendFlashcardsForm).props.onGenerated(generated));
    expect(root.findByType(QuickSendFlashcardsForm).props.initialSet).toBe(generated);
    expect(textOf(root.findByType(FlashcardLivePreview))).toContain('sign off on');
    expect(textOf(root.findByType(FlashcardLivePreview))).toContain('Round 1 · Card 1 of 1');
    act(() => root.findByType(QuickSendFlashcardsForm).props.onReset());
    expect(root.findByType(QuickSendFlashcardsForm).props.initialSet).toBeNull();
    expect(textOf(root.findByType(FlashcardLivePreview))).toContain('Round 1 · Card 1 of 4');
    expect(textOf(root.findByType(FlashcardLivePreview))).not.toContain('sign off on');
  });

  it('shows the four account workflow steps in order', () => {
    const root = mountPage();
    const titles = root.findAllByType('h3').map(textOf);
    const stepTitles = ACCOUNT_FLASHCARDS_WORKFLOW.map(step => step.title);
    expect(titles.filter(title => stepTitles.includes(title))).toEqual(stepTitles);
  });

  it('renders every comparison row with all four options', () => {
    const root = mountPage();
    const table = root.findByType('table');
    const bodyRows = table.findByType('tbody').findAllByType('tr');
    expect(bodyRows).toHaveLength(ACCOUNT_FLASHCARDS_COMPARISON.length);
    for (const row of bodyRows) expect(row.findAllByType('td')).toHaveLength(4);
    expect(table.findByType('thead').findAllByType('th').map(textOf)).toEqual([
      'What to consider', 'Anki', 'Quizlet', 'Vocabulary notebook', 'Flashcards in your account',
    ]);
  });

  it('links the reference guide and the official competitor sources', () => {
    const root = mountPage();
    const hrefs = root.findAllByType('a').map(link => link.props.href);
    expect(hrefs.filter(href => href === '/spaced-repetition-flashcards-esl.html')).toHaveLength(1);
    for (const source of FLASHCARDS_COMPARISON_SOURCES) expect(hrefs).toContain(source.url);
  });

  it('describes only the two ratings the study session offers', () => {
    const text = textOf(mountPage());
    expect(text).not.toMatch(/Again\/Hard\/Good\/Easy/);
    expect(text).not.toMatch(/\b(Hard|Easy)\b/);
  });
});

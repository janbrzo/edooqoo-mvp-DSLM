import React from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, create, type ReactTestInstance, type ReactTestRenderer } from 'react-test-renderer';
import { Link, MemoryRouter, useLocation } from 'react-router-dom';
import type { PublicFlashcardSet } from '@/lib/flashcards/publicFlashcardsApi';

interface FormProps {
  onGenerated?: (set: PublicFlashcardSet) => void;
  onReset?: () => void;
  initialSet?: PublicFlashcardSet | null;
}
const form: { props?: FormProps } = {};

vi.mock('@/components/seo/PageSeo', () => ({ PageSeo: () => null }));
vi.mock('@/components/public/PublicWorkflowNav', () => ({ default: () => null }));
vi.mock('@/components/GlobalFooter', () => ({ default: () => null }));
vi.mock('@/components/ui/accordion', () => {
  const Pass = ({ children }: { children?: React.ReactNode }) => <div>{children}</div>;
  return { Accordion: Pass, AccordionItem: Pass, AccordionTrigger: Pass, AccordionContent: Pass };
});
vi.mock('@/components/landing/QuickSendFlashcardsForm', () => ({
  QuickSendFlashcardsForm: (props: FormProps) => { form.props = props; return null; },
}));

import FlashcardsPage from '../FlashcardsPage';
import { FLASHCARDS_PREVIEW_CARDS } from '@/constants/featureFlashcardsContent';

const GENERATED: PublicFlashcardSet = {
  token: 'abcdefghijklmnopqrstuvwx',
  setUrl: 'https://example.test/flashcards/shared/abcdefghijklmnopqrstuvwx',
  cards: [{ id: 'card-1', frontText: 'sign off on', frontExample: 'Legal must sign off on the contract.', backText: 'Approve something officially.', cefrLevel: 'B2' }],
  skippedTerms: [],
  expiresAt: '2027-01-14T00:00:00.000Z',
};

let renderer: ReactTestRenderer | undefined;
let currentLocation: ReturnType<typeof useLocation> | undefined;
const LocationProbe = () => { currentLocation = useLocation(); return null; };
const textOf = (node: ReactTestInstance | string): string => (typeof node === 'string' ? node : node.children.map(textOf).join(''));
const preview = (view: ReactTestRenderer) => textOf(view.root.findByProps({ 'data-testid': 'flashcard-live-preview' }));
const bridge = (view: ReactTestRenderer) => view.root.findAllByProps({ 'data-testid': 'flashcards-account-bridge' });

function mount() {
  act(() => {
    renderer = create(<MemoryRouter initialEntries={['/flashcards?source=home']}><FlashcardsPage /><LocationProbe /></MemoryRouter>);
  });
  if (!renderer) throw new Error('Page did not mount');
  return renderer;
}

afterEach(() => {
  act(() => renderer?.unmount());
  renderer = undefined;
  currentLocation = undefined;
  form.props = undefined;
});

describe('/flashcards no-account generator page', () => {
  it('starts with the example set beside the generator and no account prompt', () => {
    const view = mount();
    expect(preview(view)).toContain(FLASHCARDS_PREVIEW_CARDS[0].frontText);
    expect(preview(view)).toContain(`Card 1 of ${FLASHCARDS_PREVIEW_CARDS.length}`);
    expect(bridge(view)).toHaveLength(0);
    expect(form.props?.initialSet).toBeNull();
    expect(view.root.findAllByType('h1')).toHaveLength(1);
    expect(view.root.findAllByType('h2').map(textOf)).toContain('Use your own words');
    expect(view.root.findAllByProps({ role: 'dialog' })).toHaveLength(0);
  });

  it('replaces the example with the generated set and restores it when the words are changed', () => {
    const view = mount();
    act(() => form.props?.onGenerated?.(GENERATED));
    expect(preview(view)).toContain('sign off on');
    expect(preview(view)).toContain('Card 1 of 1');
    expect(preview(view)).not.toContain(FLASHCARDS_PREVIEW_CARDS[0].frontText);
    expect(form.props?.initialSet).toBe(GENERATED);

    act(() => form.props?.onReset?.());
    expect(preview(view)).toContain(FLASHCARDS_PREVIEW_CARDS[0].frontText);
    expect(bridge(view)).toHaveLength(0);
  });

  it('offers the account only after a set exists and returns to this page after signup', () => {
    const view = mount();
    act(() => form.props?.onGenerated?.(GENERATED));
    const note = bridge(view)[0];
    const action = note.findAllByType(Link).find(node => node.props.to === '/signup');
    if (!action) throw new Error('Account link missing');
    act(() => action.findByType('a').props.onClick({ button: 0, defaultPrevented: false, preventDefault: vi.fn() }));
    expect(currentLocation?.pathname).toBe('/signup');
    expect(currentLocation?.state).toEqual({ from: '/flashcards?source=home' });
  });
});

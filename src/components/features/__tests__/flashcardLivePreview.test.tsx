import React from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, create, type ReactTestInstance, type ReactTestRenderer } from 'react-test-renderer';
import { Link, MemoryRouter, useLocation } from 'react-router-dom';
import FlashcardLivePreview from '@/components/features/FlashcardLivePreview';
import FeatureFlashcards from '@/pages/features/FeatureFlashcards';
import { FLASHCARDS_PREVIEW_CARDS } from '@/constants/featureFlashcardsContent';

vi.mock('@/components/features/FeaturePageLayout', () => ({ default: ({ children }: { children: React.ReactNode }) => <main>{children}</main> }));
vi.mock('@/components/features/FeatureBenefits', () => ({ default: () => null }));
vi.mock('@/components/features/FeatureFAQ', () => ({ default: () => null }));
vi.mock('@/components/features/FeatureCTA', () => ({ default: () => null }));
vi.mock('@/components/features/DSLMBadge', () => ({ default: () => null }));
vi.mock('@/components/features/RelatedFeatures', () => ({ default: () => null }));
vi.mock('@/components/features/FeatureWorkflowMap', () => ({ default: () => null }));

const memoryStorage = () => {
  const data = new Map<string, string>();
  return {
    get length() { return data.size; },
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => { data.set(key, value); },
    removeItem: (key: string) => { data.delete(key); },
    clear: () => data.clear(),
  };
};

beforeEach(() => { vi.stubGlobal('localStorage', memoryStorage()); });

let renderer: ReactTestRenderer | undefined;
let currentLocation: ReturnType<typeof useLocation> | undefined;

const textOf = (node: ReactTestInstance | string): string =>
  typeof node === 'string' ? node : node.children.map(textOf).join('');

const mount = (element: React.ReactElement) => {
  act(() => { renderer = create(element); });
  if (!renderer) throw new Error('Did not mount');
  return renderer;
};

const press = (view: ReactTestRenderer, label: string) => {
  const button = view.root.findAllByType('button').find(node => textOf(node).startsWith(label));
  if (!button) throw new Error(`Button missing: ${label}`);
  act(() => button.props.onClick({}));
};

const pageText = (view: ReactTestRenderer) => textOf(view.root);

const rateAll = (view: ReactTestRenderer, label: string) => {
  FLASHCARDS_PREVIEW_CARDS.forEach(() => {
    press(view, 'Show answer');
    press(view, label);
  });
};

afterEach(() => {
  act(() => renderer?.unmount());
  renderer = undefined;
  currentLocation = undefined;
  vi.unstubAllGlobals();
});

describe('Flashcard live preview', () => {
  it('reveals the answer by clicking the card without rating or advancing it', () => {
    const view = mount(<FlashcardLivePreview />);
    const card = view.root.findByProps({ 'aria-label': 'Click card to show answer' });
    expect(card.props.role).toBe('button');
    expect(card.props.tabIndex).toBe(0);
    act(() => card.props.onClick());
    expect(pageText(view)).toContain(FLASHCARDS_PREVIEW_CARDS[0].backText);
    expect(pageText(view)).toContain('Round 1 · Card 1 of 4');
    expect(view.root.findAllByProps({ 'aria-label': 'Click card to show answer' })).toHaveLength(0);
    const revealedCard = view.root.findByProps({ 'aria-label': 'Click card to hide answer' });
    expect(revealedCard.props.role).toBe('button');
    expect(revealedCard.props.tabIndex).toBe(0);
    expect(revealedCard.props['aria-pressed']).toBe(true);
    act(() => revealedCard.props.onClick());
    expect(pageText(view)).not.toContain(FLASHCARDS_PREVIEW_CARDS[0].backText);
    expect(pageText(view)).toContain('Round 1 · Card 1 of 4');
    expect(view.root.findByProps({ 'aria-label': 'Click card to show answer' }).props['aria-pressed']).toBe(false);
    expect(localStorage.length).toBe(0);
    press(view, 'Show answer');
    expect(localStorage.length).toBe(0);
    press(view, 'I Know This');
    expect(pageText(view)).toContain('Round 1 · Card 2 of 4');
    expect(view.root.findByProps({ 'aria-label': 'Click card to show answer' }).props.tabIndex).toBe(0);
  });

  it.each(['Enter', ' '])('reveals the card with the %j key without advancing', key => {
    const view = mount(<FlashcardLivePreview />);
    const preventDefault = vi.fn();
    act(() => view.root.findByProps({ 'aria-label': 'Click card to show answer' }).props.onKeyDown({ key, preventDefault }));
    expect(preventDefault).toHaveBeenCalledOnce();
    expect(pageText(view)).toContain(FLASHCARDS_PREVIEW_CARDS[0].backText);
    expect(pageText(view)).toContain('Round 1 · Card 1 of 4');
    act(() => view.root.findByProps({ 'aria-label': 'Click card to hide answer' }).props.onKeyDown({ key, preventDefault }));
    expect(preventDefault).toHaveBeenCalledTimes(2);
    expect(pageText(view)).not.toContain(FLASHCARDS_PREVIEW_CARDS[0].backText);
    expect(pageText(view)).toContain('Round 1 · Card 1 of 4');
    expect(localStorage.length).toBe(0);
  });

  it('does not repeatedly flip the card while an activation key is held down', () => {
    const view = mount(<FlashcardLivePreview />);
    const preventDefault = vi.fn();
    act(() => view.root.findByProps({ 'aria-label': 'Click card to show answer' }).props.onKeyDown({ key: 'Enter', preventDefault }));
    act(() => view.root.findByProps({ 'aria-label': 'Click card to hide answer' }).props.onKeyDown({ key: 'Enter', repeat: true, preventDefault }));
    expect(pageText(view)).toContain(FLASHCARDS_PREVIEW_CARDS[0].backText);
    expect(pageText(view)).toContain('Round 1 · Card 1 of 4');
  });

  it('ignores unrelated keys on the card', () => {
    const view = mount(<FlashcardLivePreview />);
    const preventDefault = vi.fn();
    act(() => view.root.findByProps({ 'aria-label': 'Click card to show answer' }).props.onKeyDown({ key: 'ArrowRight', preventDefault }));
    expect(preventDefault).not.toHaveBeenCalled();
    expect(pageText(view)).not.toContain(FLASHCARDS_PREVIEW_CARDS[0].backText);
  });

  it('hides the answer until the visitor asks for it', () => {
    const view = mount(<FlashcardLivePreview />);
    const first = FLASHCARDS_PREVIEW_CARDS[0];
    expect(pageText(view)).toContain(first.frontText);
    expect(pageText(view)).not.toContain(first.backText);
    press(view, 'Show answer');
    expect(pageText(view)).toContain(first.backText);
    expect(pageText(view)).toContain('Next review in 1 day');
  });

  it('grows the review interval from 1 to 6 days across rounds and resets it after Again', () => {
    const view = mount(<FlashcardLivePreview />);
    rateAll(view, 'I Know This');
    expect(pageText(view).match(/Next review in 1 day/g)).toHaveLength(FLASHCARDS_PREVIEW_CARDS.length);

    press(view, 'Practise the next round');
    rateAll(view, 'I Know This');
    expect(pageText(view).match(/Next review in 6 days/g)).toHaveLength(FLASHCARDS_PREVIEW_CARDS.length);

    press(view, 'Practise the next round');
    press(view, 'Show answer');
    press(view, 'Again');
    press(view, 'Show answer');
    expect(pageText(view)).toContain('Next review in 15 days');
    press(view, 'I Know This');
    press(view, 'Show answer');
    press(view, 'I Know This');
    press(view, 'Show answer');
    press(view, 'I Know This');
    expect(pageText(view).match(/Next review in 1 day/g)).toHaveLength(1);
    expect(pageText(view).match(/Next review in 15 days/g)).toHaveLength(FLASHCARDS_PREVIEW_CARDS.length - 1);
  });

  it('starts over from the first card with no kept schedule', () => {
    const view = mount(<FlashcardLivePreview />);
    rateAll(view, 'I Know This');
    press(view, 'Start over');
    expect(pageText(view)).toContain('Round 1 · Card 1 of 4');
    press(view, 'Show answer');
    expect(pageText(view)).toContain('Next review in 1 day');
    expect(pageText(view)).not.toContain('6 days');
  });
});

describe('Flashcard live preview with generated cards', () => {
  const generated = [
    { id: 'g-1', frontText: 'sign off on', frontExample: null, backText: 'Give formal approval.', cefrLevel: null },
    { id: 'g-2', frontText: 'bottleneck', frontExample: 'Testing is the bottleneck this sprint.', backText: 'A point that slows a process down.', cefrLevel: 'B2' },
  ];

  it('shows the supplied cards instead of the example set, without an empty example or level', () => {
    const view = mount(<FlashcardLivePreview cards={generated} title="Vocabulary from your lesson" label="Your flashcard set" />);
    expect(pageText(view)).toContain('sign off on');
    expect(pageText(view)).toContain('Round 1 · Card 1 of 2');
    expect(pageText(view)).toContain('Vocabulary from your lesson');
    expect(pageText(view)).not.toContain(FLASHCARDS_PREVIEW_CARDS[0].frontText);
    expect(pageText(view)).not.toContain('vocabulary</');
    expect(pageText(view)).not.toContain('null');
    expect(pageText(view)).not.toContain('""');
  });

  it('restarts from the first card when the example is replaced by a generated set', () => {
    const view = mount(<FlashcardLivePreview />);
    press(view, 'Show answer');
    press(view, 'I Know This');
    expect(pageText(view)).toContain('Card 2 of 4');
    act(() => view.update(<FlashcardLivePreview cards={generated} />));
    expect(pageText(view)).toContain('Round 1 · Card 1 of 2');
    expect(pageText(view)).toContain('sign off on');
    expect(pageText(view)).not.toContain('Give formal approval.');
  });

  it('falls back to the example set when an empty set is supplied', () => {
    const view = mount(<FlashcardLivePreview cards={[]} />);
    expect(pageText(view)).toContain(FLASHCARDS_PREVIEW_CARDS[0].frontText);
  });

  it('keeps position and intervals in this browser for a shared link and ignores a damaged entry', () => {
    const key = 'edooqoo_public_flashcards_v1_test';
    localStorage.removeItem(key);
    const first = mount(<FlashcardLivePreview cards={generated} storageKey={key} />);
    press(first, 'Show answer');
    press(first, 'I Know This');
    act(() => first.unmount());
    renderer = undefined;

    const second = mount(<FlashcardLivePreview cards={generated} storageKey={key} />);
    expect(pageText(second)).toContain('Round 1 · Card 2 of 2');
    press(second, 'Show answer');
    press(second, 'I Know This');
    press(second, 'Practise the next round');
    press(second, 'Show answer');
    expect(pageText(second)).toContain('Next review in 6 days');
    act(() => second.unmount());
    renderer = undefined;

    localStorage.setItem(key, '{"round":"x","index":99}');
    const third = mount(<FlashcardLivePreview cards={generated} storageKey={key} />);
    expect(pageText(third)).toContain('Round 1 · Card 1 of 2');
    localStorage.removeItem(key);
  });

  it('never stores practice from the promotional preview', () => {
    const before = localStorage.length;
    const view = mount(<FlashcardLivePreview cards={generated} />);
    press(view, 'Show answer');
    press(view, 'I Know This');
    expect(localStorage.length).toBe(before);
  });
});

describe('Flashcards feature hero', () => {
  function LocationProbe() {
    currentLocation = useLocation();
    return null;
  }

  it('opens signup with the exact feature path and query as the return destination', () => {
    const view = mount(
      <MemoryRouter initialEntries={['/features/flashcards?source=toolkit']}>
        <FeatureFlashcards /><LocationProbe />
      </MemoryRouter>,
    );
    expect(view.root.findAllByType(FlashcardLivePreview)).toHaveLength(1);
    expect(view.root.findAllByType('h1')).toHaveLength(1);
    const action = view.root.findAllByType(Link).find(node => node.props.to === '/signup');
    if (!action) throw new Error('Account action missing');
    act(() => action.findByType('a').props.onClick({ button: 0, defaultPrevented: false, preventDefault: vi.fn() }));
    expect(currentLocation?.pathname).toBe('/signup');
    expect(currentLocation?.state).toEqual({ from: '/features/flashcards?source=toolkit' });
  });
});

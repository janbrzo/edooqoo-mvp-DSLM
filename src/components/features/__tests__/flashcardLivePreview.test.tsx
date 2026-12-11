import React from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, create, type ReactTestInstance, type ReactTestRenderer } from 'react-test-renderer';
import { Link, MemoryRouter, useLocation } from 'react-router-dom';
import FlashcardLivePreview from '@/components/features/FlashcardLivePreview';
import FeatureFlashcards from '@/pages/features/FeatureFlashcards';
import { FLASHCARDS_PREVIEW_CARDS } from '@/constants/featureFlashcardsContent';

vi.mock('@/components/features/FeaturePageLayout', () => ({ default: ({ children }: { children: React.ReactNode }) => <main>{children}</main> }));
vi.mock('@/components/features/FeatureBenefits', () => ({ default: () => null }));
vi.mock('@/components/features/FeatureSteps', () => ({ default: () => null }));
vi.mock('@/components/features/FeatureFAQ', () => ({ default: () => null }));
vi.mock('@/components/features/FeatureCTA', () => ({ default: () => null }));
vi.mock('@/components/features/DSLMBadge', () => ({ default: () => null }));
vi.mock('@/components/features/RelatedFeatures', () => ({ default: () => null }));
vi.mock('@/components/features/FeatureWorkflowMap', () => ({ default: () => null }));
vi.mock('@/components/features/FeatureComparisonTable', () => ({ default: () => null }));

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
});

describe('Flashcard live preview', () => {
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

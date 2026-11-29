import React from 'react';
import { afterEach, describe, expect, it } from 'vitest';
import { act, create, type ReactTestRenderer } from 'react-test-renderer';
import { PLACEMENT_PREVIEW_SLIDES } from '@/data/placementPreviewSlides';
import { PlacementQuestionSlider } from '@/components/placement/PlacementQuestionSlider';

import type { ReactTestInstance } from 'react-test-renderer';

function textContent(node: ReactTestInstance | string): string {
  if (typeof node === 'string') return node;
  return node.children.map((child) => textContent(child)).join('');
}

let renderer: ReactTestRenderer | undefined;

afterEach(() => {
  act(() => renderer?.unmount());
  renderer = undefined;
});

describe('PlacementQuestionSlider', () => {
  it('loads all 6 authentic adult placement preview slides from the real question bank', () => {
    expect(PLACEMENT_PREVIEW_SLIDES).toHaveLength(6);
    expect(PLACEMENT_PREVIEW_SLIDES.map((s) => s.id)).toEqual([
      'grammar',
      'vocabulary',
      'reading',
      'listening',
      'speaking',
      'profile',
    ]);
    const listening = PLACEMENT_PREVIEW_SLIDES.find((s) => s.id === 'listening');
    expect(listening?.audioUrl).toMatch(/^https:\/\//);
  });

  it('cycles through slides and checks local answers without network calls', () => {
    act(() => {
      renderer = create(<PlacementQuestionSlider />);
    });
    if (!renderer) throw new Error('Slider did not mount');

    const correctAnswer = PLACEMENT_PREVIEW_SLIDES[0]?.correctAnswer;
    if (!correctAnswer) throw new Error('First slide missing correctAnswer');

    const answerButton = renderer.root
      .findAllByType('button')
      .find((btn) => textContent(btn).includes(correctAnswer));
    expect(answerButton).toBeDefined();
    act(() => answerButton?.props.onClick());
    expect(answerButton?.props['aria-pressed']).toBe(true);

    const nextBtn = renderer.root.findByProps({ 'aria-label': 'Next question' });
    act(() => nextBtn.props.onClick());
    expect(JSON.stringify(renderer.toJSON())).toContain(PLACEMENT_PREVIEW_SLIDES[1]?.prompt);

    const studentLink = renderer.root.findAllByType('a').find((a) => a.props.href === '/welcome-test/demo');
    expect(studentLink?.props.target).toBe('_blank');
    expect(studentLink?.props.rel).toBe('noreferrer');
  });
});
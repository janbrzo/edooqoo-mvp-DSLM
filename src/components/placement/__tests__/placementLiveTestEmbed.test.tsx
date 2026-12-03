import React from 'react';
import { afterEach, describe, expect, it } from 'vitest';
import { act, create, type ReactTestRenderer } from 'react-test-renderer';
import { PlacementLiveTestEmbed } from '@/components/placement/PlacementLiveTestEmbed';
import { isEmbeddedPlacementPreview } from '@/components/GlobalFooter';

let renderer: ReactTestRenderer | undefined;

afterEach(() => {
  act(() => renderer?.unmount());
  renderer = undefined;
});

describe('PlacementLiveTestEmbed', () => {
  it('frames only the tokenless public demo test, never an invite or learner link', () => {
    act(() => {
      renderer = create(<PlacementLiveTestEmbed />);
    });
    if (!renderer) throw new Error('Embed did not mount');
    const frame = renderer.root.findByType('iframe');
    expect(frame.props.src).toBe('/welcome-test/demo?embed=1');
    expect(frame.props.src).not.toMatch(/invite|token/i);
  });

  it('drops the site footer only inside the framed demo preview', () => {
    expect(isEmbeddedPlacementPreview('/welcome-test/demo', '?embed=1')).toBe(true);
    expect(isEmbeddedPlacementPreview('/welcome-test/demo', '')).toBe(false);
    expect(isEmbeddedPlacementPreview('/welcome-test/some-invite-token', '?embed=1')).toBe(false);
    expect(isEmbeddedPlacementPreview('/placement-test', '?embed=1')).toBe(false);
  });
});

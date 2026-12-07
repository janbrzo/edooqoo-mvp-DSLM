import React from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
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

  it('keeps the embedded variant on the same tokenless student test', () => {
    act(() => { renderer = create(<PlacementLiveTestEmbed variant="embedded" />); });
    if (!renderer) throw new Error('Embed did not mount');
    expect(renderer.root.findByType('iframe').props.src).toBe('/welcome-test/demo?embed=1');
  });

  it('delegates sending to the supplied teacher action only after a click', () => {
    const onSendPlacement = vi.fn();
    act(() => { renderer = create(<PlacementLiveTestEmbed variant="embedded" showSendAction onSendPlacement={onSendPlacement} />); });
    if (!renderer) throw new Error('Embed did not mount');
    expect(onSendPlacement).not.toHaveBeenCalled();
    act(() => { renderer?.root.findByType('button').props.onClick(); });
    expect(onSendPlacement).toHaveBeenCalledTimes(1);
  });

  it('routes sending to the public send page when no callback is supplied', () => {
    act(() => { renderer = create(<PlacementLiveTestEmbed variant="embedded" showSendAction />); });
    if (!renderer) throw new Error('Embed did not mount');
    const sendLink = renderer.root.findAllByType('a').find(link => link.props.href === '/placement-test');
    expect(sendLink).toBeDefined();
  });

  it('does not expose a supplied send action until it is enabled', () => {
    const onSendPlacement = vi.fn();
    act(() => { renderer = create(<PlacementLiveTestEmbed onSendPlacement={onSendPlacement} />); });
    if (!renderer) throw new Error('Embed did not mount');
    expect(renderer.root.findAllByType('button')).toHaveLength(0);
    expect(onSendPlacement).not.toHaveBeenCalled();
  });
});

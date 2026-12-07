import React from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, create, type ReactTestRenderer } from 'react-test-renderer';
import { PlacementLiveTestEmbed } from '@/components/placement/PlacementLiveTestEmbed';
import { isEmbeddedPlacementPreview } from '@/components/GlobalFooter';
import { PUBLIC_PLACEMENT_FLUSH_EVENT, type PublicPlacementFlushDetail } from '@/lib/welcomeTest/publicPlacementHandoff';

let renderer: ReactTestRenderer | undefined;

afterEach(() => {
  act(() => renderer?.unmount());
  renderer = undefined;
});

describe.each(['card', 'embedded'] as const)('%s preview full-screen actions', (variant) => {
  function mountFrame(frameWindow: EventTarget, onSendPlacement = vi.fn()) {
    act(() => {
      renderer = create(<PlacementLiveTestEmbed variant={variant} showSendAction onSendPlacement={onSendPlacement} />, {
        createNodeMock: node => node.type === 'iframe' ? { contentWindow: frameWindow } : null,
      });
    });
    if (!renderer) throw new Error('Embed did not mount');
    const link = renderer.root.findAllByType('a').find(node => node.props.href === '/welcome-test/demo');
    if (!link) throw new Error('Full test action missing');
    return { view: renderer, link, onSendPlacement };
  }

  it.each([
    { name: 'regular click', handler: 'onClick', type: 'click', button: 0 },
    { name: 'keyboard activation', handler: 'onClick', type: 'click', button: 0, detail: 0 },
    { name: 'Control click', handler: 'onClick', type: 'click', button: 0, ctrlKey: true },
    { name: 'Command click', handler: 'onClick', type: 'click', button: 0, metaKey: true },
    { name: 'middle click', handler: 'onAuxClick', type: 'auxclick', button: 1 },
  ])('requests a save before allowing native $name navigation', ({ handler, ...input }) => {
    const frameWindow = new EventTarget();
    const flush = vi.fn((event: Event) => {
      (event as CustomEvent<PublicPlacementFlushDetail>).detail.saved = true;
    });
    frameWindow.addEventListener(PUBLIC_PLACEMENT_FLUSH_EVENT, flush);
    const { link, onSendPlacement } = mountFrame(frameWindow);
    const preventDefault = vi.fn();
    act(() => { link.props[handler]({ ...input, preventDefault }); });
    expect(flush).toHaveBeenCalledTimes(1);
    expect(preventDefault).not.toHaveBeenCalled();
    expect(onSendPlacement).not.toHaveBeenCalled();
  });

  it('ignores right clicks without requesting a save or preventing the context menu', () => {
    const frameWindow = new EventTarget();
    const flush = vi.fn();
    frameWindow.addEventListener(PUBLIC_PLACEMENT_FLUSH_EVENT, flush);
    const { link } = mountFrame(frameWindow);
    const preventDefault = vi.fn();
    act(() => { link.props.onAuxClick({ type: 'auxclick', button: 2, preventDefault }); });
    expect(flush).not.toHaveBeenCalled();
    expect(preventDefault).not.toHaveBeenCalled();
  });

  it('blocks navigation without a ready framed-test save listener', () => {
    const { link } = mountFrame(new EventTarget());
    const preventDefault = vi.fn();
    act(() => { link.props.onClick({ type: 'click', button: 0, preventDefault }); });
    expect(preventDefault).toHaveBeenCalledTimes(1);
  });

  it('blocks failed saves for both primary and middle clicks, then allows a successful retry', () => {
    const frameWindow = new EventTarget();
    let saved = false;
    const flush = vi.fn((event: Event) => {
      (event as CustomEvent<PublicPlacementFlushDetail>).detail.saved = saved;
    });
    frameWindow.addEventListener(PUBLIC_PLACEMENT_FLUSH_EVENT, flush);
    const { link, view, onSendPlacement } = mountFrame(frameWindow);
    const preventDefault = vi.fn();
    act(() => { link.props.onClick({ type: 'click', button: 0, preventDefault }); });
    act(() => { link.props.onAuxClick({ type: 'auxclick', button: 1, preventDefault }); });
    expect(preventDefault).toHaveBeenCalledTimes(2);
    // A local storage failure must not disable the separate teacher send action.
    act(() => { view.root.findByType('button').props.onClick(); });
    expect(onSendPlacement).toHaveBeenCalledTimes(1);
    saved = true;
    act(() => { link.props.onClick({ type: 'click', button: 0, preventDefault }); });
    expect(preventDefault).toHaveBeenCalledTimes(2);
    expect(flush).toHaveBeenCalledTimes(3);
  });

  it('blocks navigation when the frame boundary cannot be accessed', () => {
    const frameWindow = new EventTarget();
    const dispatch = vi.spyOn(frameWindow, 'dispatchEvent').mockImplementation(() => { throw new Error('Frame unavailable'); });
    const { link } = mountFrame(frameWindow);
    const preventDefault = vi.fn();
    act(() => { link.props.onClick({ type: 'click', button: 0, preventDefault }); });
    expect(dispatch).toHaveBeenCalledTimes(1);
    expect(preventDefault).toHaveBeenCalledTimes(1);
  });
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

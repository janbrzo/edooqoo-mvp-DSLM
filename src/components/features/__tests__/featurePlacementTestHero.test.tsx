import React from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, create, type ReactTestRenderer } from 'react-test-renderer';
import { Link, MemoryRouter, useLocation } from 'react-router-dom';
import FeaturePlacementTest from '@/pages/features/FeaturePlacementTest';
import { PlacementLiveTestEmbed } from '@/components/placement/PlacementLiveTestEmbed';
import { PUBLIC_PLACEMENT_FLUSH_EVENT, type PublicPlacementFlushDetail } from '@/lib/welcomeTest/publicPlacementHandoff';

vi.mock('@/components/features/FeaturePageLayout', () => ({ default: ({ children }: { children: React.ReactNode }) => <main>{children}</main> }));
vi.mock('@/components/landing/QuickSendPlacementForm', () => ({ QuickSendPlacementForm: () => null }));
vi.mock('@/components/features/FeatureBenefits', () => ({ default: () => null }));
vi.mock('@/components/features/FeatureSteps', () => ({ default: () => null }));
vi.mock('@/components/features/FeatureFAQ', () => ({ default: () => null }));
vi.mock('@/components/features/FeatureCTA', () => ({ default: () => null }));
vi.mock('@/components/features/DSLMBadge', () => ({ default: () => null }));
vi.mock('@/components/features/RelatedFeatures', () => ({ default: () => null }));
vi.mock('@/components/features/FeatureWorkflowMap', () => ({ default: () => null }));
vi.mock('@/components/features/FeatureReferenceLink', () => ({ default: () => null }));

let renderer: ReactTestRenderer | undefined;
let currentLocation: ReturnType<typeof useLocation> | undefined;

function LocationProbe() {
  currentLocation = useLocation();
  return null;
}

function mount(frameWindow = new EventTarget()) {
  act(() => {
    renderer = create(
      <MemoryRouter initialEntries={['/features/placement-test?source=toolkit']}>
        <FeaturePlacementTest /><LocationProbe />
      </MemoryRouter>,
      { createNodeMock: node => node.type === 'iframe' ? { contentWindow: frameWindow } : null },
    );
  });
  if (!renderer) throw new Error('Feature page did not mount');
  return renderer;
}

afterEach(() => {
  act(() => renderer?.unmount());
  renderer = undefined;
  currentLocation = undefined;
});

describe('Account Placement Test hero integration', () => {
  it('opens signup with the exact feature path and query as the return destination', () => {
    const view = mount();
    const action = view.root.findAllByType(Link).find(node => node.props.to === '/signup');
    if (!action) throw new Error('Account action missing');
    const anchor = action.findByType('a');
    act(() => anchor.props.onClick({ button: 0, defaultPrevented: false, preventDefault: vi.fn() }));
    expect(currentLocation?.pathname).toBe('/signup');
    expect(currentLocation?.state).toEqual({ from: '/features/placement-test?source=toolkit' });
  });

  it('keeps the no-account action independent of signup and learner assignment', () => {
    const view = mount();
    const action = view.root.findAllByType(Link).find(node => node.props.to === '/placement-test');
    if (!action) throw new Error('Public test action missing');
    act(() => action.findByType('a').props.onClick({ button: 0, defaultPrevented: false, preventDefault: vi.fn() }));
    expect(currentLocation?.pathname).toBe('/placement-test');
    expect(currentLocation?.state).toBeNull();
    expect(currentLocation?.search).toBe('');
  });

  it('reuses the tokenless preview and requests a local save before opening the full test', () => {
    const frameWindow = new EventTarget();
    const save = vi.fn((event: Event) => {
      (event as CustomEvent<PublicPlacementFlushDetail>).detail.saved = true;
    });
    frameWindow.addEventListener(PUBLIC_PLACEMENT_FLUSH_EVENT, save);
    const view = mount(frameWindow);
    expect(view.root.findByType('iframe').props.src).toBe('/welcome-test/demo?embed=1');
    expect(view.root.findByType(PlacementLiveTestEmbed).props.showSendAction).toBeUndefined();
    expect(save).not.toHaveBeenCalled();
    const open = view.root.findAllByType('a').find(node => node.props.href === '/welcome-test/demo');
    if (!open) throw new Error('Full test action missing');
    const preventDefault = vi.fn();
    act(() => open.props.onClick({ type: 'click', button: 0, preventDefault }));
    expect(save).toHaveBeenCalledTimes(1);
    expect(preventDefault).not.toHaveBeenCalled();
    expect(currentLocation?.pathname).toBe('/features/placement-test');
  });
});
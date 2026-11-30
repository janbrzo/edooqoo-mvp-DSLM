import React from 'react';
import { act, create, type ReactTestRenderer } from 'react-test-renderer';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { PlacementReportExample } from '@/components/placement/PlacementReportExample';

const boundaries = vi.hoisted(() => ({
  getPlacementReport: vi.fn(),
  generatePlacementNextSteps: vi.fn(),
  generatePlacementLearningPath: vi.fn(),
  from: vi.fn(),
  rpc: vi.fn(),
  invoke: vi.fn(),
}));

vi.mock('@/lib/welcomeTest/placementReportApi', () => boundaries);
vi.mock('@/integrations/supabase/client', () => ({ supabase: {
  from: boundaries.from,
  rpc: boundaries.rpc,
  functions: { invoke: boundaries.invoke },
} }));

let renderer: ReactTestRenderer | undefined;
afterEach(() => {
  act(() => renderer?.unmount());
  renderer = undefined;
  vi.unstubAllGlobals();
  vi.clearAllMocks();
});

describe('public placement report example isolation', () => {
  it('mounts, updates and unmounts without reading learner records or requesting AI generation', () => {
    const fetch = vi.fn(() => { throw new Error('The public example must not access the network'); });
    vi.stubGlobal('fetch', fetch);
    vi.stubGlobal('requestAnimationFrame', () => 1);
    vi.stubGlobal('cancelAnimationFrame', vi.fn());
    act(() => { renderer = create(<PlacementReportExample />); });
    act(() => { renderer?.update(<PlacementReportExample />); });
    act(() => { renderer?.unmount(); });
    renderer = undefined;
    expect(fetch).not.toHaveBeenCalled();
    expect(boundaries.getPlacementReport).not.toHaveBeenCalled();
    expect(boundaries.generatePlacementNextSteps).not.toHaveBeenCalled();
    expect(boundaries.generatePlacementLearningPath).not.toHaveBeenCalled();
    expect(boundaries.from).not.toHaveBeenCalled();
    expect(boundaries.rpc).not.toHaveBeenCalled();
    expect(boundaries.invoke).not.toHaveBeenCalled();
  });
});
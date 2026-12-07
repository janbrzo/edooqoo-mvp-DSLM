import React from 'react';
import { act, create, type ReactTestRenderer } from 'react-test-renderer';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useWelcomeTest } from '@/hooks/useWelcomeTest';
import { loadPublicPlacementSession, savePublicPlacementSession } from '@/lib/welcomeTest/publicPlacementTest';
import { flushEmbeddedPlacementSession, flushPlacementPreviewOnPage, PUBLIC_PLACEMENT_FLUSH_EVENT, shouldShowPlacementInstructions } from '@/lib/welcomeTest/publicPlacementHandoff';
import { PlacementLiveTestEmbed } from '@/components/placement/PlacementLiveTestEmbed';
import { QuickSendPlacementForm } from '@/components/landing/QuickSendPlacementForm';
import { PUBLIC_PLACEMENT_STORAGE_KEY } from '@/lib/welcomeTest/publicPlacementTest';

const boundary = vi.hoisted(() => ({ rpc: vi.fn() }));
vi.mock('@/integrations/supabase/client', () => ({ supabase: { rpc: boundary.rpc } }));
vi.mock('@/hooks/useWelcomeTestIntegrity', () => ({ consumeWelcomeTestIntegrity: vi.fn() }));
vi.mock('@/lib/welcomeTest/publicPlacementRecordings', () => ({
  loadPublicPlacementRecordings: async () => ({}), clearPublicPlacementRecordings: vi.fn(),
  deletePublicPlacementRecording: vi.fn(), savePublicPlacementRecording: vi.fn(),
}));
vi.mock('sonner', () => ({ toast: { success: vi.fn(), error: vi.fn() } }));

let renderer: ReactTestRenderer | undefined;
let hook: ReturnType<typeof useWelcomeTest> | undefined;
let frameWindow: Window;

function Probe() { hook = useWelcomeTest({ shareToken: 'demo' }); return null; }
function session() { if (!hook) throw new Error('Hook not mounted'); return hook; }

beforeEach(() => {
  boundary.rpc.mockClear();
  const storage = new Map<string, string>();
  vi.stubGlobal('localStorage', {
    getItem: (key: string) => storage.get(key) ?? null,
    setItem: (key: string, value: string) => storage.set(key, value),
    removeItem: (key: string) => storage.delete(key),
  });
  const target = Object.assign(new EventTarget(), { location: { hash: '' }, history: { replaceState: vi.fn() } });
  frameWindow = target as unknown as Window;
  vi.stubGlobal('window', target);
  vi.stubGlobal('document', new EventTarget());
});
afterEach(async () => {
  await act(async () => renderer?.unmount());
  renderer = undefined; hook = undefined;
  vi.unstubAllGlobals();
});

describe('public placement full-screen handoff', () => {
  it('saves the last typed answer synchronously before the React autosave effect', async () => {
    await act(async () => { renderer = create(<Probe />); });
    act(() => {
      session().saveAnswer('wt_q41', 'My next lesson should practise project updates.');
      expect(session().flushPublicSession()).toBe(true);
      expect(loadPublicPlacementSession()?.answers.wt_q41).toBe('My next lesson should practise project updates.');
    });
    expect(boundary.rpc).not.toHaveBeenCalled();
  });

  it('restores the exact saved section, question and selected answer in a new mount', async () => {
    await act(async () => { renderer = create(<Probe />); });
    await act(async () => {
      session().saveAnswer('wt_q1', 'I can talk about most topics, but I make grammar mistakes and miss some words');
      await session().goToQuestionInSection(3, 2);
    });
    act(() => { expect(session().flushPublicSession()).toBe(true); });
    expect(loadPublicPlacementSession()?.currentSectionIndex).toBe(3);
    expect(loadPublicPlacementSession()?.currentQuestionIndex).toBe(2);
    const questionId = session().currentQuestion?.id;
    await act(async () => { renderer?.unmount(); renderer = create(<Probe />); });
    expect(session().currentQuestion?.id).toBe(questionId);
    expect(session().currentSectionIndex).toBe(3);
    expect(session().currentQuestionIndex).toBe(2);
    expect(session().answers.wt_q1).toBe('I can talk about most topics, but I make grammar mistakes and miss some words');
    expect(boundary.rpc).not.toHaveBeenCalled();
  });

  it('does not overwrite a read-only shared-result session during handoff', async () => {
    savePublicPlacementSession({ answers: { wt_q1: 'Keep this answer' }, currentSectionIndex: 0, currentQuestionIndex: 0, completedAt: null, result: null });
    window.location.hash = '#placement-result=invalid';
    await act(async () => { renderer = create(<Probe />); });
    expect(session().flushPublicSession()).toBe(false);
    expect(loadPublicPlacementSession()?.answers.wt_q1).toBe('Keep this answer');
  });

  it('restarts at the first question instead of preserving the previous adaptive anchor', async () => {
    await act(async () => { renderer = create(<Probe />); });
    await act(async () => {
      session().saveAnswer('wt_q1', 'I can talk about most topics, but I make grammar mistakes and miss some words');
      await session().goToQuestionInSection(7, 6);
    });
    expect(session().currentSectionIndex).toBe(7);
    await act(async () => { await session().resetPublicTest(); });
    expect(session().currentSectionIndex).toBe(0);
    expect(session().currentQuestionIndex).toBe(0);
    expect(session().currentQuestion?.id).toBe('wt_q1');
    expect(session().answers).toEqual({});
    expect(session().publicResult).toBeNull();
    expect(loadPublicPlacementSession()?.currentSectionIndex).toBe(0);
    expect(loadPublicPlacementSession()?.answers).toEqual({});
    expect(boundary.rpc).not.toHaveBeenCalled();
  });

  it('requires a positive synchronous acknowledgement from the iframe', () => {
    expect(flushEmbeddedPlacementSession(frameWindow)).toBe(false);
    frameWindow.addEventListener(PUBLIC_PLACEMENT_FLUSH_EVENT, event => {
      (event as CustomEvent<{ saved: boolean }>).detail.saved = true;
    });
    expect(flushEmbeddedPlacementSession(frameWindow)).toBe(true);
    expect(flushEmbeddedPlacementSession(null)).toBe(false);
  });

  it('blocks navigation when browser storage fails', async () => {
    await act(async () => { renderer = create(<Probe />); });
    vi.stubGlobal('localStorage', { setItem: () => { throw new Error('Storage denied'); } });
    act(() => { expect(session().flushPublicSession()).toBe(false); });
    expect(session().publicStorageError).not.toBeNull();
    await act(async () => { renderer?.unmount(); renderer = create(<PlacementLiveTestEmbed />); });
    const preventDefault = vi.fn();
    act(() => renderer?.root.findByType('a').props.onClick({ type: 'click', button: 0, preventDefault }));
    expect(preventDefault).toHaveBeenCalledTimes(1);
  });

  it('preserves native modifier and middle-click navigation after a successful flush', () => {
    frameWindow.addEventListener(PUBLIC_PLACEMENT_FLUSH_EVENT, event => {
      (event as CustomEvent<{ saved: boolean }>).detail.saved = true;
    });
    act(() => { renderer = create(<PlacementLiveTestEmbed />, { createNodeMock: node => node.type === 'iframe' ? { contentWindow: frameWindow } : null }); });
    const preventDefault = vi.fn();
    act(() => renderer?.root.findByType('a').props.onClick({ type: 'click', button: 0, ctrlKey: true, preventDefault }));
    act(() => renderer?.root.findByType('a').props.onAuxClick({ type: 'auxclick', button: 1, preventDefault }));
    expect(preventDefault).not.toHaveBeenCalled();
  });
});

describe('public placement progress shared between the preview and the full test', () => {
  const answer = 'I can talk about most topics, but I make grammar mistakes and miss some words';
  const storageEvent = (key: string | null) => Object.assign(new Event('storage'), { key });

  it('shows progress made in another tab without writing a stale copy back', async () => {
    await act(async () => { renderer = create(<Probe />); });
    expect(session().currentSectionIndex).toBe(0);
    // Another tab (the full-screen test) answered and moved on.
    savePublicPlacementSession({ answers: { wt_q1: answer }, currentSectionIndex: 3, currentQuestionIndex: 2, completedAt: null, result: null });
    const writes = vi.spyOn(localStorage, 'setItem');
    await act(async () => { window.dispatchEvent(storageEvent(PUBLIC_PLACEMENT_STORAGE_KEY)); });
    expect(session().answers.wt_q1).toBe(answer);
    expect(session().currentSectionIndex).toBe(3);
    expect(session().currentQuestionIndex).toBe(2);
    expect(writes).not.toHaveBeenCalled();
    // This tab's own next step is saved again.
    await act(async () => { await session().goToQuestionInSection(3, 3); });
    expect(writes).toHaveBeenCalled();
    expect(loadPublicPlacementSession()?.currentQuestionIndex).toBe(3);
    expect(boundary.rpc).not.toHaveBeenCalled();
  });

  it('returns to the first question when the other tab starts a new test', async () => {
    savePublicPlacementSession({ answers: { wt_q1: answer }, currentSectionIndex: 3, currentQuestionIndex: 2, completedAt: null, result: null });
    await act(async () => { renderer = create(<Probe />); });
    expect(session().currentSectionIndex).toBe(3);
    localStorage.removeItem(PUBLIC_PLACEMENT_STORAGE_KEY);
    await act(async () => { window.dispatchEvent(storageEvent(PUBLIC_PLACEMENT_STORAGE_KEY)); });
    expect(session().currentSectionIndex).toBe(0);
    expect(session().currentQuestionIndex).toBe(0);
    expect(session().answers).toEqual({});
  });

  it('ignores storage changes that belong to other features', async () => {
    await act(async () => { renderer = create(<Probe />); });
    savePublicPlacementSession({ answers: { wt_q1: answer }, currentSectionIndex: 3, currentQuestionIndex: 2, completedAt: null, result: null });
    await act(async () => { window.dispatchEvent(storageEvent('some_other_key')); });
    expect(session().currentSectionIndex).toBe(0);
  });

  it('lets a full-test link open when the page has no started preview, and requires a save from a started one', () => {
    expect(flushPlacementPreviewOnPage({ querySelector: () => null })).toBe(true);
    const page = { querySelector: () => ({ contentWindow: frameWindow }) } as unknown as Pick<ParentNode, 'querySelector'>;
    expect(flushPlacementPreviewOnPage(page)).toBe(true);
    let saved = false;
    frameWindow.addEventListener(PUBLIC_PLACEMENT_FLUSH_EVENT, event => {
      const detail = (event as CustomEvent<{ saved: boolean; received?: boolean }>).detail;
      detail.received = true; detail.saved = saved;
    });
    expect(flushPlacementPreviewOnPage(page)).toBe(false);
    saved = true;
    expect(flushPlacementPreviewOnPage(page)).toBe(true);
  });

  it('"Try full test as student" saves the preview first and stays on the page when the save fails', () => {
    let saved = true;
    const flushed = vi.fn();
    frameWindow.addEventListener(PUBLIC_PLACEMENT_FLUSH_EVENT, event => {
      const detail = (event as CustomEvent<{ saved: boolean; received?: boolean }>).detail;
      flushed(); detail.received = true; detail.saved = saved;
    });
    vi.stubGlobal('document', Object.assign(new EventTarget(), { querySelector: () => ({ contentWindow: frameWindow }) }));
    act(() => { renderer = create(<QuickSendPlacementForm showTryFullTest />); });
    const link = renderer!.root.findAllByType('a').find(node => node.props.href === '/welcome-test/demo');
    if (!link) throw new Error('Full test link missing');
    const preventDefault = vi.fn();
    act(() => link.props.onClick({ type: 'click', button: 0, preventDefault }));
    expect(flushed).toHaveBeenCalledTimes(1);
    expect(preventDefault).not.toHaveBeenCalled();
    saved = false;
    act(() => link.props.onAuxClick({ type: 'auxclick', button: 1, preventDefault }));
    expect(preventDefault).toHaveBeenCalledTimes(1);
  });
});

describe('placement instructions on resume', () => {
  const fresh = { loading: false, instructionsSeen: false, answeredCount: 0, sectionIndex: 0, questionIndex: 0 };
  it('does not flash instructions while the session loads', () => {
    expect(shouldShowPlacementInstructions({ ...fresh, loading: true })).toBe(false);
    expect(shouldShowPlacementInstructions(fresh)).toBe(true);
  });
  it('resumes answered or skipped-question progress without instructions', () => {
    expect(shouldShowPlacementInstructions({ ...fresh, answeredCount: 1 })).toBe(false);
    expect(shouldShowPlacementInstructions({ ...fresh, questionIndex: 4 })).toBe(false);
    expect(shouldShowPlacementInstructions({ ...fresh, sectionIndex: 2 })).toBe(false);
  });
});

describe('embedded preview handoff with the real public-session hook', () => {
  function mountPreview() {
    renderer = create(<><Probe /><PlacementLiveTestEmbed variant="embedded" showSendAction /></>, {
      createNodeMock: node => node.type === 'iframe' ? { contentWindow: frameWindow } : null,
    });
    frameWindow.addEventListener(PUBLIC_PLACEMENT_FLUSH_EVENT, event => {
      const detail = (event as CustomEvent<{ received: boolean; saved: boolean }>).detail;
      detail.received = true;
      detail.saved = session().flushPublicSession();
    });
  }

  function openFullTest(preventDefault: ReturnType<typeof vi.fn>) {
    if (!renderer) throw new Error('Preview not mounted');
    const link = renderer.root.findAllByType('a').find(node => node.props.href === '/welcome-test/demo');
    if (!link) throw new Error('Full test action missing');
    link.props.onClick({ type: 'click', button: 0, preventDefault });
  }

  it('persists the latest typed answer through the embedded link before autosave and restores its position', async () => {
    await act(async () => { mountPreview(); });
    await act(async () => { await session().goToQuestionInSection(3, 2); });
    const answer = 'I need to explain project risks clearly in English.';
    const preventDefault = vi.fn();
    act(() => {
      session().saveAnswer('wt_q41', answer);
      openFullTest(preventDefault);
      expect(loadPublicPlacementSession()?.answers.wt_q41).toBe(answer);
      expect(loadPublicPlacementSession()?.currentSectionIndex).toBe(3);
      expect(loadPublicPlacementSession()?.currentQuestionIndex).toBe(2);
    });
    expect(preventDefault).not.toHaveBeenCalled();
    const questionId = session().currentQuestion?.id;
    await act(async () => { renderer?.unmount(); renderer = create(<Probe />); });
    expect(session().answers.wt_q41).toBe(answer);
    expect(session().currentSectionIndex).toBe(3);
    expect(session().currentQuestionIndex).toBe(2);
    expect(session().currentQuestion?.id).toBe(questionId);
    expect(boundary.rpc).not.toHaveBeenCalled();
  });

  it('uses the actual storage-failure result to block the embedded link and keeps the pending answer for retry', async () => {
    await act(async () => { mountPreview(); });
    const originalStorage = localStorage;
    vi.stubGlobal('localStorage', {
      getItem: originalStorage.getItem,
      setItem: () => { throw new Error('Storage denied'); },
      removeItem: originalStorage.removeItem,
    });
    const answer = 'Keep this answer until browser storage is available.';
    const preventDefault = vi.fn();
    act(() => { session().saveAnswer('wt_q41', answer); openFullTest(preventDefault); });
    expect(preventDefault).toHaveBeenCalledTimes(1);
    expect(session().publicStorageError).not.toBeNull();
    expect(session().answers.wt_q41).toBe(answer);
    vi.stubGlobal('localStorage', originalStorage);
    act(() => { openFullTest(preventDefault); });
    expect(preventDefault).toHaveBeenCalledTimes(1);
    expect(loadPublicPlacementSession()?.answers.wt_q41).toBe(answer);
    expect(boundary.rpc).not.toHaveBeenCalled();
  });
});
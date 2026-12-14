import React from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, create, type ReactTestInstance, type ReactTestRenderer } from 'react-test-renderer';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const { getSet } = vi.hoisted(() => ({ getSet: vi.fn() }));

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


vi.mock('react-helmet-async', () => ({ Helmet: () => null }));
vi.mock('@/lib/flashcards/publicFlashcardsApi', () => {
  class ServiceError extends Error {
    constructor(message: string, public status: number | null) { super(message); }
  }
  return {
    PUBLIC_FLASHCARD_TOKEN_PATTERN: /^[A-Za-z0-9_-]{20,64}$/,
    PublicFlashcardsError: ServiceError,
    getPublicFlashcardSet: (token: string) => getSet(token),
  };
});

import PublicFlashcardSetPage from '../PublicFlashcardSetPage';
import { PublicFlashcardsError } from '@/lib/flashcards/publicFlashcardsApi';

const TOKEN = 'abcdefghijklmnopqrstuvwx';
let renderer: ReactTestRenderer | undefined;

const textOf = (node: ReactTestInstance | string): string =>
  typeof node === 'string' ? node : node.children.map(textOf).join('');

async function open(path: string) {
  const client = new QueryClient();
  await act(async () => {
    renderer = create(
      <QueryClientProvider client={client}>
        <MemoryRouter initialEntries={[path]}>
          <Routes><Route path="/flashcards/shared/:token" element={<PublicFlashcardSetPage />} /></Routes>
        </MemoryRouter>
      </QueryClientProvider>,
    );
  });
  await act(async () => { await new Promise((resolve) => setTimeout(resolve, 25)); });
  if (!renderer) throw new Error('Page not mounted');
  return renderer;
}

beforeEach(() => { getSet.mockReset(); vi.stubGlobal('localStorage', memoryStorage()); });
afterEach(() => { act(() => renderer?.unmount()); renderer = undefined; vi.unstubAllGlobals(); });

describe('shared flashcard study page', () => {
  it('lets the student practise the cards behind a valid link', async () => {
    getSet.mockResolvedValue({
      cards: [{ id: 'c-1', frontText: 'trade-off', frontExample: null, backText: 'A balance between two things.', cefrLevel: 'C1' }],
      studentName: 'Marta',
      teacherName: 'Anna',
      expiresAt: '2027-01-13T00:00:00.000Z',
    });
    const view = await open(`/flashcards/shared/${TOKEN}`);
    expect(getSet).toHaveBeenCalledWith(TOKEN);
    const text = textOf(view.root);
    expect(text).toContain('Marta, here are your flashcards');
    expect(text).toContain('prepared by Anna');
    expect(text).toContain('trade-off');
    expect(text).not.toContain('A balance between two things.');
    expect(text).not.toContain('@');
  });

  it('never asks the server about a malformed link', async () => {
    const view = await open('/flashcards/shared/short');
    expect(getSet).not.toHaveBeenCalled();
    expect(textOf(view.root)).toContain('This flashcard set is not available');
  });

  it('explains an expired link without offering a retry', async () => {
    getSet.mockRejectedValue(new PublicFlashcardsError('gone', 404));
    const view = await open(`/flashcards/shared/${TOKEN}`);
    const text = textOf(view.root);
    expect(text).toContain('Flashcard links work for 30 days');
    expect(text).not.toContain('Try again');
  });

  it('offers a retry when the service cannot be reached', async () => {
    getSet.mockRejectedValue(new PublicFlashcardsError('offline', null));
    const view = await open(`/flashcards/shared/${TOKEN}`);
    expect(textOf(view.root)).toContain('Try again');
  });
});

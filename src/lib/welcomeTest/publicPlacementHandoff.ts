/** Synchronous same-origin handoff. Only a save acknowledgement crosses the iframe boundary. */
export const PUBLIC_PLACEMENT_FLUSH_EVENT = 'edooqoo:placement-preview-flush';

export interface PublicPlacementFlushDetail {
  saved: boolean;
}

export function flushEmbeddedPlacementSession(frameWindow: Window | null): boolean {
  if (!frameWindow) return false;
  const detail: PublicPlacementFlushDetail = { saved: false };
  try {
    frameWindow.dispatchEvent(new CustomEvent<PublicPlacementFlushDetail>(PUBLIC_PLACEMENT_FLUSH_EVENT, { detail }));
    return detail.saved;
  } catch {
    return false;
  }
}

/** Resume only after the session has loaded, including progress made by skipping questions. */
export function shouldShowPlacementInstructions(input: {
  loading: boolean;
  instructionsSeen: boolean;
  answeredCount: number;
  sectionIndex: number;
  questionIndex: number;
}): boolean {
  return !input.loading && !input.instructionsSeen && input.answeredCount === 0
    && input.sectionIndex === 0 && input.questionIndex === 0;
}
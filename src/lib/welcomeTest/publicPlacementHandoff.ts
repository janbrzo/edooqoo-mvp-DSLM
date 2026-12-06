/** Synchronous same-origin handoff. Only a save acknowledgement crosses the iframe boundary. */
export const PUBLIC_PLACEMENT_FLUSH_EVENT = 'edooqoo:placement-preview-flush';

/** Marks the framed preview so any full-test link on the same page can ask it to save first. */
export const PLACEMENT_PREVIEW_FRAME_ATTRIBUTE = 'data-placement-preview-frame';

export interface PublicPlacementFlushDetail {
  saved: boolean;
  /** Set by the framed test once it is mounted and listening. */
  received?: boolean;
}

function requestFlush(frameWindow: Window | null): PublicPlacementFlushDetail {
  const detail: PublicPlacementFlushDetail = { saved: false, received: false };
  if (!frameWindow) return detail;
  try {
    frameWindow.dispatchEvent(new CustomEvent<PublicPlacementFlushDetail>(PUBLIC_PLACEMENT_FLUSH_EVENT, { detail }));
  } catch {
    return { saved: false, received: true };
  }
  return detail;
}

export function flushEmbeddedPlacementSession(frameWindow: Window | null): boolean {
  return requestFlush(frameWindow).saved;
}

/**
 * For full-test links outside the preview card. A page without the preview, or a
 * preview that has not started yet (lazy iframe), has nothing unsaved and must not
 * block the link; a started preview must confirm the save.
 */
export function flushPlacementPreviewOnPage(root: Pick<ParentNode, 'querySelector'> | null = typeof document === 'undefined' ? null : document): boolean {
  const frame = root?.querySelector<HTMLIFrameElement>(`iframe[${PLACEMENT_PREVIEW_FRAME_ATTRIBUTE}]`) ?? null;
  if (!frame) return true;
  const detail = requestFlush(frame.contentWindow);
  return detail.received ? detail.saved : true;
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
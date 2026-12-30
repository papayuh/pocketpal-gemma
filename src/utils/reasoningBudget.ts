import {finiteNumber} from './finite';

export const REASONING_BUDGET_MESSAGE =
  '\n\nI have thought enough; time to answer.';

/**
 * About 20 to 35 seconds of thinking on a Pixel 9 Pro XL. Half the window, the
 * upstream limit, is several minutes there.
 */
export const MAX_REASONING_TOKENS = 256;

export function reasoningBudgetTokens(nCtx?: number): number | undefined {
  const window = finiteNumber(nCtx);
  if (window === undefined) {
    return undefined;
  }
  const tokens = Math.min(Math.floor(window / 2), MAX_REASONING_TOKENS);
  return tokens >= 1 ? tokens : undefined;
}

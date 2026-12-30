import {
  REASONING_BUDGET_MESSAGE,
  reasoningBudgetTokens,
} from '../reasoningBudget';

describe('reasoningBudgetTokens', () => {
  it.each([
    [2048, 256],
    [8192, 256],
    [512, 256],
    [401, 200],
    [3, 1],
    [2, 1],
  ])('gives a %i-token window %i tokens', (nCtx, expected) => {
    expect(reasoningBudgetTokens(nCtx)).toBe(expected);
  });

  it.each([undefined, NaN, Infinity, -Infinity, 1, 0, -2048])(
    'gives no reasoning budget for a window of %p',
    nCtx => {
      expect(reasoningBudgetTokens(nCtx)).toBeUndefined();
    },
  );
});

describe('REASONING_BUDGET_MESSAGE', () => {
  it('is a paragraph of its own after the reasoning', () => {
    expect(REASONING_BUDGET_MESSAGE).toBe(
      '\n\nI have thought enough; time to answer.',
    );
  });
});

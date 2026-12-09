import { describe, expect, it } from 'vitest';
import {
  ACCOUNT_PLACEMENT_COMPARISON,
  ACCOUNT_PLACEMENT_PROFILE_EXAMPLE,
  ACCOUNT_PLACEMENT_WORKFLOW,
} from '@/constants/featurePlacementTestContent';

const allCopy = [
  ...ACCOUNT_PLACEMENT_WORKFLOW.flatMap(step => [step.title, step.description]),
  ...ACCOUNT_PLACEMENT_COMPARISON.flatMap(row => [row.aspect, row.levelCall, row.documentTest, row.account]),
  ACCOUNT_PLACEMENT_PROFILE_EXAMPLE.summary,
].join(' ');

describe('account Placement Test feature content', () => {
  it('describes four consecutive steps that end with the teacher deciding', () => {
    expect(ACCOUNT_PLACEMENT_WORKFLOW.map(step => step.number)).toEqual([1, 2, 3, 4]);
    expect(ACCOUNT_PLACEMENT_WORKFLOW[2].description).toMatch(/your judgement/);
    expect(ACCOUNT_PLACEMENT_WORKFLOW[3].description).toMatch(/you decide what to generate/);
  });

  it('uses the public test name and question range', () => {
    expect(allCopy).toMatch(/63 to 72 questions/);
    expect(allCopy).not.toMatch(/Welcome Test/i);
  });

  it('fills every comparison cell and gives each alternative a fair use case', () => {
    for (const row of ACCOUNT_PLACEMENT_COMPARISON) {
      for (const value of [row.aspect, row.levelCall, row.documentTest, row.account]) expect(value.trim().length).toBeGreaterThan(8);
    }
    const fit = ACCOUNT_PLACEMENT_COMPARISON.find(row => row.aspect === 'A good fit when');
    expect(fit?.levelCall).toBeTruthy();
    expect(fit?.documentTest).toBeTruthy();
  });

  it('makes no time-saving, guarantee, certificate or model-specific claims', () => {
    expect(allCopy).not.toMatch(/\b\d+\s*(seconds?|minutes?|min|hours?)\b/i);
    expect(allCopy).not.toMatch(/guarantee|certif|official|Whisper|one[- ]click|automatic(ally)?/i);
  });
});

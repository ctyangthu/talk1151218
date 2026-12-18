import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateCompletionProgress,
  filterWorkItems,
  formatWorkItemsAsCsv,
  getChapterSlideDistribution,
  getMethodSlideShare,
  getPhaseBreakdown,
  getPresentationSummaryStats,
} from './analytics';
import { WORK_ITEMS } from '../data/presentationData';

test('presentation summary stats reflect exact 76 slides and 4 methods', () => {
  const stats = getPresentationSummaryStats();
  assert.equal(stats.totalSlides, 76);
  assert.equal(stats.totalMethods, 4);
  assert.equal(stats.totalWorkflowSteps, 5);
  assert.equal(stats.totalCoreApplications, 10);
  assert.equal(stats.totalPrePublishChecks, 4);
  assert.equal(stats.totalRecommendedAccounts, 4);
  assert.equal(stats.totalWorkItems, 16);
});

test('chapter slide distribution sums to 76 slides', () => {
  const chapters = getChapterSlideDistribution();
  const totalCounted = chapters.reduce((sum, ch) => sum + ch.slideCount, 0);
  assert.equal(totalCounted, 76);
  assert.equal(chapters.length, 7);
});

test('method slide share sums to 54 method-specific slides', () => {
  const shares = getMethodSlideShare();
  assert.equal(shares.length, 4);
  const sumSlides = shares.reduce((sum, s) => sum + s.slideCount, 0);
  assert.equal(sumSlides, 54);
});

test('filterWorkItems filters by phase, method, priority, and keyword', () => {
  const prepItems = filterWorkItems(WORK_ITEMS, {
    phase: '課前準備',
    method: 'all-methods',
    priority: 'all',
    query: '',
  });
  assert.equal(prepItems.length, 3);

  const canvasItems = filterWorkItems(WORK_ITEMS, {
    phase: 'all',
    method: 'gemini-canvas',
    priority: 'all',
    query: '',
  });
  // Includes method-specific (2) + common-scope items (8)
  assert.equal(canvasItems.length, 10);

  const searchItems = filterWorkItems(WORK_ITEMS, {
    phase: 'all',
    method: 'all-methods',
    priority: 'all',
    query: 'Vercel',
  });
  assert.ok(searchItems.length >= 2);
  assert.ok(searchItems.some((item) => item.code === 'PREP-01'));
  assert.ok(searchItems.some((item) => item.code === 'DEP-02'));
});

test('completion progress and phase breakdown compute accurate percentages', () => {
  const completed = new Set<string>(['wi-01', 'wi-02', 'wi-03', 'wi-10']);
  const progress = calculateCompletionProgress(WORK_ITEMS, completed);
  assert.equal(progress.completed, 4);
  assert.equal(progress.total, 16);
  assert.equal(progress.percentage, 25);

  const breakdown = getPhaseBreakdown(WORK_ITEMS, completed);
  const prep = breakdown.find((b) => b.phase === '課前準備');
  assert.ok(prep);
  assert.equal(prep.total, 3);
  assert.equal(prep.completed, 3);
  assert.equal(prep.percentage, 100);
});

test('formatWorkItemsAsCsv produces UTF-8 BOM and properly escaped rows', () => {
  const subset = WORK_ITEMS.slice(0, 2);
  const completed = new Set<string>(['wi-01']);
  const csv = formatWorkItemsAsCsv(subset, completed);

  assert.ok(csv.startsWith('\uFEFF'));
  const lines = csv.slice(1).split('\r\n');
  assert.equal(lines.length, 3);
  assert.ok(lines[0].includes('編號,執行階段,適用方法'));
  assert.ok(lines[1].includes('PREP-01'));
  assert.ok(lines[1].includes('已完成'));
  assert.ok(lines[2].includes('PREP-02'));
  assert.ok(lines[2].includes('待執行'));
});

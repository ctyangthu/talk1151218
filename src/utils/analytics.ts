import {
  AI_TOOLS_ECOSYSTEM,
  COMMON_WORKFLOW_STEPS,
  FOUR_METHODS,
  PRE_PUBLISH_CHECKS,
  PRESENTATION_CHAPTERS,
  RECOMMENDED_ACCOUNTS,
  SPEAKER_PROFILE,
  TEN_CORE_APPLICATIONS,
  WORK_ITEMS,
  type MethodId,
  type WorkItem,
  type WorkPhase,
} from '../data/presentationData';

export interface PresentationSummaryStats {
  totalSlides: number;
  totalMethods: number;
  totalWorkflowSteps: number;
  totalWorkItems: number;
  totalLiveProjects: number;
  totalCoreApplications: number;
  totalRecommendedAccounts: number;
  totalPrePublishChecks: number;
  totalToolsAndExtensions: number;
}

export interface ChapterSlideStat {
  id: string;
  order: string;
  title: string;
  slideRange: string;
  slideCount: number;
  percentage: number;
}

export interface PhaseBreakdownStat {
  phase: WorkPhase;
  total: number;
  completed: number;
  percentage: number;
}

export interface WorkItemFilterOptions {
  phase: WorkPhase | 'all';
  method: MethodId | 'all-methods' | 'common-only';
  priority: WorkItem['priority'] | 'all';
  query: string;
}

export function getPresentationSummaryStats(): PresentationSummaryStats {
  const liveProjectsCount = FOUR_METHODS.reduce(
    (sum, method) => sum + 1 + method.extendedProjects.length,
    0,
  );

  return {
    totalSlides: SPEAKER_PROFILE.totalSlides,
    totalMethods: FOUR_METHODS.length,
    totalWorkflowSteps: COMMON_WORKFLOW_STEPS.length,
    totalWorkItems: WORK_ITEMS.length,
    totalLiveProjects: liveProjectsCount,
    totalCoreApplications: TEN_CORE_APPLICATIONS.length,
    totalRecommendedAccounts: RECOMMENDED_ACCOUNTS.length,
    totalPrePublishChecks: PRE_PUBLISH_CHECKS.length,
    totalToolsAndExtensions: AI_TOOLS_ECOSYSTEM.length,
  };
}

export function getChapterSlideDistribution(): ChapterSlideStat[] {
  const total = SPEAKER_PROFILE.totalSlides;
  return PRESENTATION_CHAPTERS.map((ch) => {
    const slideCount = ch.slideEnd - ch.slideStart + 1;
    const percentage = Math.round((slideCount / total) * 1000) / 10;
    return {
      id: ch.id,
      order: ch.order,
      title: ch.title,
      slideRange: `P.${ch.slideStart}–P.${ch.slideEnd}`,
      slideCount,
      percentage,
    };
  });
}

export function getMethodSlideShare(): {
  id: MethodId;
  name: string;
  orderLabel: string;
  slideCount: number;
  projectCount: number;
  workItemCount: number;
  percentageOfMethodsSlides: number;
}[] {
  const totalMethodSlides = FOUR_METHODS.reduce((sum, m) => sum + m.slideCount, 0);
  return FOUR_METHODS.map((m) => ({
    id: m.id,
    name: m.name,
    orderLabel: m.orderLabel,
    slideCount: m.slideCount,
    projectCount: 1 + m.extendedProjects.length,
    workItemCount: WORK_ITEMS.filter((w) => w.methodScope === m.id).length,
    percentageOfMethodsSlides: Math.round((m.slideCount / totalMethodSlides) * 1000) / 10,
  }));
}

export function filterWorkItems(
  items: WorkItem[],
  filters: WorkItemFilterOptions,
): WorkItem[] {
  const normalizedQuery = filters.query.trim().toLowerCase();

  return items.filter((item) => {
    if (filters.phase !== 'all' && item.phase !== filters.phase) {
      return false;
    }

    if (filters.method === 'common-only') {
      if (item.methodScope !== 'all') return false;
    } else if (filters.method !== 'all-methods') {
      if (item.methodScope !== filters.method && item.methodScope !== 'all') {
        return false;
      }
    }

    if (filters.priority !== 'all' && item.priority !== filters.priority) {
      return false;
    }

    if (normalizedQuery.length > 0) {
      const searchable = [
        item.code,
        item.phase,
        item.methodLabel,
        item.title,
        item.description,
        item.deliverable,
        item.slideRef,
      ]
        .join(' ')
        .toLowerCase();
      if (!searchable.includes(normalizedQuery)) {
        return false;
      }
    }

    return true;
  });
}

const WORK_PHASES: WorkPhase[] = [
  '課前準備',
  '匯入與需求',
  '建置與迭代',
  '驗證與安全',
  '分享與部署',
];

export function getPhaseBreakdown(
  items: WorkItem[],
  completedIds: Set<string>,
): PhaseBreakdownStat[] {
  return WORK_PHASES.map((phase) => {
    const phaseItems = items.filter((i) => i.phase === phase);
    const total = phaseItems.length;
    const completed = phaseItems.filter((i) => completedIds.has(i.id)).length;
    const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);
    return {
      phase,
      total,
      completed,
      percentage,
    };
  });
}

export function calculateCompletionProgress(
  items: WorkItem[],
  completedIds: Set<string>,
): { completed: number; total: number; percentage: number } {
  const total = items.length;
  if (total === 0) {
    return { completed: 0, total: 0, percentage: 0 };
  }
  const completed = items.filter((i) => completedIds.has(i.id)).length;
  return {
    completed,
    total,
    percentage: Math.round((completed / total) * 100),
  };
}

function escapeCsvCell(value: string): string {
  const str = String(value ?? '');
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function formatWorkItemsAsCsv(
  items: WorkItem[],
  completedIds: Set<string>,
): string {
  const headers = [
    '編號',
    '執行階段',
    '適用方法',
    '工作項目名稱',
    '說明與執行重點',
    '預期產出',
    '優先級',
    '簡報頁碼',
    '完成狀態',
  ];

  const rows = items.map((item) => [
    item.code,
    item.phase,
    item.methodLabel,
    item.title,
    item.description,
    item.deliverable,
    item.priority,
    item.slideRef,
    completedIds.has(item.id) ? '已完成' : '待執行',
  ]);

  const csvLines = [
    headers.map(escapeCsvCell).join(','),
    ...rows.map((row) => row.map(escapeCsvCell).join(',')),
  ];

  // Include UTF-8 BOM so Excel opens Traditional Chinese cleanly
  return `\uFEFF${csvLines.join('\r\n')}`;
}

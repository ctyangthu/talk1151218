import {
  AlertTriangle,
  Check,
  Download,
  RotateCcw,
  Search,
  ShieldCheck,
} from 'lucide-react';
import {
  COMMON_WORKFLOW_STEPS,
  PRE_PUBLISH_CHECKS,
  PROMPT_FOUR_PILLARS,
  WORK_ITEMS,
  type MethodId,
  type WorkItem,
  type WorkPhase,
} from '../data/presentationData';
import {
  calculateCompletionProgress,
  filterWorkItems,
  formatWorkItemsAsCsv,
  getPhaseBreakdown,
  type WorkItemFilterOptions,
} from '../utils/analytics';

interface WorkItemsTrackerProps {
  completedIds: Set<string>;
  onToggleItem: (id: string) => void;
  onResetProgress: () => void;
  filters: WorkItemFilterOptions;
  onUpdateFilters: (next: WorkItemFilterOptions) => void;
}

const PHASE_OPTIONS: (WorkPhase | 'all')[] = [
  'all',
  '課前準備',
  '匯入與需求',
  '建置與迭代',
  '驗證與安全',
  '分享與部署',
];

export function WorkItemsTracker({
  completedIds,
  onToggleItem,
  onResetProgress,
  filters,
  onUpdateFilters,
}: WorkItemsTrackerProps) {
  const filteredItems = filterWorkItems(WORK_ITEMS, filters);
  const overallProgress = calculateCompletionProgress(WORK_ITEMS, completedIds);
  const phaseBreakdown = getPhaseBreakdown(WORK_ITEMS, completedIds);

  const handleExportCsv = () => {
    const csvContent = formatWorkItemsAsCsv(filteredItems, completedIds);
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = '楊朝棟教授_AI網站建置工作項目清單.csv';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);
  };

  const resetFilters = () => {
    onUpdateFilters({
      phase: 'all',
      method: 'all-methods',
      priority: 'all',
      query: '',
    });
  };

  const hasActiveFilters =
    filters.phase !== 'all' ||
    filters.method !== 'all-methods' ||
    filters.priority !== 'all' ||
    filters.query.trim().length > 0;

  return (
    <div className="space-y-10">
      {/* Common 5-Step Workflow (Slide 69) */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="text-xs font-medium text-[#1D4ED8]">
              02 共同流程與部署（P.69 – P.71）
            </p>
            <h1 className="mt-1 text-2xl sm:text-3xl font-bold text-[#0F2447]">
              五步共通執行流程與工作項目清單
            </h1>
          </div>
          <span className="text-xs text-slate-500">
            不論選用哪一種 AI 工具，流程皆依循此五步驟推進
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {COMMON_WORKFLOW_STEPS.map((step) => (
            <div
              key={step.stepNumber}
              className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                  <span className="font-mono-tabular font-bold text-[#1D4ED8]">
                    STEP 0{step.stepNumber}
                  </span>
                  <span className="font-mono-tabular">{step.slideRef}</span>
                </div>
                <h2 className="text-base font-bold text-[#0F2447]">{step.title}</h2>
                <p className="mt-1 text-xs font-medium text-slate-700">{step.subtitle}</p>
                <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] text-slate-500">
                產出：{step.keyDeliverable}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Good Prompt 4 Pillars & 4 Pre-Publish Checks */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 bg-[#0F2447] text-white rounded-xl p-6 space-y-4">
          <div className="flex items-baseline justify-between border-b border-white/15 pb-3">
            <h2 className="text-lg font-bold">好的需求描述：說清楚四件事</h2>
            <span className="font-mono-tabular text-xs text-blue-200">P.70</span>
          </div>
          <dl className="space-y-3 text-xs sm:text-sm">
            {PROMPT_FOUR_PILLARS.map((pillar) => (
              <div key={pillar.key} className="pb-2.5 border-b border-white/10 last:border-0 last:pb-0">
                <dt className="font-semibold text-amber-300">{pillar.key}</dt>
                <dd className="mt-1 text-slate-200 leading-relaxed">{pillar.detail}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#1D4ED8]" aria-hidden="true" />
              <h2 className="text-lg font-bold text-[#0F2447]">正式發布前的四項檢查</h2>
            </div>
            <span className="font-mono-tabular text-xs text-slate-500">P.74 – P.75</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {PRE_PUBLISH_CHECKS.map((chk) => (
              <div
                key={chk.id}
                className="border border-slate-200 rounded-lg p-4 space-y-1.5"
              >
                <div className="text-xs font-mono-tabular font-semibold text-[#1D4ED8]">
                  檢查 0{chk.number}
                </div>
                <h3 className="text-sm font-bold text-[#0F2447]">{chk.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{chk.description}</p>
                <p className="text-[11px] text-slate-700 pt-1 font-medium">
                  準則：{chk.actionRule}
                </p>
              </div>
            ))}
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-lg px-4 py-2.5 text-xs text-amber-900 flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-700" aria-hidden="true" />
            <span>
              <strong>交叉查證原則：</strong>AI 產生的圖表不代表數據一定正確；問 A 也問 B，把 A 的答案交給 B 確認是否有誤與如何更正。
            </span>
          </div>
        </div>
      </section>

      {/* Interactive Work Items Checklist & Statistics */}
      <section
        aria-label="互動式工作項目清單與統計"
        className="bg-white border border-slate-200 rounded-xl p-6 space-y-6"
      >
        {/* Top Progress Stats Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-slate-200">
          <div>
            <h2 className="text-xl font-bold text-[#0F2447]">實作工作項目檢核與追蹤表</h2>
            <p className="text-xs text-slate-500 mt-1">
              勾選完成項目會自動儲存於瀏覽器，並即時更新各執行階段統計進度
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg flex items-center gap-3">
              <span className="text-xs text-slate-600">總完成進度</span>
              <span className="text-base font-bold font-mono-tabular text-[#0F2447]">
                {overallProgress.completed} / {overallProgress.total} ({overallProgress.percentage}%)
              </span>
            </div>

            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium bg-[#1D4ED8] hover:bg-[#1E40AF] text-white rounded-lg transition-colors whitespace-nowrap"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>匯出 CSV ({filteredItems.length} 筆)</span>
            </button>

            <button
              type="button"
              onClick={onResetProgress}
              disabled={overallProgress.completed === 0}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 border border-slate-200 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed rounded-lg transition-colors whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>重設進度</span>
            </button>
          </div>
        </div>

        {/* Phase Progress Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {phaseBreakdown.map((pb) => (
            <button
              key={pb.phase}
              type="button"
              onClick={() =>
                onUpdateFilters({
                  ...filters,
                  phase: filters.phase === pb.phase ? 'all' : pb.phase,
                })
              }
              className={`text-left p-3 rounded-lg border transition-colors ${
                filters.phase === pb.phase
                  ? 'border-[#1D4ED8] bg-blue-50/60'
                  : 'border-slate-200 hover:border-slate-300 bg-slate-50/50'
              }`}
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[#0F2447]">{pb.phase}</span>
                <span className="font-mono-tabular text-slate-600">
                  {pb.completed}/{pb.total}
                </span>
              </div>
              <div className="mt-2 h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#1D4ED8] rounded-full transition-all duration-200"
                  style={{ width: `${pb.percentage}%` }}
                />
              </div>
            </button>
          ))}
        </div>

        {/* Filter Controls */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 pt-2">
          <div className="md:col-span-5 relative">
            <label htmlFor="work-item-search" className="sr-only">
              搜尋工作項目關鍵字
            </label>
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="work-item-search"
              type="search"
              value={filters.query}
              onChange={(e) => onUpdateFilters({ ...filters, query: e.target.value })}
              placeholder="搜尋工作項目、工具、產出或關鍵字（如 Vercel、個資）..."
              className="w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#1D4ED8] focus:ring-1 focus:ring-[#1D4ED8]"
            />
          </div>

          <div className="md:col-span-3">
            <label htmlFor="phase-select" className="sr-only">
              依執行階段篩選
            </label>
            <select
              id="phase-select"
              value={filters.phase}
              onChange={(e) =>
                onUpdateFilters({
                  ...filters,
                  phase: e.target.value as WorkPhase | 'all',
                })
              }
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-[#1D4ED8]"
            >
              {PHASE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt === 'all' ? '全部執行階段' : `階段：${opt}`}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <label htmlFor="method-select" className="sr-only">
              依適用方法篩選
            </label>
            <select
              id="method-select"
              value={filters.method}
              onChange={(e) =>
                onUpdateFilters({
                  ...filters,
                  method: e.target.value as MethodId | 'all-methods' | 'common-only',
                })
              }
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-[#1D4ED8]"
            >
              <option value="all-methods">全部適用方法</option>
              <option value="common-only">僅看共同規範</option>
              <option value="gemini-canvas">方法一：Gemini Canvas</option>
              <option value="google-ai-studio">方法二：Google AI Studio</option>
              <option value="chatgpt-codex">方法三：ChatGPT Codex</option>
              <option value="claude-code">方法四：Claude Code</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label htmlFor="priority-select" className="sr-only">
              依優先級篩選
            </label>
            <select
              id="priority-select"
              value={filters.priority}
              onChange={(e) =>
                onUpdateFilters({
                  ...filters,
                  priority: e.target.value as WorkItem['priority'] | 'all',
                })
              }
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-[#1D4ED8]"
            >
              <option value="all">全部優先級</option>
              <option value="必要">優先級：必要</option>
              <option value="建議">優先級：建議</option>
              <option value="進階">優先級：進階</option>
            </select>
          </div>
        </div>

        {/* Work Items List / Empty State */}
        {filteredItems.length === 0 ? (
          <div className="py-12 text-center border border-dashed border-slate-300 rounded-xl space-y-3">
            <p className="text-sm font-medium text-slate-700">
              找不到符合目前篩選條件的工作項目
            </p>
            <p className="text-xs text-slate-500">
              請嘗試調整搜尋關鍵字或重設階段與方法篩選條件。
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="px-4 py-2 text-xs font-medium bg-[#0F2447] text-white rounded-lg hover:bg-[#1E3A8A] transition-colors"
              >
                清除所有篩選條件
              </button>
            )}
          </div>
        ) : (
          <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
            {filteredItems.map((item) => {
              const isDone = completedIds.has(item.id);
              return (
                <div
                  key={item.id}
                  className={`p-4 sm:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors ${
                    isDone ? 'bg-slate-50/80' : 'bg-white hover:bg-slate-50/50'
                  }`}
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={isDone}
                      aria-label={`標記「${item.title}」為${isDone ? '待執行' : '已完成'}`}
                      onClick={() => onToggleItem(item.id)}
                      className={`mt-0.5 w-5 h-5 rounded border flex items-center justify-center shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] ${
                        isDone
                          ? 'bg-[#1D4ED8] border-[#1D4ED8] text-white'
                          : 'bg-white border-slate-300 hover:border-[#1D4ED8]'
                      }`}
                    >
                      {isDone && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                    </button>

                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500">
                        <span className="font-mono-tabular font-semibold text-[#0F2447]">
                          {item.code}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{item.phase}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.methodLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span
                          className={
                            item.priority === '必要'
                              ? 'font-semibold text-amber-700'
                              : 'text-slate-500'
                          }
                        >
                          [{item.priority}]
                        </span>
                      </div>
                      <h3
                        className={`text-sm font-bold ${
                          isDone ? 'line-through text-slate-400' : 'text-[#0F2447]'
                        }`}
                      >
                        {item.title}
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="sm:text-right shrink-0 pl-8 sm:pl-4 space-y-1">
                    <div className="text-xs font-medium text-slate-800">
                      產出：{item.deliverable}
                    </div>
                    <div className="text-[11px] font-mono-tabular text-slate-500">
                      簡報參考 {item.slideRef}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

import { ArrowRight, CheckCircle2 } from 'lucide-react';
import {
  FOUR_METHODS,
  SPEAKER_PROFILE,
  WORK_ITEMS,
  type MethodId,
} from '../data/presentationData';
import {
  calculateCompletionProgress,
  getChapterSlideDistribution,
  getMethodSlideShare,
  getPresentationSummaryStats,
} from '../utils/analytics';
import type { ActiveTab } from './Header';

interface OverviewDashboardProps {
  completedWorkItemIds: Set<string>;
  onNavigateTab: (tab: ActiveTab) => void;
  onSelectMethod: (methodId: MethodId) => void;
}

const METHOD_COLORS: Record<MethodId, string> = {
  'gemini-canvas': '#1D4ED8',
  'google-ai-studio': '#0F766E',
  'chatgpt-codex': '#B45309',
  'claude-code': '#0F2447',
};

export function OverviewDashboard({
  completedWorkItemIds,
  onNavigateTab,
  onSelectMethod,
}: OverviewDashboardProps) {
  const stats = getPresentationSummaryStats();
  const chapters = getChapterSlideDistribution();
  const methodShares = getMethodSlideShare();
  const progress = calculateCompletionProgress(WORK_ITEMS, completedWorkItemIds);

  const maxChapterSlides = Math.max(...chapters.map((c) => c.slideCount));

  // Build SVG donut arc segments for the 54 method-focused slides
  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  let cumulativeFraction = 0;
  const donutSegments = methodShares.map((share) => {
    const fraction = share.percentageOfMethodsSlides / 100;
    const strokeDasharray = `${fraction * circumference} ${circumference}`;
    const strokeDashoffset = -cumulativeFraction * circumference;
    cumulativeFraction += fraction;
    return {
      ...share,
      color: METHOD_COLORS[share.id],
      strokeDasharray,
      strokeDashoffset,
    };
  });

  const kpiCards = [
    { label: '簡報總頁數', value: stats.totalSlides, unit: '頁', note: '含案例操作圖解' },
    { label: '四大建置方法', value: stats.totalMethods, unit: '種', note: '由入門至客製化' },
    { label: '共通執行步驟', value: stats.totalWorkflowSteps, unit: '步', note: '匯入至部署上線' },
    { label: '實作工作項目', value: stats.totalWorkItems, unit: '項', note: `已完成 ${progress.completed} 項` },
    { label: '實戰與延伸案例', value: stats.totalLiveProjects, unit: '個', note: '含 3D 與動態系統' },
    { label: '核心應用與工具', value: stats.totalCoreApplications, unit: '類', note: `${stats.totalToolsAndExtensions} 項資源連結` },
  ];

  const teachingPillars = [
    { step: '01', title: '資料理解', desc: '看懂資料的內容、欄位與來源' },
    { step: '02', title: '問題定義', desc: '想清楚要回答的核心問題是什麼' },
    { step: '03', title: 'AI 協作', desc: '以自然語言與 AI 反覆對話修正' },
    { step: '04', title: '結果驗證', desc: '核對數據與功能是否正確無誤' },
    { step: '05', title: '成果發布', desc: '部署、分享並說明自己的成果' },
  ];

  return (
    <div className="space-y-10">
      {/* Hero Banner */}
      <section className="bg-[#0F2447] text-white rounded-xl p-6 sm:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <p className="text-xs sm:text-sm text-blue-200 tracking-wide">
              {SPEAKER_PROFILE.department} · {SPEAKER_PROFILE.name} {SPEAKER_PROFILE.title} · {SPEAKER_PROFILE.date}
            </p>
            <h1 className="text-2xl sm:text-4xl font-bold leading-tight text-balance">
              {SPEAKER_PROFILE.presentationTitle}
            </h1>
            <p className="text-slate-200 text-sm sm:text-base max-w-2xl leading-relaxed">
              {SPEAKER_PROFILE.presentationSubtitle}。彙整 76 頁簡報核心脈絡，將工具比較、實作步驟、提示詞範本與安全查核轉化為可互動檢視與追蹤的實戰儀表板。
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigateTab('methods')}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold bg-white text-[#0F2447] hover:bg-blue-50 rounded-lg transition-colors whitespace-nowrap"
              >
                <span>探索四大方法與案例</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigateTab('workflow')}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium border border-white/25 text-white hover:bg-white/10 rounded-lg transition-colors whitespace-nowrap"
              >
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                <span>開啟工作項目檢核 ({progress.completed}/{progress.total})</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-white/15 pt-6 lg:pt-0 lg:pl-8 space-y-3">
            <p className="text-xs font-medium text-amber-300 tracking-wide">
              核心推進公式（P.10）
            </p>
            <ol className="space-y-2.5 text-sm text-slate-100">
              <li className="flex items-center justify-between border-b border-white/10 pb-2">
                <span>1. 資料匯入</span>
                <span className="text-xs text-slate-300">PDF / CSV / Excel</span>
              </li>
              <li className="flex items-center justify-between border-b border-white/10 pb-2">
                <span>2. 統計分析</span>
                <span className="text-xs text-slate-300">指標與交叉比對</span>
              </li>
              <li className="flex items-center justify-between border-b border-white/10 pb-2">
                <span>3. 視覺化設計</span>
                <span className="text-xs text-slate-300">圖表與 3D 場景</span>
              </li>
              <li className="flex items-center justify-between">
                <span>4. 互動式網站開發</span>
                <span className="text-xs text-slate-300">分享連結與正式部署</span>
              </li>
            </ol>
          </div>
        </div>
      </section>

      {/* 6-Column KPI Strip */}
      <section aria-label="簡報核心統計指標">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {kpiCards.map((kpi) => (
            <div
              key={kpi.label}
              className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 flex flex-col justify-between"
            >
              <span className="text-xs font-medium text-slate-500">{kpi.label}</span>
              <div className="mt-2 flex items-baseline gap-1">
                <span className="text-2xl sm:text-3xl font-bold text-[#0F2447] font-mono-tabular">
                  {kpi.value}
                </span>
                <span className="text-xs text-slate-500">{kpi.unit}</span>
              </div>
              <span className="mt-2 text-xs text-slate-500">{kpi.note}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Statistical Visualizations Row */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6" aria-label="簡報結構與方法統計圖表">
        {/* Left: Presentation Chapter Slide Distribution */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-4 border-b border-slate-100">
            <div>
              <h2 className="text-lg font-bold text-[#0F2447]">簡報章節篇幅統計分布</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                總計 76 頁簡報各章節頁數與占比（點擊前往章節總覽）
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigateTab('chapters')}
              className="text-xs font-medium text-[#1D4ED8] hover:underline self-start sm:self-auto whitespace-nowrap"
            >
              查看完整章節目錄
            </button>
          </div>

          <div className="mt-5 space-y-3.5">
            {chapters.map((ch) => {
              const barWidth = Math.round((ch.slideCount / maxChapterSlides) * 100);
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => onNavigateTab('chapters')}
                  className="w-full text-left group block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] rounded"
                >
                  <div className="flex items-center justify-between text-xs sm:text-sm mb-1.5 gap-2">
                    <span className="font-medium text-slate-800 group-hover:text-[#1D4ED8] transition-colors truncate">
                      {ch.order}. {ch.title}
                    </span>
                    <span className="font-mono-tabular text-xs text-slate-600 whitespace-nowrap shrink-0">
                      {ch.slideRange} · {ch.slideCount} 頁 ({ch.percentage}%)
                    </span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#1D4ED8] group-hover:bg-[#0F2447] rounded-full transition-all duration-200"
                      style={{ width: `${barWidth}%` }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Four Methods Donut Chart & Quick Selector */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between">
          <div className="pb-4 border-b border-slate-100">
            <h2 className="text-lg font-bold text-[#0F2447]">四大方法簡報比重與實戰對照</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              方法與案例篇共 54 頁（佔全場 71.1%），點擊任一方法可深入檢視步驟
            </p>
          </div>

          <div className="my-5 flex flex-col sm:flex-row items-center gap-6">
            <div className="relative w-36 h-36 shrink-0 flex items-center justify-center">
              <svg
                viewBox="0 0 140 140"
                className="w-full h-full -rotate-90"
                role="img"
                aria-label="四大方法簡報頁數占比環圈圖"
              >
                <circle
                  cx="70"
                  cy="70"
                  r={radius}
                  fill="none"
                  stroke="#F1F5F9"
                  strokeWidth="16"
                />
                {donutSegments.map((seg) => (
                  <circle
                    key={seg.id}
                    cx="70"
                    cy="70"
                    r={radius}
                    fill="none"
                    stroke={seg.color}
                    strokeWidth="16"
                    strokeDasharray={seg.strokeDasharray}
                    strokeDashoffset={seg.strokeDashoffset}
                    className="cursor-pointer hover:opacity-80 transition-opacity"
                    onClick={() => onSelectMethod(seg.id)}
                  />
                ))}
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-2xl font-bold text-[#0F2447] font-mono-tabular">54</span>
                <span className="text-[11px] text-slate-500">方法實作頁</span>
              </div>
            </div>

            <div className="flex-1 w-full space-y-2.5">
              {donutSegments.map((seg) => (
                <button
                  key={seg.id}
                  type="button"
                  onClick={() => onSelectMethod(seg.id)}
                  className="w-full flex items-center justify-between text-left px-3 py-2 rounded-lg hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-200"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className="w-3 h-3 rounded-sm shrink-0"
                      style={{ backgroundColor: seg.color }}
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-slate-900 truncate">
                        {seg.orderLabel} · {seg.name}
                      </div>
                      <div className="text-xs text-slate-500">
                        {seg.projectCount} 個案例 · {seg.workItemCount} 項專屬工作
                      </div>
                    </div>
                  </div>
                  <span className="font-mono-tabular text-xs font-semibold text-slate-700 shrink-0 ml-2">
                    {seg.slideCount} 頁
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 text-xs text-slate-500 flex items-center justify-between">
            <span>補充：生成速度與品質視需求複雜度與模型而定，並非固定排名</span>
            <span className="font-mono-tabular shrink-0 ml-2">P.13</span>
          </div>
        </div>
      </section>

      {/* Four Methods Summary Strip + 5 Teaching Pillars */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <h2 className="text-lg font-bold text-[#0F2447]">教學核心：AI 工具的五項關鍵價值（P.72）</h2>
            <span className="text-xs text-slate-500">從工具使用者邁向創作者</span>
          </div>
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-5 gap-4">
            {teachingPillars.map((pillar) => (
              <div key={pillar.step} className="space-y-1.5 pb-3 sm:pb-0 border-b sm:border-b-0 sm:border-r last:border-0 border-slate-100 sm:pr-3">
                <span className="font-mono-tabular text-xs font-semibold text-[#1D4ED8]">
                  {pillar.step}
                </span>
                <h3 className="text-sm font-bold text-[#0F2447]">{pillar.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-5 pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-600">
            <span>
              循序漸進教學設計：第一階段先以 <strong className="text-[#0F2447]">Gemini Canvas</strong> 建立成果，第二階段進階至 <strong className="text-[#0F2447]">AI Studio / Codex / Claude Code</strong>
            </span>
            <span className="font-mono-tabular text-slate-500 shrink-0">P.73</span>
          </div>
        </div>

        {/* Speaker Profile Card */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6">
          <div className="flex items-baseline justify-between pb-4 border-b border-slate-100">
            <div>
              <h2 className="text-lg font-bold text-[#0F2447]">講者簡歷與學術背景</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                {SPEAKER_PROFILE.department} · 專長：{SPEAKER_PROFILE.expertise.join(' / ')}
              </p>
            </div>
            <span className="font-mono-tabular text-xs text-slate-500">P.2</span>
          </div>
          <div className="mt-4 space-y-4 text-xs text-slate-700">
            <div>
              <h3 className="font-semibold text-slate-900 mb-1">學歷</h3>
              <p className="leading-relaxed text-slate-600">
                {SPEAKER_PROFILE.education.join(' · ')}
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 mb-1">歷任經歷</h3>
              <p className="leading-relaxed text-slate-600">
                {SPEAKER_PROFILE.experiences.join(' · ')}
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 mb-1">重要榮譽（共 12 項代表獎項）</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 text-slate-600">
                {SPEAKER_PROFILE.awards.slice(0, 6).map((award) => (
                  <li key={award} className="truncate" title={award}>
                    • {award}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Preview of Four Methods */}
      <section aria-label="四大方法快速入口">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-[#0F2447]">依需求選擇工具，由淺入深（P.68）</h2>
          <button
            type="button"
            onClick={() => onNavigateTab('methods')}
            className="text-xs font-medium text-[#1D4ED8] hover:underline whitespace-nowrap"
          >
            展開完整比較與提示詞
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {FOUR_METHODS.map((method) => (
            <button
              key={method.id}
              type="button"
              onClick={() => onSelectMethod(method.id)}
              className="text-left bg-white border border-slate-200 hover:border-[#1D4ED8] rounded-xl p-5 transition-colors flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>{method.orderLabel}</span>
                  <span className="font-mono-tabular">{method.slideRange}</span>
                </div>
                <h3 className="mt-2 text-base font-bold text-[#0F2447] group-hover:text-[#1D4ED8] transition-colors">
                  {method.name}
                </h3>
                <p className="mt-1 text-xs font-medium text-slate-700">{method.tagline}</p>
                <p className="mt-2 text-xs text-slate-500 leading-relaxed">
                  適合：{method.targetAudience}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-medium text-[#1D4ED8]">
                <span>查看 {method.steps.length} 個步驟與案例</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}

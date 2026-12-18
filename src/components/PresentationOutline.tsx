import { useState } from 'react';
import { ExternalLink, Search } from 'lucide-react';
import {
  AI_TOOLS_ECOSYSTEM,
  PRESENTATION_CHAPTERS,
  TEN_CORE_APPLICATIONS,
  type CoreApplication,
} from '../data/presentationData';

const CORE_VALUES: CoreApplication['coreValue'][] = [
  '看得懂',
  '做得出',
  '整得好',
  '跑得動',
  '查得真',
];

export function PresentationOutline() {
  const [selectedValue, setSelectedValue] = useState<CoreApplication['coreValue'] | 'all'>('all');
  const [toolQuery, setToolQuery] = useState('');

  const filteredApps =
    selectedValue === 'all'
      ? TEN_CORE_APPLICATIONS
      : TEN_CORE_APPLICATIONS.filter((app) => app.coreValue === selectedValue);

  const normalizedToolQuery = toolQuery.trim().toLowerCase();
  const filteredTools = AI_TOOLS_ECOSYSTEM.filter((tool) => {
    if (!normalizedToolQuery) return true;
    return (
      tool.name.toLowerCase().includes(normalizedToolQuery) ||
      tool.category.toLowerCase().includes(normalizedToolQuery) ||
      tool.note.toLowerCase().includes(normalizedToolQuery)
    );
  });

  return (
    <div className="space-y-10">
      {/* 76-Slide Chapter Structure */}
      <section className="space-y-5">
        <div>
          <p className="text-xs font-medium text-[#1D4ED8]">完整 76 頁簡報導覽</p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-bold text-[#0F2447]">
            簡報章節架構與內容索引
          </h1>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
          {PRESENTATION_CHAPTERS.map((ch) => {
            const count = ch.slideEnd - ch.slideStart + 1;
            return (
              <div key={ch.id} className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-4">
                <div className="lg:col-span-4 space-y-1">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="font-mono-tabular font-bold text-[#1D4ED8]">
                      章節 {ch.order}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-tabular">
                      P.{ch.slideStart}–P.{ch.slideEnd}（共 {count} 頁）
                    </span>
                  </div>
                  <h2 className="text-base sm:text-lg font-bold text-[#0F2447]">{ch.title}</h2>
                </div>
                <div className="lg:col-span-5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {ch.summary}
                </div>
                <div className="lg:col-span-3 text-xs text-slate-700 space-y-1">
                  {ch.keyTopics.map((topic) => (
                    <div key={topic}>• {topic}</div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Ten Core GenAI Applications (Slide 7) */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <h2 className="text-lg font-bold text-[#0F2447]">
              生成式 AI 十大核心應用與五大價值（P.7）
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              依核心價值篩選十項日常與研究實務應用情境
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-lg">
            <button
              type="button"
              onClick={() => setSelectedValue('all')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                selectedValue === 'all'
                  ? 'bg-white text-[#0F2447] shadow-sm'
                  : 'text-slate-600 hover:text-[#0F2447]'
              }`}
            >
              全部 (10)
            </button>
            {CORE_VALUES.map((val) => (
              <button
                key={val}
                type="button"
                onClick={() => setSelectedValue(val)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  selectedValue === val
                    ? 'bg-white text-[#0F2447] shadow-sm'
                    : 'text-slate-600 hover:text-[#0F2447]'
                }`}
              >
                {val}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {filteredApps.map((app) => (
            <div
              key={app.index}
              className="border border-slate-200 rounded-lg p-4 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-slate-500 mb-1.5">
                  <span className="font-mono-tabular font-bold text-[#1D4ED8]">
                    {String(app.index).padStart(2, '0')}
                  </span>
                  <span>{app.coreValue}</span>
                </div>
                <h3 className="text-sm font-bold text-[#0F2447]">
                  {app.zhName} · {app.enName}
                </h3>
                <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{app.summary}</p>
              </div>
              <div className="mt-3 pt-2 border-t border-slate-100 text-[11px] text-slate-500">
                應用：{app.scenarios}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* AI Tools & Extensions Directory (Slide 3, 9, 17) */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div>
            <h2 className="text-lg font-bold text-[#0F2447]">
              簡報推薦 AI 工具、Chrome 外掛與學習資源（P.3, P.9, P.17）
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              包含 10 種常用 AI 平台、3 個瀏覽器外掛與東海大學專屬資源
            </p>
          </div>
          <div className="relative w-full sm:w-64">
            <label htmlFor="tool-search" className="sr-only">
              搜尋 AI 工具或資源
            </label>
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="tool-search"
              type="search"
              value={toolQuery}
              onChange={(e) => setToolQuery(e.target.value)}
              placeholder="搜尋工具名稱或用途..."
              className="w-full pl-9 pr-3 py-1.5 text-xs sm:text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#1D4ED8]"
            />
          </div>
        </div>

        {filteredTools.length === 0 ? (
          <div className="py-8 text-center text-xs text-slate-500">
            沒有符合「{toolQuery}」的工具或資源。
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {filteredTools.map((tool) => (
              <a
                key={tool.name}
                href={tool.url}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-slate-200 hover:border-[#1D4ED8] rounded-lg p-4 flex items-start justify-between gap-3 transition-colors group"
              >
                <div className="min-w-0">
                  <div className="text-[11px] text-slate-500">{tool.category}</div>
                  <div className="text-sm font-bold text-[#0F2447] group-hover:text-[#1D4ED8] truncate mt-0.5">
                    {tool.name}
                  </div>
                  <div className="text-xs text-slate-600 mt-1 leading-relaxed">{tool.note}</div>
                </div>
                <ExternalLink
                  className="w-4 h-4 text-slate-400 group-hover:text-[#1D4ED8] shrink-0 mt-1"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

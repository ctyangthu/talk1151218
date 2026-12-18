import { useState } from 'react';
import { Check, Copy, ExternalLink, Layers } from 'lucide-react';
import {
  FOUR_METHODS,
  RECOMMENDED_ACCOUNTS,
  type MethodId,
} from '../data/presentationData';

interface MethodsExplorerProps {
  selectedMethodId: MethodId;
  onSelectMethod: (id: MethodId) => void;
  onGoToWorkItems: (methodId: MethodId) => void;
}

export function MethodsExplorer({
  selectedMethodId,
  onSelectMethod,
  onGoToWorkItems,
}: MethodsExplorerProps) {
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  const activeMethod =
    FOUR_METHODS.find((m) => m.id === selectedMethodId) ?? FOUR_METHODS[0];

  const handleCopyPrompt = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedPrompt(true);
      setTimeout(() => setCopiedPrompt(false), 2000);
    } catch {
      // Clipboard fallback ignored safely in restricted environments
    }
  };

  return (
    <div className="space-y-10">
      {/* Section Heading + Method Selector Tabs */}
      <section className="space-y-5">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#1D4ED8]">01 四大 AI 工具與實作案例（P.12 – P.68）</p>
            <h1 className="mt-1 text-2xl sm:text-3xl font-bold text-[#0F2447]">
              四種 AI 網站建置方法與實戰步驟
            </h1>
          </div>
          <button
            type="button"
            onClick={() => onGoToWorkItems(activeMethod.id)}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium bg-[#0F2447] text-white hover:bg-[#1E3A8A] rounded-lg transition-colors self-start md:self-auto whitespace-nowrap"
          >
            <Layers className="w-4 h-4" aria-hidden="true" />
            <span>篩選「{activeMethod.name}」工作項目</span>
          </button>
        </div>

        {/* Segmented Method Selector */}
        <div
          role="tablist"
          aria-label="選擇 AI 建置方法"
          className="grid grid-cols-2 lg:grid-cols-4 gap-2 p-1.5 bg-slate-100 rounded-xl border border-slate-200"
        >
          {FOUR_METHODS.map((method) => {
            const isSelected = method.id === activeMethod.id;
            return (
              <button
                key={method.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => {
                  onSelectMethod(method.id);
                  setCopiedPrompt(false);
                }}
                className={`px-3 py-2.5 rounded-lg text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] ${
                  isSelected
                    ? 'bg-white text-[#0F2447] shadow-sm border border-slate-200/80'
                    : 'text-slate-600 hover:text-[#0F2447] hover:bg-white/50'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] text-slate-500">
                  <span>{method.orderLabel}</span>
                  <span className="font-mono-tabular">{method.slideRange}</span>
                </div>
                <div className="text-sm font-bold truncate mt-0.5">{method.name}</div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Active Method Detailed Panel */}
      <section
        aria-label={`${activeMethod.name} 詳細內容`}
        className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-8"
      >
        {/* Method Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-6 border-b border-slate-200">
          <div className="lg:col-span-7 space-y-2">
            <div className="text-xs text-slate-500 flex flex-wrap items-center gap-2">
              <span className="font-semibold text-[#1D4ED8]">{activeMethod.orderLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-tabular">{activeMethod.slideRange}（{activeMethod.slideCount} 頁）</span>
              <span aria-hidden="true">·</span>
              <span>適合對象：{activeMethod.targetAudience}</span>
            </div>
            <h2 className="text-2xl font-bold text-[#0F2447]">
              {activeMethod.name}：{activeMethod.tagline}
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              {activeMethod.keyFeature}。主要適合用途：{activeMethod.suitableUseCases}。
            </p>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-4 pt-2 lg:pt-0 lg:border-l lg:border-slate-100 lg:pl-6">
            <div>
              <div className="text-xs text-slate-500 mb-1">上手速度</div>
              <div className="flex items-center gap-1" aria-label={`上手速度 ${activeMethod.speedScore} 分（滿分 5 分）`}>
                {[1, 2, 3, 4, 5].map((n) => (
                  <span
                    key={n}
                    className={`h-2 flex-1 rounded-full ${
                      n <= activeMethod.speedScore ? 'bg-[#1D4ED8]' : 'bg-slate-200'
                    }`}
                  />
                ))}
              </div>
              <div className="mt-1 text-xs font-mono-tabular text-slate-700">
                {activeMethod.speedScore} / 5
              </div>
            </div>

            <div>
              <div className="text-xs text-slate-500 mb-1">系統客製深度</div>
              <div className="flex items-center gap-1" aria-label={`系統客製深度 ${activeMethod.customizationScore} 分（滿分 5 分）`}>
                {[1, 2, 3, 4, 5].map((n) => (
                  <span
                    key={n}
                    className={`h-2 flex-1 rounded-full ${
                      n <= activeMethod.customizationScore ? 'bg-[#0F2447]' : 'bg-slate-200'
                    }`}
                  />
                ))}
              </div>
              <div className="mt-1 text-xs font-mono-tabular text-slate-700">
                {activeMethod.customizationScore} / 5
              </div>
            </div>

            <div className="col-span-2">
              <div className="text-xs text-slate-500 mb-1">推薦發布路徑</div>
              <div className="text-xs font-medium text-slate-800">
                {activeMethod.deploymentOptions.join(' · ')}
              </div>
            </div>
          </div>
        </div>

        {/* 3 Execution Steps */}
        <div>
          <h3 className="text-base font-bold text-[#0F2447] mb-4">三步驟操作流程</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {activeMethod.steps.map((step) => (
              <div
                key={step.stepNumber}
                className="bg-slate-50/80 border border-slate-200/80 rounded-lg p-5 space-y-2"
              >
                <span className="font-mono-tabular text-xs font-bold text-[#1D4ED8]">
                  步驟 0{step.stepNumber}
                </span>
                <h4 className="text-sm font-bold text-[#0F2447]">{step.title}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Case Study & Prompt Template */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-6 border-t border-slate-200">
          <div className="lg:col-span-6 space-y-4">
            <h3 className="text-base font-bold text-[#0F2447]">
              {activeMethod.caseStudy.title}
            </h3>
            <dl className="space-y-3 text-xs sm:text-sm">
              <div className="pb-2.5 border-b border-slate-100">
                <dt className="font-semibold text-slate-900">應用情境</dt>
                <dd className="mt-1 text-slate-600 leading-relaxed">
                  {activeMethod.caseStudy.scenario}
                </dd>
              </div>
              <div className="pb-2.5 border-b border-slate-100">
                <dt className="font-semibold text-slate-900">輸入資料</dt>
                <dd className="mt-1 text-slate-600 leading-relaxed">
                  {activeMethod.caseStudy.inputData}
                </dd>
              </div>
              <div className="pb-2.5 border-b border-slate-100">
                <dt className="font-semibold text-slate-900">預期成果</dt>
                <dd className="mt-1 text-slate-600 leading-relaxed">
                  {activeMethod.caseStudy.expectedOutcome}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-slate-900">驗證與把關重點</dt>
                <dd className="mt-1 text-amber-800 bg-amber-50/70 border border-amber-200/80 rounded-lg p-3 leading-relaxed">
                  {activeMethod.caseStudy.verificationNote}
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <div className="bg-[#0F2447] text-white rounded-xl p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-amber-300">第一句提示詞範例</span>
                <button
                  type="button"
                  onClick={() => handleCopyPrompt(activeMethod.caseStudy.promptPrimary)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium bg-white/10 hover:bg-white/20 text-white rounded-md transition-colors whitespace-nowrap"
                >
                  {copiedPrompt ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-300" aria-hidden="true" />
                      <span>已複製</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>複製提示詞</span>
                    </>
                  )}
                </button>
              </div>
              <p className="text-sm leading-relaxed text-slate-100">
                {activeMethod.caseStudy.promptPrimary}
              </p>
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-semibold text-slate-700">追問與架構拆解步驟</h4>
              <div className="divide-y divide-slate-100 border border-slate-200 rounded-lg">
                {activeMethod.caseStudy.followUpPrompts.map((fp) => (
                  <div key={fp.label} className="p-3 text-xs flex gap-3">
                    <span className="font-semibold text-[#1D4ED8] shrink-0 w-20">
                      {fp.label}
                    </span>
                    <span className="text-slate-700">{fp.text}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-slate-700 mb-1.5">這個案例要學會</h4>
              <ul className="space-y-1 text-xs text-slate-600">
                {activeMethod.caseStudy.learningPoints.map((pt) => (
                  <li key={pt}>• {pt}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Extended Live Projects */}
        {activeMethod.extendedProjects.length > 0 && (
          <div className="pt-6 border-t border-slate-200">
            <h3 className="text-base font-bold text-[#0F2447] mb-4">
              簡報實戰案例與公開網站（共 {activeMethod.extendedProjects.length} 項）
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {activeMethod.extendedProjects.map((proj) => (
                <div
                  key={proj.title}
                  className="border border-slate-200 rounded-lg p-4 flex flex-col justify-between bg-white"
                >
                  <div>
                    {proj.highlightStat && (
                      <div className="text-[11px] font-medium text-slate-500 mb-1">
                        {proj.highlightStat}
                      </div>
                    )}
                    <h4 className="text-sm font-bold text-[#0F2447]">{proj.title}</h4>
                    <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                      {proj.description}
                    </p>
                  </div>
                  {proj.url && (
                    <a
                      href={proj.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 pt-2.5 border-t border-slate-100 inline-flex items-center gap-1.5 text-xs font-medium text-[#1D4ED8] hover:underline"
                    >
                      <span className="truncate">{proj.url.replace(/^https?:\/\//, '')}</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Side-by-Side Comparison Table (Slide 13) */}
      <section className="bg-white border border-slate-200 rounded-xl p-6">
        <div className="flex items-baseline justify-between mb-4">
          <div>
            <h2 className="text-lg font-bold text-[#0F2447]">四種 AI 網站建置工具比較總表</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              先確認資料、目的與維護需求，再選擇合適的工具（P.13, P.68）
            </p>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-[#0F2447] text-white">
                <th className="py-3 px-4 font-semibold rounded-tl-lg whitespace-nowrap">工具方法</th>
                <th className="py-3 px-4 font-semibold">主要特色</th>
                <th className="py-3 px-4 font-semibold">適合用途</th>
                <th className="py-3 px-4 font-semibold">網站部署方式</th>
                <th className="py-3 px-4 font-semibold text-right rounded-tr-lg whitespace-nowrap">簡報篇幅</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {FOUR_METHODS.map((m) => (
                <tr
                  key={m.id}
                  className={`hover:bg-slate-50 transition-colors ${
                    m.id === activeMethod.id ? 'bg-blue-50/40' : ''
                  }`}
                >
                  <td className="py-3.5 px-4 font-bold text-[#0F2447] whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => onSelectMethod(m.id)}
                      className="text-left hover:text-[#1D4ED8] hover:underline"
                    >
                      {m.orderLabel} · {m.name}
                    </button>
                  </td>
                  <td className="py-3.5 px-4 text-slate-700">{m.keyFeature}</td>
                  <td className="py-3.5 px-4 text-slate-700">{m.suitableUseCases}</td>
                  <td className="py-3.5 px-4 text-slate-600">{m.deploymentOptions.join('、')}</td>
                  <td className="py-3.5 px-4 text-right font-mono-tabular text-slate-600 whitespace-nowrap">
                    {m.slideCount} 頁
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Recommended Accounts (Slide 14) */}
      <section className="bg-white border border-slate-200 rounded-xl p-6">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-4">
          <h2 className="text-lg font-bold text-[#0F2447]">課前準備：建議預先申請的四個帳號（P.14）</h2>
          <span className="text-xs text-slate-500">
            提醒：GitHub 與 Vercel 需要預先註冊，使用 Gmail 帳號即可完成
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {RECOMMENDED_ACCOUNTS.map((acc) => (
            <div
              key={acc.name}
              className="border border-slate-200 rounded-lg p-4 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                  <span>{acc.preRegisterRequired ? '建議預先註冊' : '隨開隨用'}</span>
                </div>
                <h3 className="text-base font-bold text-[#0F2447]">{acc.name}</h3>
                <p className="mt-1 text-xs font-medium text-slate-800">{acc.purpose}</p>
                <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{acc.features}</p>
              </div>
              <a
                href={acc.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 pt-2.5 border-t border-slate-100 inline-flex items-center gap-1 text-xs font-medium text-[#1D4ED8] hover:underline"
              >
                <span>{acc.url.replace(/^https?:\/\//, '')}</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

import { FileText } from 'lucide-react';

export type ActiveTab = 'overview' | 'methods' | 'workflow' | 'chapters';

interface HeaderProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  onOpenPdf: () => void;
}

const NAV_ITEMS: { id: ActiveTab; label: string }[] = [
  { id: 'overview', label: '總覽統計' },
  { id: 'methods', label: '四大方法' },
  { id: 'workflow', label: '執行與工作項目' },
  { id: 'chapters', label: '簡報架構' },
];

export function Header({ activeTab, onSelectTab, onOpenPdf }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Single-line brand title without adjacent badges or subtitles */}
        <button
          type="button"
          onClick={() => onSelectTab('overview')}
          className="text-left text-sm sm:text-lg font-bold tracking-tight text-[#0F2447] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] rounded"
        >
          楊朝棟教授｜AI 網站建置實務
        </button>

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="主要導覽" className="hidden md:flex items-center gap-6">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`py-2 text-sm font-medium whitespace-nowrap shrink-0 border-b-2 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] ${
                  isActive
                    ? 'border-[#1D4ED8] text-[#0F2447] font-semibold'
                    : 'border-transparent text-slate-600 hover:text-[#0F2447] hover:border-slate-300'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={onOpenPdf}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-medium text-white bg-[#0F2447] hover:bg-[#1E3A8A] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
          >
            <FileText className="w-4 h-4" aria-hidden="true" />
            <span>檢視簡報原檔</span>
          </button>
        </div>
      </div>

      {/* Mobile navigation strip (compact single-line scroll, total header height remains well under 15% of 844px) */}
      <nav
        aria-label="行動版導覽"
        className="md:hidden border-t border-slate-100 bg-white px-4 flex items-center gap-4 overflow-x-auto"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`py-2.5 text-xs font-medium whitespace-nowrap shrink-0 border-b-2 transition-colors ${
                isActive
                  ? 'border-[#1D4ED8] text-[#0F2447] font-semibold'
                  : 'border-transparent text-slate-600'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
}

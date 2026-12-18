import { useEffect, useState } from 'react';
import { Header, type ActiveTab } from './components/Header';
import { MethodsExplorer } from './components/MethodsExplorer';
import { OverviewDashboard } from './components/OverviewDashboard';
import { PdfViewerModal } from './components/PdfViewerModal';
import { PresentationOutline } from './components/PresentationOutline';
import { WorkItemsTracker } from './components/WorkItemsTracker';
import { SPEAKER_PROFILE, type MethodId } from './data/presentationData';
import type { WorkItemFilterOptions } from './utils/analytics';

const STORAGE_KEY = 'thu_ai_presentation_completed_work_items_v1';

function loadCompletedItems(): Set<string> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return new Set(parsed.filter((item): item is string => typeof item === 'string'));
    }
    return new Set();
  } catch {
    return new Set();
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('overview');
  const [selectedMethodId, setSelectedMethodId] = useState<MethodId>('gemini-canvas');
  const [isPdfOpen, setIsPdfOpen] = useState(false);
  const [completedWorkItemIds, setCompletedWorkItemIds] = useState<Set<string>>(() =>
    loadCompletedItems(),
  );
  const [workItemFilters, setWorkItemFilters] = useState<WorkItemFilterOptions>({
    phase: 'all',
    method: 'all-methods',
    priority: 'all',
    query: '',
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(completedWorkItemIds)));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [completedWorkItemIds]);

  const handleToggleWorkItem = (id: string) => {
    setCompletedWorkItemIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const handleResetProgress = () => {
    setCompletedWorkItemIds(new Set());
  };

  const handleSelectMethodFromOverview = (methodId: MethodId) => {
    setSelectedMethodId(methodId);
    setActiveTab('methods');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGoToMethodWorkItems = (methodId: MethodId) => {
    setWorkItemFilters({
      phase: 'all',
      method: methodId,
      priority: 'all',
      query: '',
    });
    setActiveTab('workflow');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectTab = (tab: ActiveTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      <Header
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        onOpenPdf={() => setIsPdfOpen(true)}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
        {activeTab === 'overview' && (
          <OverviewDashboard
            completedWorkItemIds={completedWorkItemIds}
            onNavigateTab={handleSelectTab}
            onSelectMethod={handleSelectMethodFromOverview}
          />
        )}

        {activeTab === 'methods' && (
          <MethodsExplorer
            selectedMethodId={selectedMethodId}
            onSelectMethod={setSelectedMethodId}
            onGoToWorkItems={handleGoToMethodWorkItems}
          />
        )}

        {activeTab === 'workflow' && (
          <WorkItemsTracker
            completedIds={completedWorkItemIds}
            onToggleItem={handleToggleWorkItem}
            onResetProgress={handleResetProgress}
            filters={workItemFilters}
            onUpdateFilters={setWorkItemFilters}
          />
        )}

        {activeTab === 'chapters' && <PresentationOutline />}
      </main>

      <footer className="border-t border-slate-200 bg-white mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-500">
          <div>
            {SPEAKER_PROFILE.department} · {SPEAKER_PROFILE.name} {SPEAKER_PROFILE.title} · {SPEAKER_PROFILE.presentationTitle}
          </div>
          <div className="flex items-center gap-4">
            <a
              href="https://ithu.tw/genai"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#0F2447] hover:underline"
            >
              提示語秘笈
            </a>
            <a
              href="https://vibe.service.thu.edu.tw/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#0F2447] hover:underline"
            >
              東海 Vibe 詞典
            </a>
            <button
              type="button"
              onClick={() => setIsPdfOpen(true)}
              className="hover:text-[#0F2447] hover:underline"
            >
              檢視簡報 PDF
            </button>
          </div>
        </div>
      </footer>

      <PdfViewerModal isOpen={isPdfOpen} onClose={() => setIsPdfOpen(false)} />
    </div>
  );
}

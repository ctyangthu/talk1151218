import { useEffect, useRef } from 'react';
import { Download, ExternalLink, X } from 'lucide-react';
import { SPEAKER_PROFILE } from '../data/presentationData';

interface PdfViewerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PdfViewerModal({ isOpen, onClose }: PdfViewerModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <dialog
      ref={dialogRef}
      onCancel={onClose}
      aria-labelledby="pdf-modal-title"
      className="fixed inset-0 m-auto w-[95vw] max-w-5xl h-[88vh] rounded-xl border border-slate-200 bg-white p-0 shadow-2xl backdrop:bg-slate-900/60"
    >
      <div className="h-full flex flex-col">
        <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <h2 id="pdf-modal-title" className="text-sm sm:text-base font-bold text-[#0F2447] truncate">
              {SPEAKER_PROFILE.presentationTitle}（76 頁簡報原檔）
            </h2>
            <p className="text-xs text-slate-500 truncate">
              {SPEAKER_PROFILE.name} {SPEAKER_PROFILE.title} · {SPEAKER_PROFILE.date}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={SPEAKER_PROFILE.pdfPath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap"
            >
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">新分頁開啟</span>
            </a>
            <a
              href={SPEAKER_PROFILE.pdfPath}
              download="楊朝棟老師_生成式AI賦能簡報1218.pdf"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#0F2447] text-white hover:bg-[#1E3A8A] rounded-lg transition-colors whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>下載 PDF</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="關閉簡報預覽視窗"
              className="p-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="flex-1 bg-slate-100">
          <iframe
            src={SPEAKER_PROFILE.pdfPath}
            title="楊朝棟教授簡報 PDF 原檔預覽"
            className="w-full h-full border-0"
          />
        </div>
      </div>
    </dialog>
  );
}

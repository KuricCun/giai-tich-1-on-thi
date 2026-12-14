import React, { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  Layers,
  BookCheck,
  ClipboardCheck,
  Languages,
  Compass,
  BookMarked,
  Moon,
  Sun,
} from 'lucide-react';
import { NavTab } from './types';
import { useProgress } from './hooks/useProgress';
import { BilingualProvider, useBilingual } from './hooks/useBilingual';
import { DashboardView } from './components/DashboardView';
import { ChaptersView } from './components/ChaptersView';
import { TheoryView } from './components/TheoryView';
import { ExamView } from './components/ExamView';
import { OispView } from './components/OispView';
import { GuideView } from './components/GuideView';
import { QuickRefModal } from './components/QuickRefModal';

const NAV_ITEMS: { id: NavTab; label: string; icon: React.ComponentType<{ className?: string }> }[] =
  [
    { id: 'dashboard', label: 'Tổng quan', icon: LayoutDashboard },
    { id: 'chapters', label: 'Ôn theo chương', icon: Layers },
    { id: 'theory', label: 'Ôn lý thuyết', icon: BookCheck },
    { id: 'exams', label: 'Phòng thi thử', icon: ClipboardCheck },
    { id: 'oisp', label: 'Dịch đề OISP', icon: Languages },
    { id: 'guide', label: 'Ma trận & Chiến lược', icon: Compass },
  ];

function AppContent() {
  const [activeTab, setActiveTab] = useState<NavTab>('dashboard');
  const [chaptersInitialSubTab, setChaptersInitialSubTab] = useState<'bank' | 'sbt'>('bank');
  const [quickRefOpen, setQuickRefOpen] = useState(false);
  const [autoStartWrong, setAutoStartWrong] = useState(false);
  const { showBilingual, toggleBilingual } = useBilingual();
  const [darkMode, setDarkMode] = useState(() => {
    try {
      return localStorage.getItem('gt1_theme') === 'dark';
    } catch {
      return false;
    }
  });

  const {
    progress,
    recordExamAttempt,
    toggleBookmark,
    setExamDate,
    toggleSbtProblem,
    setSbtProblemsBulk,
    resetProgress,
  } = useProgress();

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('gt1_theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('gt1_theme', 'light');
    }
  }, [darkMode]);

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* Sticky Top Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-white/90 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/90">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
          {/* Brand */}
          <button
            type="button"
            onClick={() => setActiveTab('dashboard')}
            className="flex items-center gap-2.5 text-left"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-teal-700 to-teal-900 font-mono text-sm font-extrabold text-amber-300 shadow-xs dark:from-teal-500 dark:to-teal-700 dark:text-slate-950">
              GT1
            </div>
            <div className="hidden sm:block">
              <div className="text-sm font-extrabold leading-tight text-slate-900 dark:text-slate-100">
                Giải Tích 1 Master
              </div>
              <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Ôn thi cuối kỳ MT1003 • HCMUT
              </div>
            </div>
          </button>

          {/* Desktop Navigation (6 Tabs) */}
          <nav aria-label="Điều hướng chính" className="hidden items-center gap-1 xl:flex">
            {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
              const active = activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveTab(id)}
                  className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2 text-xs font-semibold transition ${
                    active
                      ? 'bg-teal-700/10 text-teal-800 dark:bg-teal-950/80 dark:text-teal-300'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  {label}
                </button>
              );
            })}
          </nav>

          {/* Right Tools: Bilingual Toggle, QuickRefModal, Theme Toggle */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleBilingual}
              aria-pressed={showBilingual}
              title="Bật/tắt bản dịch song ngữ VI ↔ EN cho toàn bộ câu hỏi"
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-bold transition ${
                showBilingual
                  ? 'border-sky-300 bg-sky-50 text-sky-900 hover:bg-sky-100 dark:border-sky-800 dark:bg-sky-950/60 dark:text-sky-200 dark:hover:bg-sky-900/60'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <Languages className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden md:inline">Song ngữ</span>
              <span className="font-mono text-[10px]">VI↔EN</span>
            </button>

            <button
              type="button"
              onClick={() => setQuickRefOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-900 transition hover:bg-amber-100 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-300 dark:hover:bg-amber-900/60"
            >
              <BookMarked className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Bảng tra nhanh</span>
            </button>

            <button
              type="button"
              onClick={() => setDarkMode((d) => !d)}
              aria-label={darkMode ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'}
              className="rounded-lg border border-slate-200 bg-white p-2 text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Sub Navigation */}
        <nav
          aria-label="Điều hướng di động"
          className="flex overflow-x-auto border-t border-slate-100 px-2 py-1.5 xl:hidden dark:border-slate-800"
        >
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setActiveTab(id)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'bg-teal-700/10 text-teal-800 dark:bg-teal-950 dark:text-teal-300'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {label}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-6">
        {activeTab === 'dashboard' && (
          <DashboardView
            progress={progress}
            onNavigate={(tab) => {
              if (tab === 'chapters') setChaptersInitialSubTab('sbt');
              setActiveTab(tab);
            }}
            onOpenChaptersBank={() => {
              setChaptersInitialSubTab('bank');
              setActiveTab('chapters');
            }}
            onStartWrongReview={() => {
              setAutoStartWrong(true);
              setActiveTab('exams');
            }}
            onUpdateExamDate={setExamDate}
            onResetProgress={resetProgress}
          />
        )}

        {activeTab === 'chapters' && (
          <ChaptersView
            completedSbtIds={progress.completedSbtIds}
            bookmarkedIds={progress.bookmarkedQuestionIds}
            initialSubTab={chaptersInitialSubTab}
            onToggleBookmark={toggleBookmark}
            onRecordAttempt={recordExamAttempt}
            onToggleSbtProblem={toggleSbtProblem}
            onSetSbtBulk={setSbtProblemsBulk}
          />
        )}

        {activeTab === 'theory' && (
          <TheoryView
            bookmarkedIds={progress.bookmarkedQuestionIds}
            wrongQuestionIds={progress.wrongQuestionIds}
            onToggleBookmark={toggleBookmark}
            onRecordAttempt={recordExamAttempt}
          />
        )}

        {activeTab === 'exams' && (
          <ExamView
            progress={progress}
            autoStartWrong={autoStartWrong}
            onClearAutoStart={() => setAutoStartWrong(false)}
            onToggleBookmark={toggleBookmark}
            onRecordAttempt={recordExamAttempt}
            onSyncSolvedSbtKeys={(keys) => setSbtProblemsBulk(keys, true)}
          />
        )}

        {activeTab === 'oisp' && <OispView />}

        {activeTab === 'guide' && <GuideView onNavigate={setActiveTab} />}
      </main>

      {/* Footer */}
      <footer className="mt-10 border-t border-slate-200/80 py-6 text-center text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
        Giải Tích 1 Master (MT1003) • Tổng hợp đề thi chính thức HCMUT (Đại trà &amp; OISP) + Giáo
        trình Giải tích 1 • Chúc bạn ôn thi hiệu quả và đạt điểm A!
      </footer>

      <QuickRefModal isOpen={quickRefOpen} onClose={() => setQuickRefOpen(false)} />
    </div>
  );
}

export function App() {
  return (
    <BilingualProvider>
      <AppContent />
    </BilingualProvider>
  );
}

export default App;

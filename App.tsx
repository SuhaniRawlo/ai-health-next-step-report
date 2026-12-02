import React, {useState} from 'react';
import {Compass, HelpCircle, MessageSquareText, Stethoscope, Wallet} from 'lucide-react';
import {motion} from 'motion/react';
import {DirectoryView} from './components/DirectoryView';
import {EthicsModal} from './components/EthicsModal';
import {FAQsView} from './components/FAQsView';
import {GuideFlow} from './components/GuideFlow';
import {LowCostCareView} from './components/LowCostCareView';
import {OfflineIndicator} from './components/OfflineIndicator';
import {PrepareScriptView} from './components/PrepareScriptView';
import {PWAInstallButton} from './components/PWAInstallButton';
import {ShareAppButton} from './components/ShareAppButton';
import {AppTab, BarrierId} from './types';

const NAV_ITEMS: {
  id: AppTab;
  label: string;
  mobileLabel: string;
  icon: React.ComponentType<{className?: string}>;
}[] = [
  {id: 'guide', label: 'Next Step', mobileLabel: 'Guide', icon: Compass},
  {id: 'directory', label: 'Whom to See', mobileLabel: 'Care', icon: Stethoscope},
  {id: 'scripts', label: 'What to Say', mobileLabel: 'Scripts', icon: MessageSquareText},
  {id: 'low-cost', label: 'Low-Cost Care', mobileLabel: 'Low-Cost', icon: Wallet},
  {id: 'faqs', label: 'FAQs', mobileLabel: 'FAQs', icon: HelpCircle},
];

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('guide');
  const [activeBarrier, setActiveBarrier] = useState<BarrierId>('not-sure-serious');
  const [highlightedSpecialistId, setHighlightedSpecialistId] = useState<string | undefined>(
    undefined,
  );
  const [selectedScriptId, setSelectedScriptId] = useState<string | undefined>(undefined);
  const [isSafetyOpen, setIsSafetyOpen] = useState(false);

  const handleNavigateTab = (
    tab: AppTab,
    opts?: {specialistId?: string; scriptId?: string},
  ) => {
    if (opts?.specialistId) {
      setHighlightedSpecialistId(opts.specialistId);
    }
    if (opts?.scriptId) {
      setSelectedScriptId(opts.scriptId);
    }
    setActiveTab(tab);
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-[#F8FAFB] text-slate-900 print:bg-white print:min-h-0">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 h-[440px] bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(15,118,110,0.09),transparent)] print:hidden"
      />
      <header className="sticky top-0 z-30 bg-[#F8FAFB]/90 backdrop-blur-md border-b border-slate-200/80 print:hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-14 lg:h-16 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => handleNavigateTab('guide')}
            className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
          >
            Next Step Guide
          </button>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium"
          >
            {NAV_ITEMS.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigateTab(item.id)}
                  className={`py-5 border-b-2 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${
                    active
                      ? 'border-teal-700 text-slate-900 font-semibold'
                      : 'border-transparent text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center shrink-0">
            <PWAInstallButton
              fallbackAction={() => setIsSafetyOpen(true)}
              fallbackLabel="Privacy & Safety"
            />
          </div>
        </div>
      </header>

      <main className="relative z-10 flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10 pb-24 md:pb-12 print:p-0 print:max-w-none">
        <motion.div
          key={activeTab}
          initial={{opacity: 0, y: 6}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.18, ease: [0.16, 1, 0.3, 1]}}
        >
          {activeTab === 'guide' && (
            <GuideFlow
              onNavigateTab={handleNavigateTab}
              onOpenSafety={() => setIsSafetyOpen(true)}
              activeBarrier={activeBarrier}
              onSelectBarrier={setActiveBarrier}
            />
          )}

          {activeTab === 'directory' && (
            <DirectoryView
              highlightedSpecialistId={highlightedSpecialistId}
              onJumpToLowCost={() => handleNavigateTab('low-cost')}
            />
          )}

          {activeTab === 'scripts' && <PrepareScriptView initialScriptId={selectedScriptId} />}

          {activeTab === 'low-cost' && <LowCostCareView />}

          {activeTab === 'faqs' && (
            <FAQsView
              onStartGuide={() => handleNavigateTab('guide')}
              onOpenSafetyModal={() => setIsSafetyOpen(true)}
            />
          )}
        </motion.div>
      </main>

      <footer className="hidden md:block border-t border-slate-200 bg-white/60 print:hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            Next Step Guide · Fixed decision tree · No AI medical advice · Zero personal data
            collected
          </p>
          <div className="flex items-center gap-5">
            <ShareAppButton variant="footer" label="Share app" />
            <button
              type="button"
              onClick={() => setIsSafetyOpen(true)}
              className="font-medium text-slate-700 hover:text-teal-800 hover:underline"
            >
              Safety &amp; Privacy
            </button>
            <span className="tabular-nums font-medium text-slate-700">
              Emergency: 112 / 108 · Tele-MANAS: 14416
            </span>
          </div>
        </div>
      </footer>

      <nav
        aria-label="Mobile bottom navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 pb-safe print:hidden"
      >
        <div className="grid grid-cols-5 items-center h-[60px]">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigateTab(item.id)}
                className={`h-full flex flex-col items-center justify-center gap-1 transition-colors ${
                  active ? 'text-teal-700' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <Icon className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span className="text-[11px] font-medium tracking-tight leading-none whitespace-nowrap">
                  {item.mobileLabel}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      <OfflineIndicator />
      <EthicsModal isOpen={isSafetyOpen} onClose={() => setIsSafetyOpen(false)} />
    </div>
  );
}

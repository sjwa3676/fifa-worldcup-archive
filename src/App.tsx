import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TabId } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomeSection } from './components/HomeSection';
import { TimelineSection } from './components/TimelineSection';
import { EvolutionSection } from './components/EvolutionSection';
import { FutureSection } from './components/FutureSection';
import { ArchiveSection } from './components/ArchiveSection';
import { Landmark, Compass, HelpCircle } from 'lucide-react';

export default function App() {
  const [currentTab, setCurrentTab] = useState<TabId>('home');

  // Quick helper to choose which component is rendered under animation wrapping
  const renderTabContent = () => {
    switch (currentTab) {
      case 'home':
        return (
          <HomeSection
            key="home-tab"
            onExploreTimeline={() => setCurrentTab('timeline')}
            onExploreQuiz={() => setCurrentTab('archives-quiz')}
          />
        );
      case 'timeline':
        return <TimelineSection key="timeline-tab" />;
      case 'evolution':
        return <EvolutionSection key="evolution-tab" />;
      case 'future':
        return <FutureSection key="future-tab" />;
      case 'archives-quiz':
        return <ArchiveSection key="archive-quiz-tab" />;
      default:
        return <HomeSection key="home-default" onExploreTimeline={() => setCurrentTab('timeline')} onExploreQuiz={() => setCurrentTab('archives-quiz')} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#020e0a] text-slate-100 flex flex-col font-sans selection:bg-[#D4AF37]/30 selection:text-white" id="applet-main-sandbox">
      
      {/* HEADER COMPONENT */}
      <Header currentTab={currentTab} setCurrentTab={setCurrentTab} />

      {/* DYNAMIC SCENIC DISPLAY AND TRANSITIONS */}
      <main className="flex-grow w-full max-w-7xl mx-auto px-4 md:px-8 py-10 md:py-14">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            id={`tab-wrapper-pane-${currentTab}`}
            className="w-full"
          >
            {renderTabContent()}
          </motion.div>
        </AnimatePresence>

        {/* BOTTOM QUICK PROMOTION BANNER FOR HIGHER USER ENGAGEMENT */}
        {currentTab !== 'archives-quiz' && (
          <motion.section 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-20 p-6 rounded-2xl bg-gradient-to-r from-emerald-950/20 via-[#031d14]/60 to-[#022a1c]/25 border border-emerald-950 flex flex-col md:flex-row items-center justify-between gap-6"
            id="applet-promo-banner"
          >
            <div className="space-y-1.5 text-center md:text-left">
              <h4 className="font-sans font-bold text-sm text-slate-100 flex items-center justify-center md:justify-start gap-1.5">
                <Compass className="w-4 h-4 text-[#D4AF37]" />
                <span>나의 피파 월드컵 역사 점수는 몇 점일까요?</span>
              </h4>
              <p className="text-xs text-slate-450 font-sans max-w-xl leading-normal">
                역사 탐색만으로는 나의 호기심을 전부 충족시키지 못했다면 바로가기 버튼을 통해 
                성문화된 월드컵 명장면 사료 역사 퀴즈 6개 문항에 바로 도전해 보세요.
              </p>
            </div>
            <button
              onClick={() => setCurrentTab('archives-quiz')}
              className="px-5 py-2 rounded-full font-sans font-bold text-xs bg-emerald-950 text-[#D4AF37] border border-emerald-850 hover:bg-[#D4AF37] hover:border-[#D4AF37] hover:text-emerald-950 transition-all duration-300 shadow-md whitespace-nowrap shrink-0"
              id="promo-banner-quiz-redirect-btn"
            >
              지금 바로 퀴즈 참가하기
            </button>
          </motion.section>
        )}
      </main>

      {/* FOOTER COMPONENT */}
      <Footer />
    </div>
  );
}

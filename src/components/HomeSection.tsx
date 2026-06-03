import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ERA_DATA_LIST } from '../data/worldCupData';
import { EraData, TournamentInfo } from '../types';
import { BookOpen, Trophy, Users, Play, Award, HelpCircle, X, ChevronRight, Check } from 'lucide-react';

interface HomeSectionProps {
  onExploreTimeline: () => void;
  onExploreQuiz: () => void;
}

export const HomeSection: React.FC<HomeSectionProps> = ({ onExploreTimeline, onExploreQuiz }) => {
  const [selectedEra, setSelectedEra] = useState<EraData | null>(null);
  const [activeTournament, setActiveTournament] = useState<TournamentInfo | null>(null);

  return (
    <div className="space-y-16" id="home-section-viewport">
      {/* HERO HERO HERO */}
      <section className="relative overflow-hidden rounded-2xl md:rounded-3xl bg-[#032e1f] border border-emerald-800/40 shadow-2xl p-6 md:p-12 lg:p-16 text-center">
        {/* Decorative elements */}
        <div className="absolute inset-0 bg-radial-gradient from-emerald-900/60 to-transparent pointer-events-none opacity-40" />
        <div className="absolute top-0 left-0 w-32 h-32 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/80 border border-emerald-800/60 text-[#D4AF37] font-mono text-[10px] uppercase tracking-widest font-extrabold shadow-sm"
          >
            <Trophy className="w-3.5 h-3.5" />
            <span>SINCE 1930 · 정식 박물관 소장</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-sans text-3xl md:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight"
          >
            인류 최대의 축구 축제,<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-[#D4AF37] to-amber-200">
              그 찬란한 역사적 발자취
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-slate-350 select-none text-sm md:text-base leading-relaxed max-w-2xl mx-auto font-sans"
          >
            첫 우루과이 월드컵의 조용한 휘슬부터, 전설적 영웅 펠레를 거쳐 마라도나의 드라마틱한 손짓, 
            리오넬 메시가 증명해낸 GOAT의 완벽한 왕관까지. 100년에 육박하는 역사적인 월드컵 기록과 
            전술 역사의 전개를 이곳에서 심도 있게 탐색하십시오.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <button
              onClick={onExploreTimeline}
              className="w-full sm:w-auto px-6 py-3 rounded-full font-bold text-sm bg-[#D4AF37] text-emerald-950 hover:bg-[#e6c13d] transition-all duration-300 shadow-lg shadow-emerald-950/70 hover:scale-105"
              id="hero-btn-explore-timeline"
            >
              대회별 타임라인 탐색하기
            </button>
            <button
              onClick={onExploreQuiz}
              className="w-full sm:w-auto px-6 py-3 rounded-full font-bold text-sm border border-slate-700 hover:border-slate-500 bg-emerald-950/20 hover:bg-emerald-900/30 text-white transition-all duration-300 shadow-md"
              id="hero-btn-explore-quiz"
            >
              역사 퀴즈 챌린지 풀기
            </button>
          </motion.div>
        </div>
      </section>

      {/* ERAS SECTIONS */}
      <section className="space-y-8" id="eras-grid-section">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <h2 className="font-sans text-2xl md:text-3xl font-bold text-[#D4AF37] tracking-tight">
              피치 위의 위대한 세대적 구분
            </h2>
            <p className="text-sm text-slate-400 font-sans">
              월드컵 역사를 관통하는 4개의 핵심 대서사시를 감상해 보십시오.
            </p>
          </div>
          <span className="text-xs font-mono text-emerald-400/80 bg-emerald-950/60 border border-emerald-900/50 px-3 py-1 rounded-full">
            시대별 데이터 100% 완전 소장
          </span>
        </div>

        {/* The Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8" id="eras-cards-grid">
          {ERA_DATA_LIST.map((era, index) => (
            <motion.div
              key={era.id}
              id={`era-card-${era.id}`}
              className="group overflow-hidden rounded-2xl bg-gradient-to-br from-[#051e15] to-[#01140e] border border-emerald-900/30 hover:border-emerald-700/60 shadow-xl transition-all duration-500 flex flex-col"
              whileHover={{ y: -6, transition: { duration: 0.3 } }}
            >
              {/* Image Banner */}
              <div className="relative h-48 md:h-56 overflow-hidden">
                <img
                  src={era.keyHighlightImage}
                  alt={era.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 brightness-90 saturate-75"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#051e15] via-transparent to-black/30" />
                <span className="absolute top-4 right-4 bg-emerald-950/90 border border-[#D4AF37]/50 text-[#D4AF37] px-3 py-1 rounded-full font-mono text-xs font-extrabold tracking-wide">
                  {era.period}
                </span>
              </div>

              {/* Card Body */}
              <div className="p-6 md:p-8 flex flex-col flex-grow justify-between space-y-6">
                <div className="space-y-3">
                  <h3 className="font-sans text-xl md:text-2xl font-bold text-slate-100 group-hover:text-[#D4AF37] transition-colors duration-200">
                    {era.title}
                  </h3>
                  <p className="text-xs md:text-sm text-emerald-400 font-sans tracking-wide">
                    {era.subtitle}
                  </p>
                  <p className="text-xs md:text-sm text-slate-400 leading-relaxed font-sans line-clamp-3">
                    {era.description}
                  </p>
                </div>

                <div className="border-t border-emerald-950 pt-4 flex items-center justify-between">
                  <span className="text-xs text-slate-500 font-mono">
                    수록 대회 정보: {era.tournaments.length}개
                  </span>
                  <button
                    onClick={() => setSelectedEra(era)}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-full font-sans font-bold text-xs bg-emerald-900/20 text-[#D4AF37] hover:bg-emerald-900/80 transition-colors duration-300"
                    id={`era-detail-btn-${era.id}`}
                  >
                    <span>자세히 관람하기</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* INTERACTIVE DETAILS MODAL */}
      <AnimatePresence>
        {selectedEra && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="bg-[#051e15] border border-emerald-800/40 rounded-2xl md:rounded-3xl shadow-2xl w-full max-w-4xl max-h-[85vh] overflow-hidden flex flex-col"
              id="era-detail-modal"
            >
              {/* Header */}
              <div className="relative p-6 md:p-8 bg-gradient-to-r from-emerald-950 to-teal-950 border-b border-emerald-800/30 flex items-center justify-between">
                <div>
                  <span className="text-xs font-mono font-bold text-[#D4AF37] bg-emerald-950 border border-emerald-800/50 px-2.5 py-1 rounded-full mr-2">
                    {selectedEra.period}
                  </span>
                  <h3 className="inline-block mt-2 md:mt-0 font-sans text-2xl font-bold text-white align-middle">
                    {selectedEra.title}
                  </h3>
                  <p className="text-emerald-400 font-sans text-xs mt-1">
                    {selectedEra.subtitle}
                  </p>
                </div>
                <button
                  onClick={() => {
                    setSelectedEra(null);
                    setActiveTournament(null);
                  }}
                  className="p-1.5 rounded-full hover:bg-emerald-900/40 text-slate-300 hover:text-white transition-colors duration-200"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Contents Area (Scrollable) */}
              <div className="p-6 md:p-8 overflow-y-auto flex-grow space-y-8 max-h-[60vh] max-w-full">
                {/* Historical Context Description */}
                <div className="space-y-4">
                  <h4 className="font-sans text-emerald-400 font-bold text-sm tracking-wider uppercase border-b border-emerald-950 pb-2">
                    시대적 배경과 역사적 유산
                  </h4>
                  <p className="text-slate-300 font-sans leading-relaxed text-sm">
                    {selectedEra.description}
                  </p>
                  
                  {/* Summary Bullets */}
                  <ul className="space-y-3 bg-emerald-950/40 border border-emerald-900/30 p-4 rounded-xl">
                    {selectedEra.summaryPoints.map((point, index) => (
                      <li key={index} className="flex gap-2 text-xs md:text-sm text-slate-400">
                        <Check className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Individual Tournament Tabs */}
                <div className="space-y-4">
                  <h4 className="font-sans text-emerald-400 font-bold text-sm tracking-wider uppercase border-b border-emerald-950 pb-2">
                    시대 내 대표 월드컵 대회 ({selectedEra.tournaments.length}개 개최)
                  </h4>

                  {/* Grid or Tab Headers */}
                  <div className="flex flex-wrap gap-2">
                    {selectedEra.tournaments.map((tournament) => (
                      <button
                        key={tournament.year}
                        onClick={() => setActiveTournament(tournament)}
                        className={`px-4 py-2 rounded-xl text-xs font-mono font-bold tracking-wider border transition-all duration-300 ${
                          (activeTournament?.year || selectedEra.tournaments[0].year) === tournament.year
                            ? 'bg-[#D4AF37] text-emerald-950 border-[#D4AF37] font-black'
                            : 'bg-emerald-950/50 text-slate-300 border-emerald-900 hover:bg-emerald-900/50 hover:text-white'
                        }`}
                      >
                        {tournament.year} {tournament.host}
                      </button>
                    ))}
                  </div>

                  {/* Tournament Detail Pane */}
                  {(() => {
                    const currentTourney = activeTournament || selectedEra.tournaments[0];
                    return (
                      <motion.div
                        key={currentTourney.year}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-emerald-950/30 border border-emerald-900/30 rounded-xl overflow-hidden p-6 gap-6 grid grid-cols-1 md:grid-cols-3"
                      >
                        {/* Stats Panel */}
                        <div className="space-y-4 md:col-span-1 border-r border-emerald-900/30 pr-0 md:pr-4">
                          <h5 className="font-sans text-[#D4AF37] text-lg font-black tracking-normal">
                            {currentTourney.year} {currentTourney.host}
                          </h5>

                          <div className="space-y-3 font-mono text-xs">
                            <div className="flex justify-between py-1 bg-emerald-950/20 px-2 rounded">
                              <span className="text-slate-500">우승국 (Winner)</span>
                              <span className="text-slate-100 font-bold">{currentTourney.winner}</span>
                            </div>
                            <div className="flex justify-between py-1 bg-emerald-950/20 px-2 rounded">
                              <span className="text-slate-500">준우승국</span>
                              <span className="text-slate-200">{currentTourney.runnerUp}</span>
                            </div>
                            <div className="flex justify-between py-1 bg-emerald-950/20 px-2 rounded">
                              <span className="text-slate-500">득점왕 (Top Scorer)</span>
                              <span className="text-[#D4AF37] font-bold">{currentTourney.topScorer}</span>
                            </div>
                            <div className="flex justify-between py-1 bg-emerald-950/20 px-2 rounded">
                              <span className="text-slate-500">총 득점수 (Goals)</span>
                              <span className="text-slate-205 font-bold">{currentTourney.goals}골 <span className="text-slate-500">({(currentTourney.goals / currentTourney.matches).toFixed(1)}/경기)</span></span>
                            </div>
                            <div className="flex justify-between py-1 bg-[#D4AF37]/5 px-2 rounded">
                              <span className="text-slate-500">총 관중수 (Att)</span>
                              <span className="text-amber-200 font-bold">{currentTourney.attendance}</span>
                            </div>
                          </div>
                        </div>

                        {/* Story Panel */}
                        <div className="space-y-3 md:col-span-2">
                          <span className="inline-flex items-center gap-1 text-[11px] font-sans font-extrabold uppercase tracking-widest text-[#D4AF37]">
                            <BookOpen className="w-3.5 h-3.5" />
                            <span>대표적인 역사적 증언</span>
                          </span>
                          <p className="font-sans text-xs md:text-sm text-slate-300 leading-relaxed">
                            {currentTourney.notableStory}
                          </p>

                          {/* Cover placeholder representing aesthetic elements */}
                          <div className="h-28 rounded-lg overflow-hidden relative border border-emerald-900/40">
                            <img 
                              src={currentTourney.image} 
                              alt="Football" 
                              className="w-full h-full object-cover brightness-75 grayscale hover:grayscale-0 transition-all duration-300"
                              referrerPolicy="no-referrer"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/80 to-transparent flex items-end p-2">
                              <span className="text-[10px] text-slate-400 font-mono font-bold uppercase tracking-wider">
                                축구의 역사 한 장면 · {currentTourney.host} {currentTourney.year}
                              </span>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })()}
                </div>
              </div>

              {/* Close footer button */}
              <div className="p-4 md:p-6 bg-emerald-950/60 border-t border-emerald-950 flex justify-end">
                <button
                  onClick={() => {
                    setSelectedEra(null);
                    setActiveTournament(null);
                  }}
                  className="px-6 py-2 rounded-full font-bold text-xs bg-emerald-800 hover:bg-emerald-700 text-white transition-colors duration-200"
                >
                  기록 보관소 닫기
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

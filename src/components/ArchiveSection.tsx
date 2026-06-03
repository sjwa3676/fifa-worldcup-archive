import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { WORLD_CUP_QUIZ } from '../data/worldCupData';
import { QuizQuestion } from '../types';
import { Award, CheckCircle, XCircle, RefreshCw, HelpCircle, ArrowRight, ShieldCheck, Gamepad2 } from 'lucide-react';

export const ArchiveSection: React.FC = () => {
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [selectedAns, setSelectedAns] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);

  const activeQuestion: QuizQuestion = WORLD_CUP_QUIZ[currentIdx];

  const handleOptionSelect = (idx: number) => {
    if (isSubmitted) return;
    setSelectedAns(idx);
  };

  const handleAnswerSubmit = () => {
    if (selectedAns === null || isSubmitted) return;
    
    setIsSubmitted(true);
    if (selectedAns === activeQuestion.correctAnswerIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentIdx + 1 < WORLD_CUP_QUIZ.length) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedAns(null);
      setIsSubmitted(false);
    } else {
      setIsCompleted(true);
    }
  };

  const handleQuizReset = () => {
    setCurrentIdx(0);
    setSelectedAns(null);
    setIsSubmitted(false);
    setScore(0);
    setIsCompleted(false);
  };

  // Evaluate title reward badge depending on achieved score
  const getScoreReport = () => {
    const total = WORLD_CUP_QUIZ.length;
    const ratio = score / total;
    if (ratio >= 1.0) return { title: '월드컵 대공 불멸의 레전드', desc: '100여 년의 월드컵 역사를 완전히 마스터하셨습니다! 피파 공식 역사 수석 연구원으로 임명합니다.', badgeClass: 'bg-yellow-500 text-emerald-950 border-yellow-300' };
    if (ratio >= 0.75) return { title: '피치 위의 마스터 큐레이터', desc: '훌륭한 축구 지성인입니다. 전술적 변동성과 역사적 순간을 잘 숙지하고 계시네요.', badgeClass: 'bg-emerald-500 text-slate-100 border-emerald-300' };
    if (ratio >= 0.5) return { title: '축구 아카이브 명예 보디가드', desc: '기본적인 전설 스토리는 모두 수집하셨습니다! 한 번 더 아카이브를 탐독해 보십시오.', badgeClass: 'bg-cyan-500 text-slate-105 border-cyan-300' };
    return { title: '열정적인 새내기 서포터', desc: '아직 역사관에 발굴해 낼 재미난 팩트 에피소드들이 잔뜩 남아있습니다. 힘내십시오!', badgeClass: 'bg-slate-700 text-slate-350 border-slate-550' };
  };

  const report = getScoreReport();

  return (
    <div className="max-w-3xl mx-auto space-y-12 animate-fade-in" id="archive-quiz-section">
      {/* HEADER SECTION */}
      <div className="space-y-4 text-center">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-950 border border-emerald-900/50 text-[#D4AF37] rounded-full text-xs font-mono font-bold uppercase tracking-wider">
          <Gamepad2 className="w-3.5 h-3.5" />
          <span>Interactive Play Arena</span>
        </span>
        <h2 className="font-sans text-2xl md:text-3.5xl font-extrabold text-white tracking-tight">
          FIFA 월드컵 역사관 퀴즈 챌린지
        </h2>
        <p className="text-slate-400 text-xs md:text-sm leading-relaxed max-w-xl mx-auto font-sans">
          우리가 자랑하는 보관소 소장 기록들에서 출제된 미니 역사 퀴즈를 풀며, 
          자신의 축구 덕력을 입증하시고 명예 큐레이터 뱃지를 획득해 보십시오.
        </p>
      </div>

      {/* COMPLETED VIEW */}
      {isCompleted ? (
        <motion.div
          key="completed-block"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-gradient-to-br from-[#051e15] to-[#01140e] border border-emerald-900/30 rounded-2xl p-8 md:p-12 text-center shadow-2xl space-y-8"
          id="quiz-completed-badge-card"
        >
          <div className="relative w-28 h-28 mx-auto flex items-center justify-center bg-emerald-950/80 border-2 border-[#D4AF37] rounded-full shadow-lg shadow-[#D4AF37]/20">
            <Award className="w-14 h-14 text-[#D4AF37] animate-bounce" />
          </div>

          <div className="space-y-3">
            <span className="font-mono text-xs font-bold text-slate-450 uppercase tracking-widest block">
              CHALLENGE COMPLETED · 평가 종결
            </span>
            <div className="text-3xl md:text-4xl font-sans font-black text-white">
              최종 스코어 : <span className="text-[#D4AF37]">{score}</span> / {WORLD_CUP_QUIZ.length}
            </div>
            
            {/* Crowned Badge Display */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-xs font-sans font-extrabold tracking-wide mt-2 shadow-lg select-none uppercase shadow-black/80">
              <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
              <span className="text-[#D4AF37]">{report.title}</span>
            </div>

            <p className="font-sans text-xs md:text-sm text-slate-400 max-w-lg mx-auto pt-2 leading-relaxed">
              {report.desc}
            </p>
          </div>

          <div className="border-t border-emerald-950 pt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={handleQuizReset}
              className="w-full sm:w-auto px-6 py-3 rounded-full font-bold text-xs bg-[#D4AF37] text-emerald-950 hover:bg-[#e6c13d] transition-all duration-300 shadow-md shadow-emerald-950 flex items-center justify-center gap-2"
              id="quiz-reset-btn"
            >
              <RefreshCw className="w-4 h-4" />
              <span>챌린지 처음부터 재도전하기</span>
            </button>
          </div>
        </motion.div>
      ) : (
        /* ACTIVE CONFLICT PLAYGROUND */
        <motion.div
          key="quiz-playground-card"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-[#051e15] to-[#01140e] border border-emerald-950 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6"
          id={`quiz-question-card-${activeQuestion.id}`}
        >
          {/* Progress Indicator */}
          <div className="flex items-center justify-between border-b border-emerald-950 pb-3">
            <span className="font-mono text-xs font-semibold text-emerald-400">
              Q.0{currentIdx + 1} / 0{WORLD_CUP_QUIZ.length}
            </span>
            <div className="w-1/2 bg-emerald-950 h-1.5 rounded-full overflow-hidden border border-emerald-900/40">
              <div 
                className="h-full bg-[#D4AF37] transition-all duration-300"
                style={{ width: `${((currentIdx + 1) / WORLD_CUP_QUIZ.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Question Text */}
          <div className="space-y-4">
            <div className="p-3 bg-emerald-950/20 border-l-2 border-[#D4AF37] rounded-r-lg">
              <h3 className="font-sans text-base md:text-lg font-black text-slate-100 leading-snug">
                {activeQuestion.question}
              </h3>
            </div>

            {/* Answer Selector Rows */}
            <div className="grid grid-cols-1 gap-3 pt-2" id="quiz-option-list">
              {activeQuestion.options.map((opt, oIdx) => {
                const isSelected = selectedAns === oIdx;
                
                let rowBgStyle = 'bg-[#03150F]/70 text-slate-300 border-emerald-950/70 hover:bg-emerald-900/10 hover:border-emerald-800/40';
                
                if (isSelected) {
                  rowBgStyle = 'border-[#D4AF37] bg-[#D4AF37]/5 text-[#D4AF37] font-semibold';
                }

                if (isSubmitted) {
                  if (oIdx === activeQuestion.correctAnswerIndex) {
                    rowBgStyle = 'border-emerald-500 bg-emerald-500/10 text-emerald-400 font-bold';
                  } else if (isSelected) {
                    rowBgStyle = 'border-red-500 bg-red-500/15 text-red-400 line-through';
                  } else {
                    rowBgStyle = 'border-slate-900 bg-slate-950/20 text-slate-600';
                  }
                }

                return (
                  <button
                    key={oIdx}
                    onClick={() => handleOptionSelect(oIdx)}
                    disabled={isSubmitted}
                    id={`quiz-option-${oIdx}`}
                    className={`w-full text-left p-4 rounded-xl border text-xs md:text-sm font-sans transition-all duration-300 flex items-center justify-between select-none ${rowBgStyle}`}
                  >
                    <span>{opt}</span>
                    {isSubmitted && oIdx === activeQuestion.correctAnswerIndex && (
                      <CheckCircle className="w-4 md:w-5 h-4 md:h-5 text-emerald-400 shrink-0" />
                    )}
                    {isSubmitted && isSelected && oIdx !== activeQuestion.correctAnswerIndex && (
                      <XCircle className="w-4 md:w-5 h-4 md:h-5 text-red-400 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Correct feedback & Explanation Essay cards */}
          <AnimatePresence>
            {isSubmitted && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className={`p-4 md:p-5 rounded-xl text-xs md:text-sm font-sans border space-y-2 ${
                  selectedAns === activeQuestion.correctAnswerIndex
                    ? 'bg-emerald-950/45 border-emerald-900/40 text-emerald-305'
                    : 'bg-amber-950/20 border-amber-900/30 text-amber-205'
                }`}
                id="quiz-explanation-box"
              >
                <div className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-[11px] mb-1">
                  <HelpCircle className="w-4 h-4 text-[#D4AF37]" />
                  <span>사료 연구 보완 설명 요약</span>
                </div>
                <p className="leading-relaxed">
                  {activeQuestion.explanation}
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Action Submission row */}
          <div className="border-t border-emerald-950 pt-5 flex justify-end">
            {!isSubmitted ? (
              <button
                onClick={handleAnswerSubmit}
                disabled={selectedAns === null}
                className={`px-6 py-2.5 rounded-full font-bold text-xs select-none shadow transition-all duration-300 ${
                  selectedAns !== null
                    ? 'bg-[#D4AF37] text-emerald-950 hover:bg-[#e6c13d] scale-[1.02]'
                    : 'bg-emerald-950/30 text-slate-500 border border-emerald-900/20 cursor-not-allowed'
                }`}
                id="quiz-submit-ans-btn"
              >
                답안 제출하기 (Submit)
              </button>
            ) : (
              <button
                onClick={handleNextQuestion}
                className="px-6 py-2.5 rounded-full font-bold text-xs bg-[#D4AF37] text-emerald-950 hover:bg-[#e6c13d] shadow-md hover:scale-[1.02] transition-all duration-300 flex items-center gap-1.5 select-none"
                id="quiz-next-question-btn"
              >
                <span>
                  {currentIdx + 1 === WORLD_CUP_QUIZ.length ? '명예 뱃지 확인하기' : '다음 문제 기용하기'}
                </span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </motion.div>
      )}
    </div>
  );
};

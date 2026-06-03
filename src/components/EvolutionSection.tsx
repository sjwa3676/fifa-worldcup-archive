import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TACTICAL_EVOLUTIONS } from '../data/worldCupData';
import { TacticalEvolution } from '../types';
import { Award, Layers, ShieldAlert, Cpu, ListCollapse, ChevronRight, Activity } from 'lucide-react';

export const EvolutionSection: React.FC = () => {
  const [selectedTactic, setSelectedTactic] = useState<TacticalEvolution>(TACTICAL_EVOLUTIONS[0]);

  // Scaled bar charts dataset for team transitions
  const teamScaleData = [
    { era: '1930 - 1934', teams: 13, label: '초대 대회 수작업 차출 체제', width: 'w-[27%]', color: 'bg-emerald-700' },
    { era: '1938 - 1978', teams: 16, label: '포스트 전란기 정돈 체제', width: 'w-[33%]', color: 'bg-teal-600' },
    { era: '1982 - 1994', teams: 24, label: '글로벌 예선 쿼터 확대 개편', width: 'w-[50%]', color: 'bg-emerald-500' },
    { era: '1998 - 2022', teams: 32, label: '32강 8개조 정석 밸런스 황금기', width: 'w-[66%]', color: 'bg-[#D4AF37]' },
    { era: '2026 - 미래', teams: 48, label: '초대형 48개국 지구촌 완전제전 시대', width: 'w-[100%]', color: 'bg-cyan-500' },
  ];

  // History Rules Timeline
  const ruleEvolution = [
    { year: '1954', title: '선수 등번호 의무 제정', desc: '선수 식별을 정교화하기 위해 유니폼 등 뒤에 의무적인 유서 깊은 고유 번호 기재를 의무화했습니다.' },
    { year: '1970', title: '옐로 · 레드카드 & 교체카드 도입', desc: '경고 누적 퇴장 제도를 시각화시켜 정립했으며, 선수 보호를 위해 교체 카드 2장 제도를 처음 승인했습니다.' },
    { year: '1982', title: '승부차기 공식 돌입', desc: '동점 연속 재경기의 피로를 해소하고 각본을 정돈하고자 잔혹한 11미터 패널티 승부차기가 도입되었습니다.' },
    { year: '2014', title: '골라인 판독 기술(GLT) 도입', desc: '앙리나 램파드의 원통한 유령골 논란을 종식하기 위해 정교한 볼 센서 트래킹 판독기가 배치되었습니다.' },
    { year: '2018', title: '비디오 판독(VAR) 전격 통과', desc: '심판의 시각 사각지대를 전격 폐지하고 정직하고 깨끗한 투명 축구 페어플레이를 확립했습니다.' },
    { year: '2022', title: '교체 5인제 & 반자동 오프사이드', desc: '코로나 시대 후 건강 보호차 교체 5인이 안착됐고 인공지능이 무서운 속도로 실시간 오프사이드를 가려냅니다.' }
  ];

  return (
    <div className="space-y-16 animate-fade-in" id="evolution-section-layout">
      {/* HEADER EXPLANATION */}
      <div className="space-y-4 text-center md:text-left">
        <span className="text-xs font-mono font-bold tracking-widest text-[#D4AF37] uppercase bg-emerald-950/70 border border-emerald-900/50 px-3 py-1 rounded-full">
          Format & Tactical Philosophy
        </span>
        <h2 className="font-sans text-3xl md:text-4xl font-extrabold text-white tracking-tight">
          피티 위의 전술 지성과 경기 방식의 진화
        </h2>
        <p className="text-slate-400 text-xs md:text-sm max-w-4xl font-sans">
          월드컵의 경기장 규칙은 거친 몸싸움 위주의 낭만적 초창기에서, 점차 정밀한 통제와 기술의 규칙 속으로 변화했습니다. 
          아래 인포그래픽과 인터랙티브 축구 전술판을 조작하며 축구 지성 발전의 흐름을 직접 느껴보십시오.
        </p>
      </div>

      {/* DYNAMIC SHADOW TACTICAL PITCH SECTION */}
      <section className="bg-[#041a12] border border-emerald-900/40 rounded-2xl md:rounded-3xl p-6 md:p-10 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8" id="tactics-canvas-block">
        
        {/* LEFT COLUMN: Formation Selectors & Detail Descriptions */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <span className="text-[11px] font-mono text-emerald-400 uppercase tracking-widest font-extrabold block">
              TACTICS BOARD · 정밀 전술 수판
            </span>
            <h3 className="font-sans text-xl md:text-2xl font-black text-white tracking-tight">
              역사상 시대를 울린 대표 전술 포메이션
            </h3>
            <p className="font-sans text-xs md:text-sm text-slate-400 leading-relaxed">
              각 버튼을 탭해 보십시오. 피치 오른쪽의 선수 위치 말판 노드가 해당 시대 전설적인 전술 배치 양식으로 유기적이고 부드럽게 무리 지어 이동합니다.
            </p>

            {/* Tactical Switch Tabs */}
            <div className="flex flex-col gap-2 pt-2" id="tactical-switches">
              {TACTICAL_EVOLUTIONS.map((tactic) => (
                <button
                  key={tactic.era}
                  onClick={() => setSelectedTactic(tactic)}
                  id={`tactic-tab-${tactic.era}`}
                  className={`w-full text-left px-4 py-3 rounded-xl border font-sans text-xs transition-all duration-300 flex items-center justify-between ${
                    selectedTactic.era === tactic.era
                      ? 'bg-[#D4AF37] text-emerald-950 border-[#D4AF37] font-bold shadow'
                      : 'bg-[#03150F]/70 text-slate-300 border-emerald-950 hover:bg-emerald-900/10 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="font-mono px-1.5 py-0.5 rounded bg-black/10 font-bold opacity-80 text-[10px]">
                      {tactic.era}
                    </span>
                    <span className="truncate">{tactic.name}</span>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 shrink-0" />
                </button>
              ))}
            </div>
          </div>

          {/* Description Card of Selected Tactic */}
          <div className="bg-emerald-950/40 border border-emerald-900/20 p-5 rounded-xl space-y-3">
            <h5 className="font-sans text-[#D4AF37] text-xs font-black tracking-widest uppercase">
              전술적 핵심 분석 요강
            </h5>
            <p className="font-sans text-xs text-slate-350 leading-relaxed">
              {selectedTactic.description}
            </p>
            <div className="font-sans text-[11px] text-slate-450 pt-2 border-t border-emerald-900/40 space-y-1">
              {selectedTactic.keyStats.map((stat, i) => (
                <div key={i} className="flex items-center gap-1.5">
                  <span className="w-1 h-1 rounded-full bg-emerald-400" />
                  <span>{stat}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Realistic Emerald Soccer Pitch Canvas */}
        <div className="lg:col-span-7 flex flex-col justify-center" id="tactical-visual-pitch">
          <div className="relative aspect-[3/4] md:aspect-[4/3] w-full max-w-[520px] mx-auto bg-emerald-950/80 border-4 border-emerald-900/60 rounded-3xl overflow-hidden shadow-inner p-4 flex flex-col justify-between">
            {/* Styled Grass Striped BG */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#0aa364]/10 via-[#0a8653]/03 to-[#024a2e]/10 pointer-events-none" />
            
            {/* Soccer Pitch Lines overlay (Classic fields) */}
            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 border-t-2 border-emerald-900/30 pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-28 h-28 border-2 border-emerald-900/40 rounded-full pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-emerald-900/45 rounded-full pointer-events-none" />
            
            {/* Penalty Box Areas */}
            <div className="absolute inset-x-1/4 top-0 h-[15%] border-b-2 border-l-2 border-r-2 border-emerald-900/30 rounded-b-xl pointer-events-none" />
            <div className="absolute inset-x-1/4 bottom-0 h-[15%] border-t-2 border-l-2 border-r-2 border-emerald-900/30 rounded-t-xl pointer-events-none" />

            {/* Header overlay marking details */}
            <div className="absolute bottom-4 left-4 z-10 font-mono text-[9px] uppercase tracking-wider text-emerald-500/80 pointer-events-none">
              FIFA Tactical Pitch Board · {selectedTactic.name}
            </div>

            {/* DYNAMIC PLAYER NODES */}
            <div className="relative w-full h-full" id="pitch-sandbox-area">
              <AnimatePresence mode="popLayout">
                {selectedTactic.positions.map((node, index) => (
                  <motion.div
                    key={index}
                    layout // Core magical layout transition matching locations
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.8, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 100, damping: 15 }}
                    style={{
                      left: `${node.x}%`,
                      bottom: `${node.y}%`,
                      transform: 'translate(-50%, 50%)',
                    }}
                    className="absolute z-20 group"
                  >
                    {/* Circle Player Chip styled brilliantly */}
                    <div className="cursor-default relative flex flex-col items-center">
                      <div className="relative w-7 h-7 md:w-8 md:h-8 rounded-full bg-emerald-900 border-2 border-[#D4AF37] text-[#D4AF37] font-mono text-[9px] md:text-[10px] font-black flex items-center justify-center shadow-lg shadow-black/80 hover:bg-[#D4AF37] hover:text-emerald-950 transition-colors duration-200">
                        {node.label.slice(0, 2).toUpperCase()}
                      </div>
                      
                      {/* Floating tooltip label showing precise position definitions */}
                      <span className="mt-1 block px-1.5 py-0.5 whitespace-nowrap font-sans text-[8px] md:text-[9px] bg-slate-900/90 border border-slate-800 text-slate-200 rounded shadow">
                        {node.label}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* MID-PART: TOURNAMENT TEAM TRANSITIONS BAR CHART */}
      <section className="bg-gradient-to-br from-[#051a14] to-[#010e0a] border border-emerald-950 p-6 md:p-8 rounded-2xl space-y-6" id="teams-scaling-section">
        <div className="space-y-1.5">
          <h4 className="font-sans text-[#D4AF37] text-md font-bold tracking-tight">
            참가 규모의 성장 추이와 글로벌 축제 편제화
          </h4>
          <p className="text-xs text-slate-450 font-sans">
            지구촌의 축제가 되기까지 각 년도를 기해 본선행 티켓 확보 경쟁 규모는 다음과 같이 전진 분화되어 왔습니다.
          </p>
        </div>

        <div className="space-y-4 font-sans text-xs">
          {teamScaleData.map((item) => (
            <div key={item.era} className="space-y-1.5">
              <div className="flex justify-between text-[11px] font-mono text-slate-400">
                <span className="font-bold text-slate-100">{item.era} 시대 (본선 진출국)</span>
                <span className="font-extrabold text-[#D4AF37]">{item.teams}개국</span>
              </div>
              <div className="w-full bg-emerald-950 rounded-full h-3 overflow-hidden border border-emerald-900/30 flex">
                <div 
                  className={`h-full rounded-full ${item.color} ${item.width} transition-all duration-1000 ease-out`}
                />
              </div>
              <span className="block text-[10px] text-slate-500 font-sans italic">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* BOTTOM-PART: HISTORY RULE TIMELINE FOOTAGE */}
      <section className="space-y-6" id="rule-evolution-grid">
        <div className="space-y-1">
          <h4 className="font-sans text-emerald-400 text-sm font-bold tracking-wider uppercase border-b border-emerald-950 pb-2">
            규칙 및 판독 기술 인프라의 시대별 탄생
          </h4>
          <p className="text-xs text-slate-400 font-sans">
            경기 중 억울한 파울이나 사각지대를 가리고 선수의 심폐 안전을 위해 도입된 축구사 규정 변천 역사입니다.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ruleEvolution.map((item) => (
            <div 
              key={item.year}
              className="p-5 rounded-2xl bg-gradient-to-b from-emerald-950/20 to-teal-950/10 border border-emerald-950/60 space-y-3"
            >
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-extrabold text-emerald-950 bg-[#D4AF37] px-2 py-0.5 rounded-md">
                  {item.year}
                </span>
                <h5 className="font-sans text-sm font-extrabold text-[#D4AF37]">
                  {item.title}
                </h5>
              </div>
              <p className="font-sans text-xs text-slate-400 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

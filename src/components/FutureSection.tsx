import React from 'react';
import { motion } from 'motion/react';
import { Globe, Cpu, Users, Layers, Shield, Calendar, Sparkles, AlertCircle } from 'lucide-react';

export const FutureSection: React.FC = () => {
  const highlightPoints = [
    {
      icon: Users,
      title: '사상 최초 48개국 본선 참가',
      desc: '기존 32개 팀 체제를 극복하고, 사상 처음으로 48개 나라가 참가하여 예선 통과국 및 대륙별 쿼터가 획기적으로 늘어납니다. 더 많은 지구촌 축구 약소국이 역사의 주인공이 될 기회를 얻습니다.',
      tag: '본선 참가국 50% 확대'
    },
    {
      icon: Globe,
      title: '3국 공동 개최 (캐나다·멕시코·미국)',
      desc: '북미 대륙의 3개 대국이 피치를 공동 점령합니다. 캐나다 온타리오의 동토부터 멕시코의 전설적 아스테카 스타디움, 미국의 동·서부를 잇는 역대급 스케일의 항공 운송 및 시차 공수 작전이 펼쳐집니다.',
      tag: '16개 개최 연고 도시'
    },
    {
      icon: Cpu,
      title: '인비저블 테크놀로지 (AI & Sensors)',
      desc: '공인구 정중앙에 탑재된 초정밀 500Hz IMU 모션 센서와 경기장 천장에 둘러싸인 카메라가 초당 50번 선수들의 관절 위치를 추적합니다. 반자동 오프사이드 시스템이 고도화되어 분쟁 없는 공정 미학이 열립니다.',
      tag: '초당 50회 정밀 조준'
    }
  ];

  const matchStructure = [
    { label: '조별 리그 구성', value: '4개국 12개 조 편성 (총 48개국)' },
    { label: '토너먼트 시작 지점', value: '32강 토너먼트 직행 (기존 16강에서 확대)' },
    { label: '총 경기 수 전개', value: '기존 64경기에서 총 104경기로 대폭 확장' },
    { label: '우승 완주 관문', value: '결승 진출팀은 총 8경기를 성공적으로 치러야 함 (기존 7경기)' }
  ];

  return (
    <div className="space-y-16 animate-fade-in" id="future-section-viewport">
      {/* FUTURE BANNER */}
      <section className="relative overflow-hidden rounded-2xl md:rounded-3xl bg-gradient-to-br from-[#0c2e3a] to-[#041a12] border border-cyan-900/40 p-8 md:p-14 shadow-2xl">
        <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl space-y-6">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-950/70 border border-cyan-800/40 text-cyan-400 font-mono text-[10px] uppercase tracking-wider font-extrabold shadow">
            <Sparkles className="w-3.5 h-3.5" />
            <span>2026 캐나다 · 멕시코 · 미국 월드컵</span>
          </span>

          <h2 className="font-sans text-3xl md:text-5xl font-black text-white tracking-tight leading-tight">
            2026년 :<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400">
              미래의 월드컵과 새로운 서막
            </span>
          </h2>

          <p className="font-sans text-slate-350 text-xs md:text-sm leading-relaxed select-none">
            2026년 북중미 전역을 누빌 차세대 월드컵은 스포츠 이벤트의 개념을 초월합니다. 
            진화된 경기 방식과 사상 최대 거대 스케일, 인공지능 및 우주항공급 판독 기술이 녹아든 
            피치 위를 먼저 확인해 보십시오.
          </p>
        </div>
      </section>

      {/* THREE INNOVATIVE CARDS */}
      <section className="space-y-8" id="future-innovations-grid">
        <div className="space-y-2">
          <h3 className="font-sans text-xl md:text-2xl font-bold text-cyan-400 tracking-tight">
            주요 축구 패러다임의 혁명적 변화
          </h3>
          <p className="text-xs md:text-sm text-slate-400 font-sans">
            기술, 규모, 국경을 넘는 세 가지 대혁신기입니다.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {highlightPoints.map((item) => {
            const IconComponent = item.icon;
            return (
              <div
                key={item.title}
                className="p-6 md:p-8 rounded-2xl bg-gradient-to-br from-[#07242c] to-[#011411] border border-cyan-950 hover:border-cyan-800/40 shadow-xl transition-all duration-300 flex flex-col justify-between space-y-6"
                id={`future-card-${item.title.replace(/\s+/g, '-')}`}
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-cyan-950 text-cyan-400 border border-cyan-900/50 flex items-center justify-center shadow-lg shadow-black/40">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <h4 className="font-sans text-slate-100 text-lg font-bold">
                    {item.title}
                  </h4>
                  <p className="font-sans text-xs md:text-sm text-slate-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
                <span className="inline-block self-start font-mono text-[10px] font-extrabold text-[#D4AF37] tracking-wider uppercase bg-emerald-950/60 px-2.5 py-1 rounded">
                  {item.tag}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* DYNAMIC TOURNAMENT STRUCTURE CHIPS */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8" id="future-tech-details">
        {/* Play structure changes */}
        <div className="p-6 md:p-8 rounded-2xl bg-[#041a15]/50 border border-emerald-900/10 space-y-6">
          <h4 className="font-sans text-emerald-400 text-md font-bold tracking-tight">
            새로운 104경기 매치 로드맵 구성안
          </h4>
          <div className="space-y-3 font-sans text-xs">
            {matchStructure.map((step) => (
              <div key={step.label} className="flex justify-between items-center py-3 border-b border-emerald-950/60 last:border-0">
                <span className="text-slate-400">{step.label}</span>
                <span className="text-slate-200 font-bold font-mono">{step.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Future Tech alert columns */}
        <div className="p-6 md:p-8 rounded-2xl bg-gradient-to-br from-[#051e24] to-[#010e11] border border-cyan-950 text-slate-300 flex flex-col justify-between">
          <div className="space-y-4">
            <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest font-extrabold block">
              ECO & TECH · 탄소 저감 경기장 지향
            </span>
            <h4 className="font-sans text-slate-105 font-bold text-base md:text-lg">
              기후 위기 시대와 지속 가능한 스포츠 페어플레이
            </h4>
            <p className="font-sans text-xs md:text-sm text-slate-400 leading-relaxed">
              사상 규모가 가장 커진 월드컵인 만큼, 경기장 지붕에 대량의 태양광 미니 발전 패널을 설치하고, 
              빗물 저장 필터링 정화 시스템을 완비합니다. 또한, 선수들이 착용하는 유니폼은 전량 해양 미세 플라스틱을 
              회수한 재생 폴리에스터 패브릭으로 제작될 예정입니다.
            </p>
          </div>

          <div className="flex items-start gap-2 text-slate-500 font-sans text-[11px] pt-4 mt-4 border-t border-cyan-950">
            <AlertCircle className="w-4 h-4 text-[#D4AF37] shrink-0" />
            <span>
              FIFA는 이 대회를 통한 탄소 배출량을 전면 상쇄하는 포괄적인 친환경 숲 가꾸기 펀드를 조성하고 있습니다.
            </span>
          </div>
        </div>
      </section>
    </div>
  );
};

import React from 'react';
import { Trophy, ShieldCheck, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#03150F] border-t border-emerald-950 px-6 py-10 text-slate-400 mt-auto">
      <div className="w-full max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3" id="footer-brand-container">
          <div className="w-8 h-8 rounded-full bg-emerald-900/50 flex items-center justify-center border border-emerald-800/30 text-[#D4AF37]">
            <Trophy className="w-4 h-4" />
          </div>
          <div>
            <p className="font-sans font-bold text-slate-200 text-sm tracking-wide">
              FIFA World Cup History Museum
            </p>
            <p className="text-[11px] font-mono tracking-wider text-emerald-500/80">
              For the Game. For the World. Since 1930
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-500" id="footer-credits">
          <span>인도적인 역사 기록물 · 축구를 사랑하는 누구나 감상하기 용이합니다</span>
        </div>

        <div className="text-center md:text-right" id="footer-legal">
          <p className="text-[11px] tracking-wide text-slate-500">
            © {new Date().getFullYear()} FIFA World Cup Museum. All rights reserved.
          </p>
          <p className="text-[10px] text-slate-600 mt-1 max-w-[280px] md:max-w-none">
            이 애플리케이션은 학술 및 역사 교육용 가상의 전시 박물관입니다. 데이터 출처: FIFA 공식 역사 통계 및 기록물
          </p>
        </div>
      </div>
    </footer>
  );
};

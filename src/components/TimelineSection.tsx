import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ERA_DATA_LIST } from '../data/worldCupData';
import { TournamentInfo } from '../types';
import { Trophy, Film, ClipboardList, Flame, Star, Award, Search, Calendar } from 'lucide-react';

interface TimelineSectionProps {}

export const TimelineSection: React.FC<TimelineSectionProps> = () => {
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Extract all tournaments from the eras
  const allTournaments: (TournamentInfo & { eraId: string })[] = ERA_DATA_LIST.flatMap(
    (era) => era.tournaments.map((t) => ({ ...t, eraId: era.id }))
  ).sort((a, b) => b.year - a.year); // Show newest first for high engagement

  // Filter criteria
  const filteredTournaments = allTournaments.filter((t) => {
    const matchesFilter =
      selectedFilter === 'all' ||
      (selectedFilter === '1930-1950' && t.year <= 1950) ||
      (selectedFilter === '1954-1974' && t.year > 1950 && t.year <= 1974) ||
      (selectedFilter === '1978-1998' && t.year > 1974 && t.year <= 1998) ||
      (selectedFilter === '2002-2022' && t.year > 1998);

    const matchesSearch =
      t.host.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.winner.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.year.toString().includes(searchQuery);

    return matchesFilter && matchesSearch;
  });

  // Champions leaderboard dataset
  const championsLeaderboard = [
    { country: '브라질', Titles: 5, years: '1958, 1962, 1970, 1994, 2002', color: 'bg-yellow-500' },
    { country: '이탈리아', Titles: 4, years: '1934, 1938, 1982, 2006', color: 'bg-sky-500' },
    { country: '독일 (서독포함)', Titles: 4, years: '1954, 1974, 1990, 2014', color: 'bg-emerald-200' },
    { country: '아르헨티나', Titles: 3, years: '1978, 1986, 2022', color: 'bg-cyan-400' },
    { country: '프랑스', Titles: 2, years: '1998, 2018', color: 'bg-blue-600' },
    { country: '우루과이', Titles: 2, years: '1930, 1950', color: 'bg-purple-400' },
  ];

  return (
    <div className="space-y-12 animate-fade-in" id="timeline-section-container">
      {/* SECTION HEADER */}
      <div className="space-y-4 text-center md:text-left">
        <span className="text-xs font-mono font-bold tracking-widest text-[#D4AF37] uppercase bg-emerald-950/70 border border-emerald-900/50 px-3 py-1 rounded-full">
          FIFA World Cup Timeline
        </span>
        <h2 className="font-sans text-3xl md:text-4xl font-extrabold text-white tracking-tight">
          역대 월드컵 타임라인 아카이브
        </h2>
        <p className="text-slate-400 text-xs md:text-sm max-w-3xl font-sans">
          1930년의 초창기 대회부터 2022년 카타르 월드컵까지, 역대 개최국과 불후의 우승 기록들을 모아 보았습니다. 
          상단 필터를 사용하여 특정 연대를 손쉽게 가려볼 수 있습니다.
        </p>
      </div>

      {/* QUICK INTERESTING INFO-GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8" id="timeline-info-grids">
        {/* Champions Leaderboard Column */}
        <div className="lg:col-span-1 bg-[#051e15]/80 border border-emerald-950 p-6 rounded-2xl flex flex-col justify-between">
          <div className="space-y-4">
            <h4 className="font-sans text-[#D4AF37] text-md font-bold tracking-tight flex items-center gap-2">
              <Trophy className="w-4.5 h-4.5" />
              <span>역대 최다 우승국 명예의 전당</span>
            </h4>
            <div className="space-y-3">
              {championsLeaderboard.map((item, idx) => (
                <div key={item.country} className="flex items-center justify-between text-xs font-sans pb-1.5 border-b border-emerald-950 last:border-0">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded bg-emerald-900 flex items-center justify-center text-[10px] text-emerald-400 font-mono font-bold">
                      {idx + 1}
                    </span>
                    <span className="text-slate-100 font-medium">{item.country}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-[10px] text-slate-450 text-right select-none pr-1">
                      {item.years}
                    </span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold text-emerald-950 text-center ${item.color}`}>
                      {item.Titles}회 우승
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <p className="text-[10px] text-slate-500 font-sans leading-normal pt-3 italic border-t border-emerald-955 mt-4">
            * 독일은 서독 시절의 우승 3회를 소급 합산한 정식 공식 기재 통계치입니다.
          </p>
        </div>

        {/* Dynamic Timeline Controls & Searches */}
        <div className="lg:col-span-2 bg-[#04281c]/50 border border-emerald-900/20 p-6 rounded-2xl space-y-6">
          <h4 className="font-sans text-emerald-400 text-sm font-bold tracking-wider uppercase border-b border-emerald-950 pb-2">
            박물관 통계 검색 및 연대기 분류
          </h4>

          {/* Search Box */}
          <div className="relative">
            <Search className="absolute left-4.5 top-1/2 transform -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
            <input
              type="text"
              placeholder="개최국, 우승팀 또는 특정 연도로 역사 기록을 검색해 보십시오..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-emerald-950/80 border border-emerald-800/40 text-slate-100 placeholder-slate-450 pl-11 pr-5 py-3.5 rounded-xl font-sans text-xs outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] transition-all"
            />
          </div>

          {/* Filters */}
          <div className="space-y-2.5">
            <span className="text-[11px] font-mono font-bold text-slate-400 uppercase tracking-wider block">
              연대(Era)별 고정 필터
            </span>
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'all', label: '전체 역사 ({n})' },
                { id: '1930-1950', label: '1930년대-50년대' },
                { id: '1954-1974', label: '1950년대-74년' },
                { id: '1978-1998', label: '1970년대-98년' },
                { id: '2002-2022', label: '21세기-2022년' },
              ].map((btn) => {
                const count = allTournaments.filter((t) => {
                  if (btn.id === 'all') return true;
                  if (btn.id === '1930-1950') return t.year <= 1950;
                  if (btn.id === '1954-1974') return t.year > 1950 && t.year <= 1974;
                  if (btn.id === '1978-1998') return t.year > 1974 && t.year <= 1998;
                  if (btn.id === '2002-2022') return t.year > 1998;
                  return false;
                }).length;

                return (
                  <button
                    key={btn.id}
                    onClick={() => setSelectedFilter(btn.id)}
                    className={`px-3.5 py-1.5 rounded-full font-sans text-xs font-semibold select-none transition-all duration-300 ${
                      selectedFilter === btn.id
                        ? 'bg-[#D4AF37] text-emerald-950 font-bold scale-[1.03] shadow shadow-[#D4AF37]/35'
                        : 'bg-emerald-950/80 text-white/70 border border-emerald-900/60 hover:bg-emerald-900/40 hover:text-white'
                    }`}
                  >
                    {btn.label.replace('{n}', count.toString())}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* DYNAMIC TIMELINE VERTICAL SCROLL */}
      <div className="relative border-l-2 border-emerald-800/40 pl-6 md:pl-10 ml-3 md:ml-6 space-y-12 py-4" id="timeline-scroll-axis">
        {filteredTournaments.length === 0 ? (
          <div className="text-center py-12 bg-emerald-950/10 border border-dashed border-emerald-900/30 rounded-2xl">
            <ClipboardList className="w-12 h-12 text-slate-500 mx-auto opacity-70 mb-3" />
            <p className="text-slate-400 font-sans text-sm">입력 조건을 충족하는 월드컵 역사 자료가 보존되어 있지 않습니다.</p>
            <button 
              onClick={() => { setSelectedFilter('all'); setSearchQuery(''); }}
              className="mt-3 text-xs text-[#D4AF37] underline block mx-auto font-sans font-bold"
            >
              필터 설정 초기화하기
            </button>
          </div>
        ) : (
          filteredTournaments.map((tournament) => (
            <div
              key={tournament.year}
              className="relative group space-y-3"
              id={`timeline-node-${tournament.year}`}
            >
              {/* Floating timeline dot */}
              <div className="absolute -left-[31px] md:-left-[47px] top-1 w-4 h-4 rounded-full bg-slate-900 border-2 border-[#D4AF37] group-hover:scale-125 transition-transform duration-300 flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
              </div>

              {/* Tournament detail card */}
              <div className="p-5 md:p-6 rounded-2xl bg-gradient-to-br from-[#051e15] to-[#01110c] border border-emerald-900/30 hover:border-emerald-700/60 shadow-xl transition-all duration-300">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-emerald-950 pb-3 mb-4">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xl md:text-2xl font-black text-[#D4AF37]">
                      {tournament.year}
                    </span>
                    <span className="font-sans font-extrabold text-sm md:text-base text-slate-100">
                      {tournament.host} 월드컵 대회
                    </span>
                  </div>

                  <span className="inline-flex self-start md:self-auto items-center gap-1 px-3 py-1 bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/35 text-[11px] font-sans font-extrabold rounded-full">
                    <Star className="w-3.5 h-3.5" />
                    <span>최종 우승: {tournament.winner}</span>
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Miniature Data Cards */}
                  <div className="space-y-2 md:col-span-1">
                    <div className="bg-emerald-950/30 p-2.5 rounded-lg border border-emerald-900/20 flex flex-col justify-center">
                      <span className="text-[10px] font-sans text-slate-550 block">준우승국</span>
                      <span className="text-xs font-semibold text-slate-200">{tournament.runnerUp}</span>
                    </div>

                    <div className="bg-emerald-950/30 p-2.5 rounded-lg border border-emerald-900/20 flex flex-col justify-center">
                      <span className="text-[10px] font-sans text-slate-550 block">골든부트 (득점왕)</span>
                      <span className="text-xs font-semibold text-[#D4AF37]">{tournament.topScorer}</span>
                    </div>

                    <div className="bg-emerald-[#D4AF37]/5 p-2.5 rounded-lg border border-emerald-900/10 flex justify-between items-center text-xs text-slate-350">
                      <span>총 {tournament.matches}경기</span>
                      <span className="font-mono">{tournament.goals}골 수록</span>
                    </div>
                  </div>

                  {/* Deep Narrative Essay */}
                  <div className="md:col-span-2 space-y-2 flex flex-col justify-between">
                    <div className="space-y-1">
                      <span className="text-[10px] font-sans font-bold text-emerald-400/90 uppercase tracking-widest block">
                        대회 주요 기록 & 에피소드
                      </span>
                      <p className="font-sans text-xs md:text-sm text-slate-300 leading-relaxed">
                        {tournament.notableStory}
                      </p>
                    </div>

                    <p className="text-[10px] text-slate-500 font-mono pt-2 border-t border-emerald-950">
                      공식 합산 관중수: {tournament.attendance || '확인 진행중'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

import React from 'react';
import { LeaderboardEntry } from '../types';
import { Trophy, Award, Sparkles } from 'lucide-react';

interface PodiumProps {
  topThree: LeaderboardEntry[];
  onPlayerClick?: (player: LeaderboardEntry, rank: number) => void;
}

export default function Podium(props: PodiumProps) {
  const { topThree, onPlayerClick } = props;

  // Ensure we have exactly 3 objects (padding with empty ones if needed)
  const first = topThree[0] || null;
  const second = topThree[1] || null;
  const third = topThree[2] || null;

  // Helper to extract initials for a sleek circular avatar
  const getInitials = (fullName: string) => {
    if (!fullName) return '?';
    const parts = fullName.trim().split(/\s+/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return fullName.substring(0, 2).toUpperCase();
  };

  return (
    <div className="w-full relative z-10 my-6">
      {/* Visual Podium Title & Sparkles */}
      <div className="flex items-center justify-center gap-2 mb-8">
        <Sparkles className="w-5 h-5 text-neon-gold animate-pulse" />
        <h3 className="font-display font-bold text-center text-xl tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-neon-gold via-white to-neon-purple uppercase">
          Month's Brain Trust Pioneers
        </h3>
        <Sparkles className="w-5 h-5 text-neon-purple animate-pulse" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end max-w-4xl mx-auto px-4">
        
        {/* SECOND PLACE (Silver) - Positioned first in grid on desktop, but styled for Silver */}
        <div 
          onClick={() => second && onPlayerClick?.(second, 2)}
          className={`flex flex-col items-center justify-end order-2 md:order-1 transition-all duration-300 hover:translate-y-[-5px] ${second ? 'cursor-pointer' : 'opacity-40'}`}
        >
          {second ? (
            <>
              {/* Badge */}
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-slate-800 border-2 border-slate-300 text-slate-300 shadow-[0_0_15px_rgba(200,200,200,0.3)] mb-3 relative">
                <span className="text-sm font-bold font-mono">2</span>
              </div>
              
              {/* Profile Bubble */}
              <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-slate-700 to-slate-900 border-[3px] border-slate-300 flex items-center justify-center font-display text-xl font-bold text-slate-100 shadow-[0_0_20px_rgba(255,255,255,0.08)] mb-4">
                {getInitials(second.name)}
              </div>

              {/* Pedestal Info Card */}
              <div className="w-full text-center p-5 rounded-2xl bg-gradient-to-b from-[#1b1c2b]/80 to-[#121320]/90 border border-slate-400/20 shadow-lg min-h-[140px] flex flex-col justify-between">
                <div>
                  <h4 className="font-display font-semibold text-white text-md truncate max-w-[180px] mx-auto">
                    {second.name}
                  </h4>
                  <p className="text-gray-400 text-xs font-mono mt-1">
                    {second.msCode}
                  </p>
                </div>
                <div>
                  <span className="text-2xl font-bold font-mono text-slate-300 block">
                    {second.totalScore}
                  </span>
                  <span className="text-[10px] uppercase tracking-wider text-slate-400 block mt-0.5">
                    Silver Medal
                  </span>
                </div>
              </div>
            </>
          ) : (
            <div className="w-full h-[180px] bg-slate-950/20 border border-slate-900/40 rounded-2xl flex items-center justify-center text-gray-700 text-xs font-mono">
              Vacant
            </div>
          )}
        </div>

        {/* FIRST PLACE (Gold) - Scaled larger and centered */}
        <div 
          onClick={() => first && onPlayerClick?.(first, 1)}
          className={`flex flex-col items-center justify-end order-1 md:order-2 transition-all duration-300 hover:translate-y-[-5px] ${first ? 'cursor-pointer' : 'opacity-40'} -mt-4 md:-mt-8`}
        >
          {first ? (
            <>
              {/* Glowing Crown Icon */}
              <div className="relative mb-2">
                <Trophy className="w-10 h-10 text-neon-gold drop-shadow-[0_0_10px_rgba(255,183,3,0.8)] animate-bounce" style={{ animationDuration: '4s' }} />
                <span className="absolute -top-3 -right-3 block bg-red-500 text-[10px] text-white px-1.5 py-0.5 rounded-full font-bold font-mono animate-pulse">
                  TOP
                </span>
              </div>

              {/* Badge */}
              <div className="flex items-center justify-center w-11 h-11 rounded-full bg-yellow-950 border-2 border-neon-gold text-neon-gold shadow-[0_0_20px_rgba(255,183,3,0.4)] mb-3">
                <span className="text-md font-bold font-mono">1</span>
              </div>
              
              {/* Profile Bubble */}
              <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-yellow-700 via-[#1a130a] to-[#2e1d05] border-[3px] border-neon-gold flex items-center justify-center font-display text-2xl font-bold text-neon-gold shadow-[0_0_25px_rgba(255,183,3,0.25)] mb-4 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent -translate-x-full animate-shimmer" style={{ animationDuration: '3s' }} />
                {getInitials(first.name)}
              </div>

              {/* Pedestal Info Card */}
              <div className="w-full text-center p-6 rounded-2xl glass-panel-gold shadow-2xl min-h-[170px] flex flex-col justify-between">
                <div>
                  <h4 className="font-display font-bold text-white text-lg truncate max-w-[200px] mx-auto tracking-tight">
                    {first.name}
                  </h4>
                  <p className="text-neon-gold/80 text-xs font-mono font-semibold mt-1">
                    {first.msCode}
                  </p>
                </div>
                <div>
                  <span className="text-3xl font-bold font-mono text-neon-gold block tracking-tighter">
                    {first.totalScore}
                  </span>
                  <span className="text-[10px] uppercase font-semibold tracking-wider text-neon-gold block mt-1">
                    🧠 Grand Master Award
                  </span>
                </div>
              </div>
            </>
          ) : (
            <div className="w-full h-[220px] bg-slate-950/20 border border-slate-900/40 rounded-2xl flex items-center justify-center text-gray-700 text-xs font-mono">
              Vacant
            </div>
          )}
        </div>

        {/* THIRD PLACE (Bronze) */}
        <div 
          onClick={() => third && onPlayerClick?.(third, 3)}
          className={`flex flex-col items-center justify-end order-3 transition-all duration-300 hover:translate-y-[-5px] ${third ? 'cursor-pointer' : 'opacity-40'}`}
        >
          {third ? (
            <>
              {/* Badge */}
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-amber-950 border-2 border-amber-600 text-amber-500 shadow-[0_0_15px_rgba(217,119,6,0.3)] mb-3">
                <span className="text-sm font-bold font-mono">3</span>
              </div>
              
              {/* Profile Bubble */}
              <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-amber-800 to-slate-950 border-[3px] border-amber-600 flex items-center justify-center font-display text-xl font-bold text-amber-500 shadow-[0_0_20px_rgba(217,119,6,0.08)] mb-4">
                {getInitials(third.name)}
              </div>

              {/* Pedestal Info Card */}
              <div className="w-full text-center p-5 rounded-2xl bg-gradient-to-b from-[#1c1410]/80 to-[#100a06]/90 border border-amber-800/20 shadow-lg min-h-[140px] flex flex-col justify-between">
                <div>
                  <h4 className="font-display font-semibold text-white text-md truncate max-w-[180px] mx-auto">
                    {third.name}
                  </h4>
                  <p className="text-gray-400 text-xs font-mono mt-1">
                    {third.msCode}
                  </p>
                </div>
                <div>
                  <span className="text-2xl font-bold font-mono text-amber-500 block">
                    {third.totalScore}
                  </span>
                  <span className="text-[10px] uppercase tracking-wider text-amber-500/80 block mt-0.5">
                    Bronze Medal
                  </span>
                </div>
              </div>
            </>
          ) : (
            <div className="w-full h-[180px] bg-slate-950/20 border border-slate-900/40 rounded-2xl flex items-center justify-center text-gray-700 text-xs font-mono">
              Vacant
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

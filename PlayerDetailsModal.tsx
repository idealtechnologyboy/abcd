import React from 'react';
import { LeaderboardEntry } from '../types';
import { X, Award, Target, Brain, Shield, Percent, TrendingUp } from 'lucide-react';

interface PlayerDetailsModalProps {
  player: LeaderboardEntry | null;
  rank: number;
  totalPlayers: number;
  highestScore: number;
  onClose: () => void;
}

export default function PlayerDetailsModal(props: PlayerDetailsModalProps) {
  const { player, rank, totalPlayers, highestScore, onClose } = props;

  if (!player) return null;

  // Calculate comparative parameters
  const percentile = Math.max(0, Math.min(100, Math.round(((totalPlayers - rank + 1) / totalPlayers) * 100)));
  const percentageOfMax = Math.round((player.totalScore / (highestScore || 100)) * 100);
  
  // Custom Psychology category assignment
  let achievementTitle = "Cognitive Explorer";
  let achievementDesc = "Actively mapping psychological frameworks and participating in standard testing protocols.";
  let badgeColor = "border-neon-purple/30 text-neon-purple bg-neon-purple/5";
  let accentBar = "bg-neon-purple";

  if (rank === 1) {
    achievementTitle = "Grand Master Architect";
    achievementDesc = "The ultimate mental authority this month. Absolute clarity, deep insight, and impeccable focus.";
    badgeColor = "border-neon-gold text-neon-gold bg-neon-gold/5";
    accentBar = "bg-neon-gold";
  } else if (rank <= 3) {
    achievementTitle = "Subconscious Catalyst";
    achievementDesc = "Possesses incredible cognitive synthesis and intuition, influencing teammates and solving complex problems.";
    badgeColor = "border-amber-500 text-amber-500 bg-amber-500/5";
    accentBar = "bg-amber-500";
  } else if (player.totalScore >= 90) {
    achievementTitle = "Synaptic Pioneer";
    achievementDesc = "Exceptional analytical capacities and superior understanding of mental processes.";
    badgeColor = "border-cyan-400 text-cyan-400 bg-cyan-400/5";
    accentBar = "bg-cyan-400";
  } else if (player.totalScore >= 80) {
    achievementTitle = "Behavioral Oracle";
    achievementDesc = "Highly adept at interpreting human actions and formulating structural system models.";
    badgeColor = "border-pink-500 text-pink-500 bg-pink-500/5";
    accentBar = "bg-pink-500";
  }

  // Encouraging psych phrase
  const getMotivationalQuoteByScore = (score: number) => {
    if (score >= 95) {
      return "Your cognitive resilience and focus are working at absolute peak efficiency. A true beacon of behavioral science.";
    }
    if (score >= 85) {
      return "Refinement of cognitive biases and emotional intelligence has propelled you into the elite top tier of the society.";
    }
    return "Every spark of awareness contributes to the overall neuron network. Consistent effort fuels neuroplasticity and growth.";
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Dark overlay backdrop */}
      <div 
        className="absolute inset-0 bg-[#060913]/90 backdrop-blur-md transition-opacity duration-300"
        onClick={onClose}
      />
      
      {/* Modal Card content wrapper */}
      <div className="w-full max-w-lg glass-panel rounded-3xl relative z-10 overflow-hidden border border-white/10 shadow-2xl animate-float" style={{ animationDuration: '6s' }}>
        
        {/* Glow Bar */}
        <div className={`h-1.5 w-full ${accentBar}`} />
        
        {/* Top bar */}
        <div className="p-6 pb-0 flex justify-between items-start">
          <div>
            <span className="text-[10px] uppercase font-mono tracking-wider px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-gray-400">
              Societal Dossier • #{player.msCode}
            </span>
          </div>
          <button 
            type="button"
            id="close-modal-btn"
            onClick={onClose}
            className="p-1 px-2 rounded-lg bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Dossier Body */}
        <div className="p-6 md:p-8">
          <div className="flex items-center gap-4 mb-6">
            <div className={`w-16 h-16 rounded-2xl border flex items-center justify-center font-display text-2xl font-bold ${rank <= 3 ? 'text-neon-gold bg-yellow-950/10' : 'text-white'}`}>
              Rank {rank}
            </div>
            <div>
              <h2 className="text-2xl font-display font-bold text-white tracking-tight">
                {player.name}
              </h2>
              <p className="text-gray-400 font-mono text-sm">
                MS Code Identification: <span className="text-neon-purple font-bold">{player.msCode}</span>
              </p>
            </div>
          </div>

          {/* Achievement Tag */}
          <div className={`border p-4 rounded-2xl mb-6 flex gap-3 ${badgeColor}`}>
            <Award className="w-6 h-6 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-display font-bold text-sm tracking-wide uppercase">
                {achievementTitle}
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed mt-1">
                {achievementDesc}
              </p>
            </div>
          </div>

          {/* Performance stats progress list */}
          <div className="space-y-4 mb-6">
            <h4 className="font-display font-semibold text-xs tracking-wider uppercase text-gray-400">
              Cognitive Profile Overview
            </h4>

            {/* Score */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-xs font-mono text-gray-400">
                <span className="flex items-center gap-1"><Brain className="w-3.5 h-3.5" /> Total Score</span>
                <span className="font-semibold text-white">{player.totalScore} Points</span>
              </div>
              <div className="w-full bg-slate-900 rounded-full h-2 overflow-hidden border border-white/5">
                <div 
                  className={`h-full rounded-full ${accentBar}`}
                  style={{ width: `${percentageOfMax}%` }}
                />
              </div>
            </div>

            {/* Percentile Rank */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-xs font-mono text-gray-400">
                <span className="flex items-center gap-1"><Percent className="w-3.5 h-3.5" /> Percentile Standing</span>
                <span className="font-semibold text-white">Top {100 - percentile}%</span>
              </div>
              <div className="w-full bg-slate-900 rounded-full h-2 overflow-hidden border border-white/5">
                <div 
                  className="h-full rounded-full bg-gradient-to-r from-neon-purple to-neon-pink"
                  style={{ width: `${percentile}%` }}
                />
              </div>
            </div>

            {/* Benchmarks metrics */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="bg-white/5 border border-white/5 p-3 rounded-xl">
                <span className="text-[10px] text-gray-400 font-mono block">GAP TO TOP RANK</span>
                <span className="text-lg font-bold text-white font-mono block">
                  {highestScore - player.totalScore} pts
                </span>
              </div>
              <div className="bg-white/5 border border-white/5 p-3 rounded-xl">
                <span className="text-[10px] text-gray-400 font-mono block">STANDING RATENT</span>
                <span className="text-lg font-bold text-white font-mono block">
                  {rank} of {totalPlayers}
                </span>
              </div>
            </div>
          </div>

          {/* Psychological Insights Quote box */}
          <div className="bg-slate-950/60 border border-slate-900/60 p-4 rounded-xl flex gap-3">
            <TrendingUp className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <span className="text-[10px] font-mono tracking-widest uppercase text-emerald-400 font-bold block">
                Neurological Feedback
              </span>
              <p className="text-xs text-gray-400 italic leading-relaxed">
                "{getMotivationalQuoteByScore(player.totalScore)}"
              </p>
            </div>
          </div>

        </div>

        {/* Modal Footer actions */}
        <div className="px-6 py-4 bg-white/5 border-t border-white/5 flex justify-end gap-2">
          <button
            type="button"
            id="close-modal-bottom-btn"
            onClick={onClose}
            className="w-full py-2.5 rounded-xl bg-neon-purple hover:bg-neon-purple/80 text-white font-semibold font-display text-sm tracking-wide transition-all shadow-[0_0_15px_rgba(157,78,221,0.3)] hover:shadow-[0_0_20px_rgba(157,78,221,0.5)]"
          >
            Acknowledge Profile
          </button>
        </div>

      </div>
    </div>
  );
}

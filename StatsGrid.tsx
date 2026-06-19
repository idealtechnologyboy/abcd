import React from 'react';
import { Stats } from '../types';
import { Brain, Users, Trophy, Award } from 'lucide-react';

interface StatsGridProps {
  stats: Stats;
}

export default function StatsGrid(props: StatsGridProps) {
  const { stats } = props;

  const statItems = [
    {
      id: "stat-participants",
      label: "Active Mind Sparks",
      value: stats.totalParticipants,
      desc: "Submitting members this month",
      icon: Users,
      color: "text-neon-purple border-neon-purple/20",
      glow: "shadow-[0_0_15px_rgba(157,78,221,0.1)]"
    },
    {
      id: "stat-avg",
      label: "Average Score",
      value: `${stats.averageScore} pts`,
      desc: "Standard cognitive baseline",
      icon: Brain,
      color: "text-neon-pink border-neon-pink/20",
      glow: "shadow-[0_0_15px_rgba(255,0,127,0.15)]"
    },
    {
      id: "stat-highest",
      label: "Top Spark Peak",
      value: `${stats.highestScore} pts`,
      desc: "Current leading record",
      icon: Trophy,
      color: "text-neon-gold border-neon-gold/20",
      glow: "shadow-[0_0_15px_rgba(255,183,3,0.15)]"
    },
    {
      id: "stat-cumulative",
      label: "Total Brain Power",
      value: stats.totalPointsDist.toLocaleString(),
      desc: "Cumulative points accrued",
      icon: Award,
      color: "text-cyan-400 border-cyan-400/20",
      glow: "shadow-[0_0_15px_rgba(34,211,238,0.15)]"
    }
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 w-full z-10 relative">
      {statItems.map((item) => {
        const IconComponent = item.icon;
        return (
          <div
            key={item.id}
            id={item.id}
            className={`glass-panel p-4 rounded-2xl flex flex-col justify-between transition-all duration-300 hover:scale-[1.02] hover:border-white/20 hover:bg-white/5 ${item.glow}`}
          >
            <div className="flex justify-between items-start mb-2">
              <span className="text-gray-400 text-xs md:text-sm font-medium tracking-tight">
                {item.label}
              </span>
              <div className={`p-2 rounded-xl bg-white/5 border border-white/5 ${item.color}`}>
                <IconComponent className="w-5 h-5" />
              </div>
            </div>
            
            <div className="mt-2">
              <div className="text-2xl md:text-3xl font-display font-bold text-white tracking-tight">
                {item.value}
              </div>
              <p className="text-gray-500 text-[10px] md:text-xs mt-1 font-mono">
                {item.desc}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

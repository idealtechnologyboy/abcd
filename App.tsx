import React, { useState, useEffect, useMemo } from 'react';
import { 
  fetchLeaderboardFromSheet, 
  calculateStats, 
  BACKUP_LEADERBOARD_DATA,
  SHEET_CSV_URL
} from './utils';
import { LeaderboardEntry } from './types';
import BackgroundSparks from './components/BackgroundSparks';
import StatsGrid from './components/StatsGrid';
import Podium from './components/Podium';
import PlayerDetailsModal from './components/PlayerDetailsModal';
import { 
  Search, 
  RefreshCw, 
  Trophy, 
  Brain, 
  Info, 
  AlertCircle,
  TrendingUp, 
  Sparkles, 
  CheckCircle, 
  Eye, 
  Filter,
  Layers,
  Heart,
  ExternalLink
} from 'lucide-react';

export default function App() {
  // Application states
  const [entries, setEntries] = useState<LeaderboardEntry[]>(() => {
    // Start sorted with backup data immediately so UI is loaded with clean elements
    return [...BACKUP_LEADERBOARD_DATA].sort((a, b) => b.totalScore - a.totalScore);
  });
  
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorString, setErrorString] = useState<string | null>(null);
  const [lastSynced, setLastSynced] = useState<Date | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [minScoreFilter, setMinScoreFilter] = useState<number>(0);
  
  // Detail Modal States
  const [selectedPlayer, setSelectedPlayer] = useState<LeaderboardEntry | null>(null);
  const [selectedPlayerRank, setSelectedPlayerRank] = useState<number>(1);

  // Load live data automatically on component mount
  const loadLiveData = async () => {
    setIsLoading(true);
    setErrorString(null);
    try {
      const liveData = await fetchLeaderboardFromSheet();
      setEntries(liveData);
      setLastSynced(new Date());
    } catch (err: any) {
      console.error("Live Sheet Connection Error: ", err);
      setErrorString(
        err.message || 
        "Network connection interrupted. Server restricted direct spreadsheet extraction."
      );
      // Keep existing data (starts with backup) so client remains operational
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadLiveData();
  }, []);

  // Compute stats on current loaded rows (even standard/fallback rows)
  const stats = useMemo(() => {
    return calculateStats(entries);
  }, [entries]);

  // Handle row filtering
  const filteredEntries = useMemo(() => {
    return entries.filter(item => {
      const matchSearch = 
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
        item.msCode.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchMinScore = item.totalScore >= minScoreFilter;

      return matchSearch && matchMinScore;
    });
  }, [entries, searchTerm, minScoreFilter]);

  // Top 3 Pioneers (from current list) for podium representation
  const topThree = useMemo(() => {
    // Always fetch top 3 relative to the general unfiltered state to show actual champions
    return entries.slice(0, 3);
  }, [entries]);

  const handleOpenDetails = (player: LeaderboardEntry) => {
    // Find absolute rank of this player in current full dataset
    const absoluteRank = entries.findIndex(e => e.msCode === player.msCode) + 1;
    setSelectedPlayer(player);
    setSelectedPlayerRank(absoluteRank > 0 ? absoluteRank : 1);
  };

  const getRankBadgeAndStyle = (rank: number) => {
    switch (rank) {
      case 1:
        return {
          bg: "bg-gradient-to-r from-yellow-500/15 via-transparent to-transparent border-l-[4px] border-l-neon-gold border-y-white/5 border-r-white/5",
          badge: "bg-yellow-950/40 text-neon-gold border border-neon-gold/50",
          number: "text-neon-gold text-lg md:text-xl font-bold",
          symbol: "🏆 1st"
        };
      case 2:
        return {
          bg: "bg-gradient-to-r from-slate-400/10 via-transparent to-transparent border-l-[4px] border-l-slate-300 border-y-white/5 border-r-white/5",
          badge: "bg-slate-900 text-slate-300 border border-slate-400/40",
          number: "text-slate-200 text-md md:text-lg font-bold",
          symbol: "🥈 2nd"
        };
      case 3:
        return {
          bg: "bg-gradient-to-r from-amber-600/10 via-transparent to-transparent border-l-[4px] border-l-amber-600 border-y-white/5 border-r-white/5",
          badge: "bg-amber-950/40 text-amber-500 border border-amber-600/40",
          number: "text-amber-500 text-md md:text-lg font-bold",
          symbol: "🥉 3rd"
        };
      default:
        return {
          bg: "hover:bg-white/[0.02] border border-white/5",
          badge: "bg-white/5 text-gray-400 border border-white/10",
          number: "text-gray-400 font-mono text-sm",
          symbol: `#${rank}`
        };
    }
  };

  return (
    <div className="min-h-screen text-slate-100 font-sans relative pb-20 overflow-x-hidden selection:bg-neon-purple/30 selection:text-white">
      {/* Dynamic Animated Space Background Overlay */}
      <BackgroundSparks />

      {/* Main Core View Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-8 md:pt-12">
        
        {/* Dynamic header and connection notifier */}
        <header className="mb-10 text-center relative z-10 space-y-3">
          {/* Pulsing Status Light */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
            <span className={`w-2.5 h-2.5 rounded-full ${isLoading ? 'bg-amber-400 animate-spin border-t-transparent' : errorString ? 'bg-red-400 animate-pulse' : 'bg-emerald-400 animate-pulse'}`} />
            <span className="text-[10px] md:text-xs font-mono font-medium text-slate-300">
              {isLoading 
                ? 'Connecting to Google Sheets...' 
                : errorString 
                ? 'Society Database (Cached Fallback)' 
                : 'Live Synchronized Feed'}
            </span>
            {lastSynced && !isLoading && !errorString && (
              <span className="text-[9px] text-gray-400 border-l border-white/10 pl-2 font-mono">
                {lastSynced.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
              </span>
            )}
          </div>

          {/* Glowing Animated Hero Badge */}
          <div className="relative inline-block mt-4">
            <h1 className="text-4xl md:text-6xl font-display font-black tracking-tight text-white flex items-center justify-center gap-3">
              <span className="inline-block hover:rotate-12 transition-transform duration-300">🧠</span> Mind Spark
            </h1>
            <div className="absolute -top-1 -right-3 block select-none bg-gradient-to-r from-neon-purple to-neon-pink text-[9px] font-bold text-white uppercase px-2 py-0.5 rounded-full shadow-[0_0_10px_rgba(157,78,221,0.5)]">
              Live
            </div>
          </div>

          <p className="text-gray-400 text-sm md:text-lg max-w-xl mx-auto font-display font-medium tracking-wide">
            Check your monthly rankings here. Dedicated neurological scoreboards for the Mind Spark Psychology Society.
          </p>
        </header>

        {/* Sync Warn Overlay Strip (Displays cleanly if fetching triggers CORS/No Internet) */}
        {errorString && (
          <div className="max-w-4xl mx-auto mb-8 p-4 rounded-2xl bg-amber-950/15 border border-amber-500/20 shadow-lg backdrop-blur-md flex items-start gap-3.5 animate-pulse" style={{ animationDuration: '6s' }}>
            <AlertCircle className="w-5.5 h-5.5 text-amber-500 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h4 className="text-sm font-semibold text-white">Temporary Google Sheets Gateway Alert</h4>
              <p className="text-xs text-slate-300 leading-relaxed font-mono">
                Reason: {errorString}. However, do not fret! We've automatically loaded computed Mind Spark offline archives so you can explore the dashboard and utilize all filters.
              </p>
              <div className="flex gap-4 items-center pt-2">
                <button
                  type="button"
                  id="retry-connection-btn"
                  onClick={loadLiveData}
                  className="px-3 py-1 rounded-lg text-[11px] font-mono bg-amber-500/10 text-amber-400 hover:bg-amber-500/25 border border-amber-500/30 transition-colors"
                >
                  Click to Force Reconnect
                </button>
                <a
                  href={SHEET_CSV_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[11px] font-mono text-gray-500 hover:text-white flex items-center gap-1 transition-colors"
                >
                  Inspect CSV File directly <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        )}

        {/* Live Metrics Grid */}
        <div className="mb-10">
          <StatsGrid stats={stats} />
        </div>

        {/* Absolute Champions Podium Displays */}
        <div className="mb-14">
          <Podium topThree={topThree} onPlayerClick={handleOpenDetails} />
        </div>

        {/* Controls, Filters & Search bar section */}
        <div className="max-w-4xl mx-auto mb-8 flex flex-col md:flex-row gap-4 justify-between items-center z-10 relative">
          
          {/* Custom Group Action Bar */}
          <div className="w-full md:w-auto flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
            
            {/* Search Input Box */}
            <div className="relative min-w-[280px]">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
              <input
                type="text"
                id="search-input"
                placeholder="Search by name or MS Code..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-slate-900/60 p-3 pl-11 rounded-xl border border-white/5 focus:outline-none focus:border-neon-purple/60 focus:bg-slate-950 text-white font-medium text-sm transition-all shadow-[0_4px_15px_rgba(0,0,0,0.15)] placeholder-slate-500"
              />
              {searchTerm && (
                <button 
                  type="button"
                  onClick={() => setSearchTerm('')} 
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-mono text-slate-400 hover:text-white"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Minimum cognitive score selection filter */}
            <div className="relative">
              <select
                id="score-filter-select"
                value={minScoreFilter}
                onChange={(e) => setMinScoreFilter(Number(e.target.value))}
                className="w-full sm:w-auto appearance-none bg-slate-900/60 p-3 px-4 pr-10 rounded-xl border border-white/5 focus:outline-none focus:border-neon-purple/60 text-slate-300 font-medium text-sm transition-all shadow-[0_4px_15px_rgba(0,0,0,0.15)] focus:text-white"
              >
                <option value={0}>Classification: All Scores</option>
                <option value={90}>Tier I: Elite Thinkers (90+)</option>
                <option value={80}>Tier II: Highly Proficient (80+)</option>
                <option value={70}>Tier III: Core Achievers (70+)</option>
              </select>
              <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500 text-xs">
                <Filter className="w-4 h-4 text-slate-400" />
              </div>
            </div>

          </div>

          {/* Sync Refresh and data-source buttons */}
          <div className="flex gap-2 w-full md:w-auto">
            {/* Sync Refresh */}
            <button
              type="button"
              id="sync-dataset-btn"
              disabled={isLoading}
              onClick={loadLiveData}
              className={`flex-1 md:flex-initial flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-display font-semibold text-xs tracking-wider uppercase border border-neon-purple ${isLoading ? 'bg-neon-purple/10 text-neon-purple border-neon-purple/30 cursor-not-allowed' : 'bg-neon-purple/10 text-white hover:bg-neon-purple/35 transition-all shadow-[0_0_15px_rgba(157,78,221,0.2)] hover:shadow-[0_0_20px_rgba(157,78,221,0.3)] cursor-pointer'}`}
            >
              <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
              {isLoading ? 'Fetching Updates' : 'Sync Feed'}
            </button>
          </div>
        </div>

        {/* Main List Table Display */}
        <div className="max-w-4xl mx-auto relative z-10">
          
          <div className="glass-panel rounded-3xl overflow-hidden border border-white/10 shadow-[0_0_40px_rgba(0,0,0,0.5)]">
            
            {/* Table Header Row (Hidden on mobile for sleekness, we use custom cards on mobile screen layouts) */}
            <div className="hidden md:grid grid-cols-12 gap-4 p-5 text-xs font-mono font-bold tracking-widest uppercase text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-slate-400 border-b border-white/5 bg-slate-950/40">
              <div className="col-span-2 text-center">Rank</div>
              <div className="col-span-2">MS Code</div>
              <div className="col-span-4">Practitioner Candidate</div>
              <div className="col-span-2 text-right">Total Score</div>
              <div className="col-span-2 text-center">Identity Badge</div>
            </div>

            {/* List entries */}
            {filteredEntries.length > 0 ? (
              <div className="divide-y divide-white/[0.04]">
                {filteredEntries.map((player, index) => {
                  // Rank is computed dynamically based on their position in the fully sorted records list.
                  // We find this row's position in the COMPLETE entries block so rank is preserved even during searches!
                  const absoluteRank = entries.findIndex(e => e.msCode === player.msCode) + 1;
                  const rankConfig = getRankBadgeAndStyle(absoluteRank);
                  
                  return (
                    <div 
                      key={player.msCode}
                      id={`row-${player.msCode}`} 
                      onClick={() => handleOpenDetails(player)}
                      className={`grid grid-cols-1 md:grid-cols-12 gap-4 p-5 items-center transition-all duration-200 cursor-pointer ${rankConfig.bg}`}
                    >
                      {/* Mobile Rank Box */}
                      <div className="col-span-2 flex justify-between items-center md:justify-center">
                        <span className="text-gray-500 font-mono text-xs md:hidden uppercase font-bold tracking-wider">
                          Rank Assessment
                        </span>
                        <div className={`px-3 py-1 rounded-xl text-center min-w-[70px] ${rankConfig.badge}`}>
                          <span className={rankConfig.number}>
                            {rankConfig.symbol}
                          </span>
                        </div>
                      </div>

                      {/* Code identifier */}
                      <div className="col-span-2 flex justify-between items-center md:block">
                        <span className="text-gray-500 font-mono text-xs md:hidden uppercase font-bold tracking-wider">
                          MS Identifier
                        </span>
                        <span className="font-mono text-sm font-semibold text-neon-purple tracking-tight">
                          #{player.msCode}
                        </span>
                      </div>

                      {/* Student Name */}
                      <div className="col-span-4 flex justify-between items-center md:block">
                        <span className="text-gray-500 font-mono text-xs md:hidden uppercase font-bold tracking-wider">
                          Candidate
                        </span>
                        <div className="text-sm font-semibold text-white tracking-wide truncate max-w-[240px] font-display">
                          {player.name}
                        </div>
                      </div>

                      {/* Cumulative Score */}
                      <div className="col-span-2 flex justify-between items-center md:text-right">
                        <span className="text-gray-500 font-mono text-xs md:hidden uppercase font-bold tracking-wider">
                          Society Score
                        </span>
                        <div className="flex items-center gap-1.5 md:justify-end">
                          <span className="font-mono font-bold text-base text-white tracking-tight">
                            {player.totalScore}
                          </span>
                          <span className="text-[10px] text-gray-500 font-mono uppercase">
                            pts
                          </span>
                        </div>
                      </div>

                      {/* Target classification or mini status profile link */}
                      <div className="col-span-2 flex justify-between items-center md:justify-center">
                        <span className="text-gray-500 font-mono text-xs md:hidden class: block font-bold uppercase tracking-wider">
                          Dossier
                        </span>
                        <button
                          type="button"
                          className="px-3.5 py-1.5 text-[10px] font-semibold tracking-wider font-mono uppercase text-slate-300 bg-white/5 rounded-xl border border-white/10 hover:border-neon-purple hover:text-white hover:bg-neon-purple/10 flex items-center gap-1.5 transition-all"
                        >
                          <Eye className="w-3.5 h-3.5 text-neon-purple" />
                          <span>Inspect</span>
                        </button>
                      </div>

                    </div>
                  );
                })}
              </div>
            ) : (
              /* Sleek interactive empty state */
              <div className="p-16 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-slate-900 border border-white/5 flex items-center justify-center mx-auto text-gray-600">
                  <Search className="w-8 h-8" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-lg font-display font-medium text-white">No Mind Sparks Found</h4>
                  <p className="text-xs text-gray-500 max-w-sm mx-auto">
                    We scanned our student directories and scores for "{searchTerm || 'selected score levels'}" but came up short. Try another keyword or reset the filter.
                  </p>
                </div>
                <div>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchTerm('');
                      setMinScoreFilter(0);
                    }}
                    className="p-2 px-4 rounded-xl bg-white/5 border border-white/15 text-xs text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
                  >
                    Reset All Filters
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Quick Informational Tip badge underneath */}
          <div className="mt-4 flex items-center gap-2 justify-center px-4">
            <Info className="w-4 h-4 text-neon-purple/80" />
            <p className="text-[11px] font-mono text-gray-500 text-center">
              Scores are dynamically fetched realtime from public registration files. To inspect or request adjustments, kindly contact your 'Mind Spark' coordinator.
            </p>
          </div>

        </div>

      </div>

      {/* Profile Dossier Detailed Modal Pop */}
      <PlayerDetailsModal 
        player={selectedPlayer}
        rank={selectedPlayerRank}
        totalPlayers={entries.length}
        highestScore={stats.highestScore}
        onClose={() => setSelectedPlayer(null)}
      />

      {/* Decorative Brand Footer */}
      <footer className="w-full text-center py-10 mt-16 text-xs text-gray-600 space-y-2 border-t border-white/[0.02]">
        <div className="flex items-center justify-center gap-1">
          <span>🧠 Built for</span>
          <span className="font-semibold text-slate-400">Mind Spark Psychology Society</span>
          <span>© 2026</span>
        </div>
        <p className="text-[10px] font-mono tracking-widest uppercase text-transparent bg-clip-text bg-gradient-to-r from-neon-purple via-slate-500 to-neon-gold">
          Empowering Cognitive Exploration
        </p>
      </footer>
    </div>
  );
}

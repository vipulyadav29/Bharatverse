import React, { useState } from 'react';
import { Trophy, Medal, Crown, Users, ExternalLink, X, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const GlobalLeaderboardPanel = ({ leaderboard = [], currentUser }) => {
  const { isHindi } = useLanguage();
  const [modalOpen, setModalOpen] = useState(false);

  // Top 5 for panel preview
  const previewList = leaderboard.slice(0, 5);

  const getRankBadge = (rank) => {
    if (rank === 1) return <span className="w-5 h-5 rounded-full bg-amber-400 text-black font-extrabold flex items-center justify-center text-[10px] shadow">1</span>;
    if (rank === 2) return <span className="w-5 h-5 rounded-full bg-slate-300 text-black font-extrabold flex items-center justify-center text-[10px] shadow">2</span>;
    if (rank === 3) return <span className="w-5 h-5 rounded-full bg-amber-700 text-white font-extrabold flex items-center justify-center text-[10px] shadow">3</span>;
    return <span className="text-gray-400 font-mono text-xs w-5 text-center">#{rank}</span>;
  };

  return (
    <div className="rounded-3xl border border-white/10 bg-[#071829] shadow-lg p-5 sm:p-6 text-left space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <Trophy className="w-5 h-5 text-[#F5B942]" />
          <h3 className="text-lg font-bold text-white font-serif tracking-tight">
            {isHindi ? 'वैश्विक लीडरबोर्ड' : 'Global Leaderboard'}
          </h3>
        </div>
        <span className="text-[11px] font-semibold text-gray-400">
          {isHindi ? 'अंकों के आधार पर रैंकिंग' : 'Ranked by Points'}
        </span>
      </div>

      {/* Leaderboard entries */}
      <div className="space-y-2">
        {previewList.length === 0 ? (
          <div className="p-6 rounded-2xl bg-white/5 border border-white/5 text-center text-xs text-gray-400 italic">
            {isHindi ? 'अभी कोई मैच दर्ज नहीं है। लीडरबोर्ड पर चढ़ने के लिए खेलें!' : 'No games recorded yet. Play a match to climb the leaderboard!'}
          </div>
        ) : (
          previewList.map((entry) => {
            const isMe = currentUser?._id && entry.userId?.toString() === currentUser._id.toString();

            return (
              <div
                key={entry.userId || entry.rank}
                className={`flex items-center justify-between p-2.5 rounded-xl border transition-all ${
                  isMe
                    ? 'bg-[#F5B942]/15 border-[#F5B942]/40 shadow-sm ring-1 ring-[#F5B942]/30'
                    : 'bg-white/5 border-white/5 hover:bg-white/10'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  {getRankBadge(entry.rank)}

                  {/* Profile Avatar */}
                  <div className="w-8 h-8 rounded-full overflow-hidden bg-white/10 border border-white/20 shrink-0">
                    {entry.profilePhoto ? (
                      <img
                        src={entry.profilePhoto}
                        alt={entry.username}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.style.display = 'none';
                        }}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-xs font-bold text-amber-300">
                        {entry.username?.charAt(0) || 'B'}
                      </div>
                    )}
                  </div>

                  <div className="min-w-0">
                    <div className="text-xs font-bold text-white truncate flex items-center gap-1.5">
                      <span>{entry.username}</span>
                      {isMe && (
                        <span className="px-1.5 py-0.2 rounded bg-[#F5B942] text-black text-[9px] font-extrabold uppercase">
                          {isHindi ? 'आप' : 'You'}
                        </span>
                      )}
                    </div>
                    <div className="text-[10px] text-gray-400">
                      {isHindi
                        ? `${entry.gamesWon || 0} जीत • ${entry.totalGames || 0} मैच`
                        : `${entry.gamesWon || 0} Wins • ${entry.totalGames || 0} Matches`}
                    </div>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <div className="text-xs font-black text-[#F5B942]">
                    {entry.totalPoints || 0}
                  </div>
                  <div className="text-[9px] text-gray-400 uppercase tracking-tighter">
                    {isHindi ? 'अंक' : 'Points'}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* View All Button */}
      {leaderboard.length > 0 && (
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 hover:text-white text-xs font-semibold transition-colors cursor-pointer"
        >
          <span>{isHindi ? 'सभी रैंक देखें' : 'View All Ranks'}</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-[#F5B942]" />
        </button>
      )}

      {/* FULL LEADERBOARD MODAL */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-200"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-3xl bg-gradient-to-b from-[#091e36] to-[#071829] border border-[#F5B942]/40 shadow-2xl p-6 space-y-4 max-h-[85vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <Trophy className="w-6 h-6 text-[#F5B942]" />
                <h3 className="text-lg font-bold text-white font-serif">
                  {isHindi ? 'भारत गेम्स चैंपियंस हॉल' : 'Bharat Games Hall of Champions'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-2 pr-1 scrollbar-thin">
              {leaderboard.map((entry) => {
                const isMe = currentUser?._id && entry.userId?.toString() === currentUser._id.toString();
                return (
                  <div
                    key={entry.userId || entry.rank}
                    className={`flex items-center justify-between p-3 rounded-xl border ${
                      isMe
                        ? 'bg-[#F5B942]/15 border-[#F5B942]/50 ring-1 ring-[#F5B942]'
                        : 'bg-white/5 border-white/5'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      {getRankBadge(entry.rank)}
                      <div className="w-9 h-9 rounded-full overflow-hidden bg-white/10 border border-white/20 shrink-0">
                        {entry.profilePhoto ? (
                          <img
                            src={entry.profilePhoto}
                            alt={entry.username}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-sm font-bold text-amber-300">
                            {entry.username?.charAt(0) || 'B'}
                          </div>
                        )}
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-white truncate flex items-center gap-2">
                          <span>{entry.username}</span>
                          {isMe && (
                            <span className="px-1.5 py-0.5 rounded bg-[#F5B942] text-black text-[9px] font-extrabold uppercase">
                              {isHindi ? 'आप' : 'You'}
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-gray-400">
                          {isHindi
                            ? `${entry.gamesWon || 0} जीत • ${entry.totalGames || 0} मैच`
                            : `${entry.gamesWon || 0} Wins • ${entry.totalGames || 0} Matches`}
                        </div>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <div className="text-sm font-black text-[#F5B942]">
                        {entry.totalPoints || 0}
                      </div>
                      <div className="text-[10px] text-gray-400 uppercase">
                        {isHindi ? 'अंक' : 'Points'}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GlobalLeaderboardPanel;

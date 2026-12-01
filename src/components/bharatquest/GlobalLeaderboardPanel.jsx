import React, { useState } from 'react';
import { Crown, Award, X, User } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { getProfileImageUrl } from '../../utils/imageUrl';

const getRankBadge = (rank) => {
  switch (rank) {
    case 1:
      return (
        <span className="w-6 h-6 rounded-full bg-gradient-to-r from-amber-400 to-yellow-500 text-[#050D18] flex items-center justify-center font-extrabold text-xs shadow-[0_0_10px_rgba(245,185,66,0.6)]">
          1
        </span>
      );
    case 2:
      return (
        <span className="w-6 h-6 rounded-full bg-gradient-to-r from-slate-200 to-gray-400 text-[#050D18] flex items-center justify-center font-extrabold text-xs shadow-[0_0_8px_rgba(200,200,200,0.4)]">
          2
        </span>
      );
    case 3:
      return (
        <span className="w-6 h-6 rounded-full bg-gradient-to-r from-amber-700 to-orange-800 text-amber-100 flex items-center justify-center font-extrabold text-xs shadow-[0_0_8px_rgba(180,83,9,0.4)]">
          3
        </span>
      );
    default:
      return (
        <span className="w-6 h-6 rounded-full bg-white/10 text-gray-300 flex items-center justify-center font-bold text-xs">
          {rank}
        </span>
      );
  }
};

const GlobalLeaderboardPanel = ({ leaderboard = [] }) => {
  const [viewAllModal, setViewAllModal] = useState(false);
  const { isHindi } = useLanguage();

  const topFive = leaderboard.slice(0, 5);

  return (
    <>
      <div className="rounded-2xl border border-white/10 bg-[#071829] shadow-lg p-4 sm:p-5 text-left space-y-3.5">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <Crown className="w-4 h-4 text-[#F5B942]" />
            <h3 className="text-base font-bold text-white font-serif tracking-tight">
              {isHindi ? 'खोज लीडरबोर्ड' : 'Quest Leaderboard'}
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setViewAllModal(true)}
            className="text-xs text-[#F5B942] hover:text-amber-300 font-semibold cursor-pointer hover:underline transition-colors"
          >
            {isHindi ? 'सभी देखें' : 'View All'}
          </button>
        </div>

        {/* Top 5 Rows */}
        {topFive.length === 0 ? (
          <p className="text-xs text-gray-400 text-center py-4">
            {isHindi ? 'अभी कोई रैंक प्राप्त अन्वेषक नहीं हैं। स्थान पाने के लिए कोई खोज पूर्ण करें!' : 'No ranked explorers yet. Complete a quest to claim the throne!'}
          </p>
        ) : (
          <div className="space-y-2">
            {topFive.map((player) => {
              const avatarSrc = getProfileImageUrl(player.profileImage);
              const displayName = player.username || player.fullName?.split(' ')[0] || (isHindi ? 'अन्वेषक' : 'Explorer');

              return (
                <div
                  key={player.studentId || player.rank}
                  className={`flex items-center justify-between p-2 rounded-xl border transition-colors ${
                    player.isCurrentUser
                      ? 'bg-[#F5B942]/10 border-[#F5B942]/50 shadow-[0_0_12px_rgba(245,185,66,0.15)]'
                      : 'bg-white/5 border-white/5 hover:border-white/15'
                  }`}
                >
                  {/* Rank + Avatar + Name */}
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="shrink-0">{getRankBadge(player.rank)}</div>

                    {/* Profile Photo */}
                    <div className="w-8 h-8 rounded-full overflow-hidden bg-black/40 border border-white/20 shrink-0 flex items-center justify-center">
                      {avatarSrc ? (
                        <img
                          src={avatarSrc}
                          alt={displayName}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                            e.currentTarget.nextSibling.style.display = 'flex';
                          }}
                        />
                      ) : null}
                      <div
                        className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#0c2238] to-[#071322] text-[#F5B942]"
                        style={{ display: avatarSrc ? 'none' : 'flex' }}
                      >
                        <User className="w-4 h-4 text-gray-300" />
                      </div>
                    </div>

                    <div className="min-w-0">
                      <p className="text-xs font-bold text-white truncate flex items-center gap-1.5">
                        <span>{displayName}</span>
                        {player.isCurrentUser && (
                          <span className="text-[9px] bg-[#F5B942] text-[#050D18] px-1.5 py-0.2 rounded font-extrabold uppercase">
                            {isHindi ? 'आप' : 'You'}
                          </span>
                        )}
                      </p>
                    </div>
                  </div>

                  {/* Total Verified XP */}
                  <div className="text-right shrink-0">
                    <span className="text-xs font-extrabold text-[#F5B942] flex items-center gap-1 justify-end">
                      <Award className="w-3 h-3 text-[#F5B942]" />
                      {player.totalXP}
                      <span className="text-[10px] text-gray-400 font-normal">XP</span>
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* View All Modal */}
      {viewAllModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
          onClick={() => setViewAllModal(false)}
        >
          <div
            className="w-full max-w-md rounded-3xl bg-[#071829] border border-[#F5B942]/40 shadow-2xl p-6 space-y-4 max-h-[85vh] flex flex-col text-left"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <Crown className="w-5 h-5 text-[#F5B942]" />
                <h3 className="text-lg font-bold text-white font-serif">
                  {isHindi ? 'वैश्विक खोज लीडरबोर्ड' : 'Global Quest Leaderboard'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setViewAllModal(false)}
                className="p-1 rounded-lg text-gray-400 hover:text-white hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Player Rows */}
            <div className="flex-1 overflow-y-auto space-y-2 pr-1 scrollbar-thin">
              {leaderboard.map((player) => {
                const avatarSrc = getProfileImageUrl(player.profileImage);
                return (
                  <div
                    key={player.studentId || player.rank}
                    className={`flex items-center justify-between p-2.5 rounded-xl border ${
                      player.isCurrentUser
                        ? 'bg-[#F5B942]/15 border-[#F5B942]/60'
                        : 'bg-white/5 border-white/5'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {getRankBadge(player.rank)}
                      <div className="w-8 h-8 rounded-full overflow-hidden bg-black/40 border border-white/20 shrink-0 flex items-center justify-center">
                        {avatarSrc ? (
                          <img
                            src={avatarSrc}
                            alt={player.fullName}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              e.currentTarget.style.display = 'none';
                              e.currentTarget.nextSibling.style.display = 'flex';
                            }}
                          />
                        ) : null}
                        <div
                          className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#0c2238] to-[#071322] text-[#F5B942]"
                          style={{ display: avatarSrc ? 'none' : 'flex' }}
                        >
                          <User className="w-4 h-4 text-gray-300" />
                        </div>
                      </div>
                      <div>
                        <p className="text-xs font-bold text-white flex items-center gap-1.5">
                          {player.fullName || player.username}
                          {player.isCurrentUser && (
                            <span className="text-[9px] bg-[#F5B942] text-[#050D18] px-1 rounded font-bold uppercase">
                              You
                            </span>
                          )}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-[#F5B942]">
                      {player.totalXP} XP
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default GlobalLeaderboardPanel;

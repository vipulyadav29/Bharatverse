import React from 'react';
import {
  Clock,
  CheckCircle,
  Trophy,
  MapPin,
  Gamepad2,
  Award,
  Shield,
  Landmark,
  Compass,
  Sparkles,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const ACTIVITY_ICONS = {
  CheckCircle,
  Trophy,
  MapPin,
  Gamepad2,
  Award,
  Shield,
  Landmark,
  Compass,
  Sparkles,
};

const formatTimeAgo = (dateStr, isHindi) => {
  if (!dateStr) return isHindi ? 'हाल ही में' : 'Recently';
  const diffMs = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return isHindi ? 'अभी' : 'Just now';
  if (mins < 60) return isHindi ? `${mins} मिनट पहले` : `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return isHindi ? `${hours} घंटे पहले` : `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return isHindi ? `${days} दिन पहले` : `${days}d ago`;
};

const MyRecentActivityCard = ({ activities = [] }) => {
  const { isHindi } = useLanguage();

  return (
    <div className="rounded-3xl border border-white/10 bg-[#071829] shadow-lg p-6 text-left space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2.5">
          <Clock className="w-5 h-5 text-[#F5B942]" />
          <h3 className="text-lg font-bold text-white font-serif tracking-tight">
            {isHindi ? 'मेरी हालिया गतिविधियां' : 'My Recent Activity'}
          </h3>
        </div>
        <span className="text-xs text-gray-400">
          {isHindi ? 'कालानुक्रमिक रिकॉर्ड' : 'Chronological Log'}
        </span>
      </div>

      {/* Activity Timeline List */}
      <div className="space-y-3">
        {activities.length === 0 ? (
          <div className="p-6 rounded-2xl bg-white/5 border border-white/5 text-center text-xs text-gray-400 italic">
            {isHindi
              ? 'अभी कोई हालिया गतिविधि दर्ज नहीं है। अपनी यात्रा शुरू करने के लिए किसी स्मारक का अन्वेषण करें या कोई अभियान पूरा करें।'
              : 'No recent activity recorded yet. Explore a monument or solve a quest to begin your legacy.'}
          </div>
        ) : (
          activities.slice(0, 6).map((act, idx) => {
            const IconComponent = ACTIVITY_ICONS[act.icon] || CheckCircle;

            return (
              <div
                key={act._id || idx}
                className="flex items-start gap-3.5 p-3 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/5 transition-colors"
              >
                {/* Activity Icon */}
                <div className="w-9 h-9 rounded-xl bg-[#F5B942]/15 border border-[#F5B942]/30 flex items-center justify-center text-[#F5B942] shrink-0 mt-0.5">
                  <IconComponent className="w-4 h-4" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-xs sm:text-sm font-bold text-white truncate">
                      {act.title}
                    </h4>
                    <span className="text-[11px] text-gray-400 shrink-0 font-mono">
                      {formatTimeAgo(act.createdAt, isHindi)}
                    </span>
                  </div>

                  <p className="text-xs text-gray-300 line-clamp-2 mt-0.5 leading-relaxed">
                    {act.description}
                  </p>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default MyRecentActivityCard;
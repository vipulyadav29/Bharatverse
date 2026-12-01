import React, { useState } from 'react';
import {
  User,
  Shield,
  Bell,
  SunMoon,
  Languages,
  Eye,
  Link2,
  Save,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Lock,
  Trash2,
  Camera,
} from 'lucide-react';
import { getProfileImageUrl } from '../../utils/imageUrl';
import { useLanguage } from '../../context/LanguageContext';

const SETTINGS_SECTIONS = [
  { id: 'profile', label: 'Profile Settings', icon: User },
  { id: 'security', label: 'Security & Password', icon: Shield },
  { id: 'language', label: 'Language', icon: Languages },
  { id: 'appearance', label: 'Appearance', icon: SunMoon },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'privacy', label: 'Privacy', icon: Eye },
];

const AccountSettingsPanel = ({
  user,
  onUpdateProfile,
  onChangePassword,
  onUpdateSettings,
  onUploadPhoto,
  onRemovePhoto,
}) => {
  const { t, language, setLanguage } = useLanguage();
  const [activeSection, setActiveSection] = useState('profile');

  // Form states - Profile
  const [fullName, setFullName] = useState(user?.fullName || '');
  const [username, setUsername] = useState(user?.username || '');
  const [bio, setBio] = useState(user?.bio || '');
  const [location, setLocation] = useState(user?.location || '');
  const [interest, setInterest] = useState(user?.interest || 'Indian History');

  // Form states - Security
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Form states - Notifications
  const [notifs, setNotifs] = useState({
    learning: user?.notificationPreferences?.learning ?? true,
    achievements: user?.notificationPreferences?.achievements ?? true,
    quests: user?.notificationPreferences?.quests ?? true,
    games: user?.notificationPreferences?.games ?? true,
    email: user?.notificationPreferences?.email ?? false,
  });

  // Form states - Appearance & Language
  const [themePref, setThemePref] = useState(user?.themePreference || 'dark');
  const [langPref, setLangPref] = useState(user?.preferredLanguage || 'en');

  // Form states - Privacy
  const [privacy, setPrivacy] = useState({
    profileVisibility: user?.privacySettings?.profileVisibility || 'public',
    showActivity: user?.privacySettings?.showActivity ?? true,
    showStats: user?.privacySettings?.showStats ?? true,
  });

  // Feedback states
  const [statusMessage, setStatusMessage] = useState(null);
  const [statusError, setStatusError] = useState(null);
  const [saving, setSaving] = useState(false);

  const notify = (msg, isErr = false) => {
    if (isErr) {
      setStatusError(msg);
      setStatusMessage(null);
    } else {
      setStatusMessage(msg);
      setStatusError(null);
    }
    setTimeout(() => {
      setStatusMessage(null);
      setStatusError(null);
    }, 4000);
  };

  // Submit Profile update
  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onUpdateProfile({
        fullName,
        username,
        bio,
        location,
        interest,
      });
      notify('Profile details updated successfully!');
    } catch (err) {
      notify(err.message || 'Failed to update profile', true);
    } finally {
      setSaving(false);
    }
  };

  // Submit Password update
  const handleSavePassword = async (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      notify('New password and confirm password do not match', true);
      return;
    }
    setSaving(true);
    try {
      await onChangePassword({
        currentPassword,
        newPassword,
        confirmPassword,
      });
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      notify('Password changed securely!');
    } catch (err) {
      notify(err.message || 'Failed to change password', true);
    } finally {
      setSaving(false);
    }
  };

  // Submit Preferences
  const handleSavePreferences = async (overrides = {}) => {
    setSaving(true);
    try {
      await onUpdateSettings({
        preferredLanguage: overrides.preferredLanguage || langPref,
        themePreference: overrides.themePreference || themePref,
        notificationPreferences: overrides.notificationPreferences || notifs,
        privacySettings: overrides.privacySettings || privacy,
      });
      notify('Preferences updated and saved to MongoDB!');
    } catch (err) {
      notify(err.message || 'Failed to save settings', true);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="rounded-3xl border border-white/10 bg-[#071829] shadow-lg p-4 sm:p-6 text-left space-y-6 w-full max-w-full overflow-hidden box-border">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <div>
          <h3 className="text-base sm:text-lg font-bold text-white font-serif tracking-tight">
            {t('settings.title', 'Account Management & Settings')}
          </h3>
          <p className="text-xs text-gray-400 mt-0.5">
            {t('settings.subtitle', 'Configure profile credentials, security protocols, and visual preferences.')}
          </p>
        </div>
      </div>

      {/* Settings Navigation Tabs */}
      <div className="w-full border-b border-white/10 pb-3">
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 w-full">
          {SETTINGS_SECTIONS.map((sec) => {
            const Icon = sec.icon;
            const isActive = activeSection === sec.id;

            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => setActiveSection(sec.id)}
                className={`flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer min-w-0 ${
                  isActive
                    ? 'bg-[#F5B942] text-black shadow-md font-bold'
                    : 'bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white border border-white/5'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 ${isActive ? 'text-black' : 'text-[#F5B942]'}`} />
                <span className="whitespace-nowrap">{t(`settings.tabs.${sec.id}`, sec.label)}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Notifications / Alerts banner */}
      {statusMessage && (
        <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{statusMessage}</span>
        </div>
      )}
      {statusError && (
        <div className="p-3 rounded-xl bg-red-500/15 border border-red-400/40 text-red-300 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
          <span>{statusError}</span>
        </div>
      )}

      {/* SECTION 1: PROFILE SETTINGS */}
      {activeSection === 'profile' && (
        <form onSubmit={handleSaveProfile} className="space-y-4 text-xs w-full min-w-0">
          {/* Avatar upload & remove card */}
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3.5 sm:gap-4 p-3.5 sm:p-4 rounded-2xl bg-white/5 border border-white/5 w-full min-w-0 box-border">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border-2 border-[#F5B942] bg-black/40 shrink-0 shadow-md">
              {user?.profilePhoto || user?.profileImage ? (
                <img
                  src={getProfileImageUrl(user.profilePhoto || user.profileImage)}
                  alt={user?.fullName || 'Profile Picture'}
                  className="w-full h-full object-cover object-top"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = '/assets/user-avatar.png';
                  }}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-xl sm:text-2xl font-bold text-[#F5B942]">
                  {user?.fullName?.charAt(0) || 'B'}
                </div>
              )}
            </div>

            <div className="space-y-1.5 flex-1 w-full min-w-0 text-center sm:text-left">
              <span className="font-bold text-white text-xs sm:text-sm block">Profile Picture</span>
              <p className="text-[11px] text-gray-400 leading-relaxed">
                Supports JPG, PNG, WEBP (Max 5 MB). Persists across all BharatVerse pages.
              </p>
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-1.5 w-full min-w-0">
                <label className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F5B942] hover:bg-amber-400 text-black font-bold text-xs cursor-pointer shadow max-w-full text-center transition-all">
                  <Camera className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">Change Profile Photo</span>
                  <input
                    type="file"
                    accept="image/jpeg,image/jpg,image/png,image/webp"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      if (!['image/jpeg', 'image/jpg', 'image/png', 'image/webp'].includes(file.type.toLowerCase())) {
                        notify('Unsupported file format. Please choose a JPG, PNG, or WEBP image.', true);
                        return;
                      }
                      if (file.size > 5 * 1024 * 1024) {
                        notify('Image size exceeds 5 MB limit. Please select a smaller photo.', true);
                        return;
                      }
                      onUploadPhoto(file);
                    }}
                  />
                </label>

                {(user?.profilePhoto || user?.profileImage) && (
                  <button
                    type="button"
                    onClick={onRemovePhoto}
                    className="inline-flex items-center justify-center gap-1 px-3 py-1.5 rounded-lg bg-red-950/40 hover:bg-red-900/60 text-red-300 border border-red-500/30 font-semibold cursor-pointer text-xs shrink-0 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5 shrink-0" />
                    <span>Remove</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Full Name & Username */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full min-w-0">
            <div className="w-full min-w-0">
              <label className="block text-gray-300 font-semibold mb-1 text-xs">Full Name</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
                className="w-full min-w-0 box-border px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-white focus:border-[#F5B942] focus:outline-none text-xs transition-colors"
              />
            </div>

            <div className="w-full min-w-0">
              <label className="block text-gray-300 font-semibold mb-1 text-xs">Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full min-w-0 box-border px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-white focus:border-[#F5B942] focus:outline-none text-xs transition-colors"
              />
            </div>
          </div>

          {/* Email Address & Geographical Location */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full min-w-0">
            <div className="w-full min-w-0">
              <label className="block text-gray-300 font-semibold mb-1 text-xs truncate">Email Address (Read-Only)</label>
              <input
                type="email"
                value={user?.email || ''}
                disabled
                className="w-full min-w-0 box-border px-3 py-2 rounded-xl bg-white/5 border border-white/5 text-gray-400 cursor-not-allowed text-xs"
              />
            </div>

            <div className="w-full min-w-0">
              <label className="block text-gray-300 font-semibold mb-1 text-xs">Geographical Location</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. New Delhi, India"
                className="w-full min-w-0 box-border px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-white focus:border-[#F5B942] focus:outline-none text-xs transition-colors"
              />
            </div>
          </div>

          {/* Primary Heritage Interest */}
          <div className="w-full min-w-0">
            <label className="block text-gray-300 font-semibold mb-1 text-xs">Primary Heritage Interest</label>
            <select
              value={interest}
              onChange={(e) => setInterest(e.target.value)}
              className="w-full min-w-0 box-border px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-white focus:border-[#F5B942] focus:outline-none text-xs cursor-pointer"
            >
              <option value="Indian History">Indian History</option>
              <option value="Indian Culture">Indian Culture</option>
              <option value="Ancient Civilizations">Ancient Civilizations</option>
              <option value="Indian Monuments">Indian Monuments</option>
              <option value="Traditional Games">Traditional Games</option>
              <option value="Historical Exploration">Historical Exploration</option>
              <option value="Civilization Building">Civilization Building</option>
            </select>
          </div>

          {/* Personal Biography */}
          <div className="w-full min-w-0">
            <label className="block text-gray-300 font-semibold mb-1 text-xs">Personal Biography (Max 300 chars)</label>
            <textarea
              rows={3}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              maxLength={300}
              placeholder="Tell other heritage explorers about your interests and historical passions..."
              className="w-full min-w-0 box-border px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-white focus:border-[#F5B942] focus:outline-none text-xs resize-none"
            />
          </div>

          <div className="pt-2 flex justify-end w-full min-w-0">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#F5B942] to-amber-500 text-black font-bold shadow-md cursor-pointer hover:scale-105 disabled:opacity-50 transition-all text-xs w-full sm:w-auto"
            >
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              <span>Save Profile Changes</span>
            </button>
          </div>
        </form>
      )}

      {/* SECTION 2: SECURITY */}
      {activeSection === 'security' && (
        <form onSubmit={handleSavePassword} className="space-y-4 text-xs w-full min-w-0">
          <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-300 leading-relaxed text-xs">
            Passwords must contain at least 8 characters, with uppercase, lowercase, numbers, and special symbols. Hashed securely with bcryptjs.
          </div>

          <div className="w-full min-w-0">
            <label className="block text-gray-300 font-semibold mb-1 text-xs">Current Password</label>
            <input
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              required
              className="w-full min-w-0 box-border px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-white focus:border-[#F5B942] focus:outline-none text-xs"
            />
          </div>

          <div className="w-full min-w-0">
            <label className="block text-gray-300 font-semibold mb-1 text-xs">New Secure Password</label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
              className="w-full min-w-0 box-border px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-white focus:border-[#F5B942] focus:outline-none text-xs"
            />
          </div>

          <div className="w-full min-w-0">
            <label className="block text-gray-300 font-semibold mb-1 text-xs">Confirm New Password</label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              className="w-full min-w-0 box-border px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-white focus:border-[#F5B942] focus:outline-none text-xs"
            />
          </div>

          <div className="pt-2 flex justify-end w-full min-w-0">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#F5B942] to-amber-500 text-black font-bold shadow-md cursor-pointer hover:scale-105 disabled:opacity-50 transition-all text-xs w-full sm:w-auto"
            >
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Lock className="w-4 h-4" />}
              <span>Update Password</span>
            </button>
          </div>
        </form>
      )}

      {/* SECTION 3: NOTIFICATIONS */}
      {activeSection === 'notifications' && (
        <div className="space-y-4 text-xs">
          {[
            { key: 'learning', label: 'Learning Journey Alerts', desc: 'Daily historical stories and quiz milestones' },
            { key: 'achievements', label: 'Achievement & Badge Unlocks', desc: 'Real-time celebrations when earning medals' },
            { key: 'quests', label: 'BharatQuest Updates', desc: 'Notifies when new stages or mystery puzzles unlock' },
            { key: 'games', label: 'Bharat Games Invites', desc: 'Challenger matches and room battle notifications' },
            { key: 'email', label: 'Weekly Heritage Digest', desc: 'Summary of explored monuments and XP progression' },
          ].map((item) => (
            <div
              key={item.key}
              className="flex items-center justify-between p-3.5 rounded-2xl bg-white/5 border border-white/5"
            >
              <div>
                <span className="font-bold text-white block">{item.label}</span>
                <span className="text-gray-400 text-[11px]">{item.desc}</span>
              </div>
              <input
                type="checkbox"
                checked={notifs[item.key] ?? false}
                onChange={(e) => {
                  const updated = { ...notifs, [item.key]: e.target.checked };
                  setNotifs(updated);
                  handleSavePreferences({ notificationPreferences: updated });
                }}
                className="w-4 h-4 accent-[#F5B942] cursor-pointer"
              />
            </div>
          ))}
        </div>
      )}

      {/* SECTION 4: APPEARANCE */}
      {activeSection === 'appearance' && (
        <div className="space-y-4 text-xs">
          <p className="text-gray-400">
            Choose your preferred BharatVerse visual theme across all exploration modules.
          </p>

          <div className="grid grid-cols-3 gap-3">
            {[
              { id: 'dark', label: 'Dark Navy (Default)', desc: 'Imperial heritage aesthetic' },
              { id: 'light', label: 'Temple Daylight', desc: 'Warm sandstone brightness' },
              { id: 'system', label: 'System Sync', desc: 'Matches device preference' },
            ].map((th) => (
              <button
                key={th.id}
                type="button"
                onClick={() => {
                  setThemePref(th.id);
                  handleSavePreferences({ themePreference: th.id });
                }}
                className={`p-4 rounded-2xl border text-left cursor-pointer transition-all ${
                  themePref === th.id
                    ? 'bg-[#F5B942]/15 border-[#F5B942] ring-1 ring-[#F5B942]'
                    : 'bg-white/5 border-white/5 hover:bg-white/10'
                }`}
              >
                <span className="font-bold text-white block">{th.label}</span>
                <span className="text-[11px] text-gray-400">{th.desc}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* SECTION 5: LANGUAGE */}
      {activeSection === 'language' && (
        <div className="space-y-5 text-xs w-full min-w-0">
          <div className="space-y-1.5">
            <h4 className="font-serif-title font-bold text-sm sm:text-base text-white">
              {t('settings.selectPrimaryLanguage', 'Select Your Primary Language')}
            </h4>
            <p className="text-gray-300 leading-relaxed text-xs sm:text-sm">
              {t('settings.languageNotice', 'Select your primary language for historical narratives, monuments, and interface guidance across the entire website.')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full min-w-0">
            {[
              {
                id: 'en',
                name: 'English',
                nativeSub: 'English (India & Global)',
                badgeCode: 'EN',
                desc: t('settings.englishDesc', 'Complete historical curriculum, primary sources, and interactive guides across BharatVerse.'),
              },
              {
                id: 'hi',
                name: 'हिन्दी',
                nativeSub: 'हिन्दी (सम्पूर्ण अंतरापृष्ठ)',
                badgeCode: 'हिन्दी',
                desc: t('settings.hindiDesc', 'सम्पूर्ण भारतीय इतिहास पाठ्यक्रम, स्मारक गाथाएं एवं समग्र अंतरापृष्ठ हिन्दी में उपलब्ध।'),
              },
            ].map((lg) => {
              const isSelected = language === lg.id;
              return (
                <button
                  key={lg.id}
                  type="button"
                  onClick={() => {
                    setLangPref(lg.id);
                    setLanguage(lg.id);
                    handleSavePreferences({ preferredLanguage: lg.id });
                    notify(lg.id === 'hi' ? 'सम्पूर्ण भारतवर्स में भाषा बदलकर हिन्दी कर दी गई है!' : 'Language switched to English across BharatVerse!');
                  }}
                  className={`w-full min-w-0 p-4 sm:p-5 rounded-2xl border text-left cursor-pointer transition-all duration-200 flex flex-col justify-between gap-3.5 relative group ${
                    isSelected
                      ? 'bg-[#F5B942]/15 border-[#F5B942] ring-2 ring-[#F5B942]/40 shadow-lg shadow-[#F5B942]/10'
                      : 'bg-white/[0.04] border-white/10 hover:bg-white/[0.08] hover:border-white/20'
                  }`}
                >
                  {/* Card Header Row: Left side has radio check + Title & Subtitle; Right side has independent Badge */}
                  <div className="flex items-start justify-between gap-3 w-full min-w-0">
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      {/* Radio Selection Indicator */}
                      <div
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                          isSelected
                            ? 'border-[#F5B942] bg-[#F5B942]'
                            : 'border-gray-500 group-hover:border-gray-400 bg-transparent'
                        }`}
                      >
                        {isSelected && <div className="w-2 h-2 rounded-full bg-[#050D18]" />}
                      </div>

                      <div className="min-w-0 flex-1">
                        <span className="font-bold text-white text-base sm:text-lg leading-tight block truncate">
                          {lg.name}
                        </span>
                        <span className="text-[11px] sm:text-xs text-gray-400 font-medium block truncate mt-0.5">
                          {lg.nativeSub}
                        </span>
                      </div>
                    </div>

                    {/* Separate, properly aligned status badge on the right - shrink-0 to prevent overlap */}
                    <div className="shrink-0 pl-1">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold tracking-wide border transition-colors ${
                          isSelected
                            ? 'bg-[#F5B942]/20 border-[#F5B942]/50 text-[#F5B942]'
                            : 'bg-white/5 border-white/10 text-gray-400'
                        }`}
                      >
                        {isSelected
                          ? (language === 'hi' ? 'सक्रिय' : 'Active')
                          : lg.badgeCode}
                      </span>
                    </div>
                  </div>

                  {/* Description block with generous spacing, border separator, natural wrapping, no fixed heights */}
                  <div className="pt-2.5 border-t border-white/10 w-full min-w-0">
                    <p className="text-xs sm:text-sm text-gray-300 leading-relaxed break-words">
                      {lg.desc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* SECTION 6: PRIVACY */}
      {activeSection === 'privacy' && (
        <div className="space-y-4 text-xs">
          <div className="space-y-2">
            <label className="block text-gray-300 font-semibold">Profile Visibility</label>
            <div className="grid grid-cols-3 gap-2">
              {['public', 'private', 'friends'].map((vis) => (
                <button
                  key={vis}
                  type="button"
                  onClick={() => {
                    const updated = { ...privacy, profileVisibility: vis };
                    setPrivacy(updated);
                    handleSavePreferences({ privacySettings: updated });
                  }}
                  className={`p-2.5 rounded-xl border text-center capitalize font-semibold cursor-pointer ${
                    privacy.profileVisibility === vis
                      ? 'bg-[#F5B942] text-black font-bold'
                      : 'bg-white/5 border-white/5 text-gray-300 hover:text-white'
                  }`}
                >
                  {vis}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2 pt-2 border-t border-white/10">
            {[
              { key: 'showActivity', label: 'Display Activity on Public Profile', desc: 'Allows scholars to view recent quests and quizzes' },
              { key: 'showStats', label: 'Display Statistics & XP Ranking', desc: 'Show your rank on global leaderboards' },
            ].map((item) => (
              <div
                key={item.key}
                className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5"
              >
                <div>
                  <span className="font-bold text-white block">{item.label}</span>
                  <span className="text-gray-400 text-[11px]">{item.desc}</span>
                </div>
                <input
                  type="checkbox"
                  checked={privacy[item.key] ?? true}
                  onChange={(e) => {
                    const updated = { ...privacy, [item.key]: e.target.checked };
                    setPrivacy(updated);
                    handleSavePreferences({ privacySettings: updated });
                  }}
                  className="w-4 h-4 accent-[#F5B942] cursor-pointer"
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION 7: LINKED ACCOUNTS */}
      {activeSection === 'linked' && (
        <div className="space-y-3 text-xs">
          <p className="text-gray-400">
            Manage authenticated single-sign-on providers linked to this BharatVerse profile.
          </p>

          <div className="flex items-center justify-between p-3.5 rounded-2xl bg-white/5 border border-white/5">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-red-500/20 text-red-400 flex items-center justify-center font-bold">
                G
              </div>
              <div>
                <span className="font-bold text-white block">Google Workspace</span>
                <span className="text-[11px] text-emerald-400">Connected for Authentication</span>
              </div>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-400/30 text-emerald-300 text-[10px] font-bold">
              Active
            </span>
          </div>

          <div className="flex items-center justify-between p-3.5 rounded-2xl bg-white/5 border border-white/5">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-white/10 text-white flex items-center justify-center font-bold">
                GH
              </div>
              <div>
                <span className="font-bold text-white block">GitHub Educational</span>
                <span className="text-[11px] text-gray-400">Not linked</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => notify('GitHub OAuth provider can be linked in deployment environment.')}
              className="px-3 py-1 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-[11px] cursor-pointer"
            >
              Connect
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AccountSettingsPanel;

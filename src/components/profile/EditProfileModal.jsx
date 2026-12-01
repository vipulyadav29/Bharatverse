import React, { useState } from 'react';
import { X, Save, User, Loader2 } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const EditProfileModal = ({ isOpen, onClose, user, onSave }) => {
  const { isHindi } = useLanguage();
  const [fullName, setFullName] = useState(user?.fullName || '');
  const [username, setUsername] = useState(user?.username || '');
  const [bio, setBio] = useState(user?.bio || '');
  const [location, setLocation] = useState(user?.location || '');
  const [interest, setInterest] = useState(user?.interest || 'Indian History');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      await onSave({
        fullName,
        username,
        bio,
        location,
        interest,
      });
      onClose();
    } catch (err) {
      setError(err.message || (isHindi ? 'प्रोफ़ाइल अपडेट करने में विफल' : 'Failed to update profile'));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-200 text-left"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-3xl bg-gradient-to-b from-[#091e36] to-[#071829] border border-[#F5B942]/40 shadow-2xl p-6 sm:p-8 space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2.5">
            <User className="w-6 h-6 text-[#F5B942]" />
            <h3 className="text-xl font-bold text-white font-serif">
              {isHindi ? 'विद्वान प्रोफ़ाइल संपादित करें' : 'Edit Scholar Profile'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-red-500/15 border border-red-500/30 text-red-300 text-xs">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block text-gray-300 font-semibold mb-1">
              {isHindi ? 'पूरा नाम' : 'Full Name'}
            </label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
              className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-white focus:border-[#F5B942] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-gray-300 font-semibold mb-1">
              {isHindi ? 'उपयोगकर्ता नाम' : 'Username'}
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-white focus:border-[#F5B942] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-gray-300 font-semibold mb-1">
              {isHindi ? 'भौगोलिक स्थान' : 'Geographical Location'}
            </label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder={isHindi ? 'उदा. नई दिल्ली, भारत' : 'e.g. New Delhi, India'}
              className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-white focus:border-[#F5B942] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-gray-300 font-semibold mb-1">
              {isHindi ? 'प्रमुख सांस्कृतिक रुचि' : 'Primary Heritage Interest'}
            </label>
            <select
              value={interest}
              onChange={(e) => setInterest(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-white focus:border-[#F5B942] focus:outline-none"
            >
              <option value="Indian History">{isHindi ? 'भारतीय इतिहास' : 'Indian History'}</option>
              <option value="Indian Culture">{isHindi ? 'भारतीय संस्कृति' : 'Indian Culture'}</option>
              <option value="Ancient Civilizations">{isHindi ? 'प्राचीन सभ्यताएं' : 'Ancient Civilizations'}</option>
              <option value="Indian Monuments">{isHindi ? 'भारतीय स्मारक' : 'Indian Monuments'}</option>
              <option value="Traditional Games">{isHindi ? 'पारंपरिक खेल' : 'Traditional Games'}</option>
              <option value="Historical Exploration">{isHindi ? 'ऐतिहासिक अन्वेषण' : 'Historical Exploration'}</option>
              <option value="Civilization Building">{isHindi ? 'सभ्यता निर्माण' : 'Civilization Building'}</option>
            </select>
          </div>

          <div>
            <label className="block text-gray-300 font-semibold mb-1">
              {isHindi ? 'संक्षिप्त परिचय' : 'Biography'}
            </label>
            <textarea
              rows={3}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              maxLength={300}
              placeholder={isHindi ? 'अपनी ऐतिहासिक रुचियों को साझा करें...' : 'Share your historical passions...'}
              className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-white focus:border-[#F5B942] focus:outline-none"
            />
          </div>

          <div className="pt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 text-xs font-semibold cursor-pointer"
            >
              {isHindi ? 'रद्द करें' : 'Cancel'}
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-[#F5B942] hover:bg-amber-400 text-black font-bold text-xs cursor-pointer disabled:opacity-50"
            >
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              <span>{isHindi ? 'परिवर्तन सहेजें' : 'Save Changes'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditProfileModal;
import React, { useState, useRef } from 'react';
import { X, Upload, Camera, Check, AlertCircle, Loader2 } from 'lucide-react';
import dashboardApi from '../../services/dashboardApi';
import { getProfileImageUrl } from '../../utils/imageUrl';
import { useLanguage } from '../../context/LanguageContext';

const ProfilePhotoModal = ({ isOpen, onClose, currentUser, onPhotoUpdated }) => {
  const { isHindi } = useLanguage();
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const fileInputRef = useRef(null);

  if (!isOpen) return null;

  const handleFileChange = (e) => {
    const selected = e.target.files?.[0];
    if (!selected) return;

    if (!selected.type.startsWith('image/')) {
      setError(isHindi ? 'कृपया एक मान्य छवि फ़ाइल (PNG, JPG, JPEG, WEBP) चुनें' : 'Please choose a valid image file (PNG, JPG, JPEG, WEBP)');
      return;
    }

    if (selected.size > 5 * 1024 * 1024) {
      setError(isHindi ? 'छवि का आकार 5MB से कम होना चाहिए' : 'Image size must be less than 5MB');
      return;
    }

    setError(null);
    setFile(selected);
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result);
    };
    reader.readAsDataURL(selected);
  };

  const handleUpload = async () => {
    if (!file) {
      setError(isHindi ? 'कृपया पहले एक छवि फ़ाइल चुनें' : 'Please select an image file first');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await dashboardApi.uploadProfilePhoto(file);
      if (res.success && res.user) {
        onPhotoUpdated(res.user);
        onClose();
      } else {
        throw new Error(res.message || (isHindi ? 'फ़ोटो अपडेट करने में विफल' : 'Failed to update photo'));
      }
    } catch (err) {
      setError(err.message || (isHindi ? 'सर्वर पर फ़ोटो अपलोड करने में त्रुटि' : 'Error uploading photo to server'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-md rounded-2xl bg-[#071827] border border-[#F5B942]/40 shadow-2xl p-6 text-left">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-white/10">
          <div className="flex items-center gap-2">
            <Camera className="w-5 h-5 text-[#F5B942]" />
            <h3 className="font-serif-title font-bold text-lg text-white">
              {isHindi ? 'प्रोफ़ाइल फ़ोटो अपडेट करें' : 'Update Profile Photo'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="mt-5 flex flex-col items-center">
          {/* Avatar Preview */}
          <div className="relative w-28 h-28 rounded-full border-2 border-[#F5B942] p-1 bg-[#050D18] shadow-[0_0_20px_rgba(245,185,66,0.3)] mb-4 overflow-hidden">
            <img
              src={preview || getProfileImageUrl(currentUser?.profilePhoto || currentUser?.profileImage)}
              alt="Profile Preview"
              className="w-full h-full rounded-full object-cover"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = '/assets/user-avatar.png';
              }}
            />
          </div>

          <p className="text-xs text-gray-300 text-center mb-4">
            {isHindi
              ? 'भारतवर्ष में अपने अन्वेषक अवतार को अनुकूलित करने के लिए अपनी तस्वीर अपलोड करें।'
              : 'Upload your picture to customize your explorer avatar in BharatVerse.'}
          </p>

          {/* Hidden File Input */}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="w-full py-2.5 px-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <Upload className="w-4 h-4 text-[#F5B942]" />
            <span>{file ? file.name : (isHindi ? 'कंप्यूटर से छवि चुनें' : 'Choose Image from Computer')}</span>
          </button>

          {error && (
            <div className="mt-3 w-full p-2.5 rounded-lg bg-red-500/10 border border-red-500/30 text-red-300 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className="py-2 px-4 rounded-xl text-gray-300 hover:text-white hover:bg-white/5 text-xs font-semibold transition-colors"
          >
            {isHindi ? 'रद्द करें' : 'Cancel'}
          </button>
          <button
            type="button"
            onClick={handleUpload}
            disabled={loading || !file}
            className="py-2 px-5 rounded-xl bg-[#F5B942] hover:bg-[#FDE047] disabled:opacity-50 disabled:pointer-events-none text-[#050D18] text-xs font-bold transition-all flex items-center gap-1.5 shadow"
          >
            {loading ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>{isHindi ? 'सहेज रहे हैं...' : 'Saving...'}</span>
              </>
            ) : (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>{isHindi ? 'प्रोफ़ाइल में सहेजें' : 'Save to Profile'}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfilePhotoModal;

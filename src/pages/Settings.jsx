import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardNavbar from '../components/dashboard/DashboardNavbar';
import DashboardSidebar from '../components/dashboard/DashboardSidebar';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { settingsApi } from '../services/settingsApi';
import { profileApi } from '../services/profileApi';
import { getProfileImageUrl } from '../utils/imageUrl';
import {
  User,
  Shield,
  Bell,
  SunMoon,
  Languages,
  Eye,
  Download,
  Trash2,
  Camera,
  Save,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Lock,
  Unlock,
  Laptop,
  Globe,
  LogOut,
  KeyRound,
  FileText,
  Database,
  Sparkles,
  RefreshCw,
  AlertTriangle,
  X,
  ChevronRight,
  Check,
  Smartphone,
  EyeOff,
  Flame,
  Award,
} from 'lucide-react';

const INTEREST_OPTIONS = [
  'Indian History',
  'Indian Culture',
  'Ancient Civilizations',
  'Indian Monuments',
  'Traditional Games',
  'Historical Exploration',
  'Civilization Building',
];

const Settings = () => {
  const navigate = useNavigate();
  const { user: authUser, updateUser, logout } = useAuth();
  const { language, setLanguage, isHindi } = useLanguage();
  const { theme, themePreference, setThemePreference } = useTheme();

  // Layout states
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('profile'); // 'profile' | 'appearance' | 'language' | 'notifications' | 'security' | 'data'

  // Loading & Global Status states
  const [loading, setLoading] = useState(true);
  const [savingSection, setSavingSection] = useState(null); // 'profile' | 'preferences' | 'notifications' | 'privacy' | 'password' | 'export' | 'session' | 'delete'
  const [toast, setToast] = useState(null); // { type: 'success' | 'error', message: string }

  // 1. Profile State
  const [profile, setProfile] = useState({
    fullName: '',
    username: '',
    email: '',
    role: 'student',
    interest: 'Indian History',
    bio: '',
    location: '',
    profileImage: '',
    xp: 0,
    learningStreak: 0,
  });
  const [originalProfile, setOriginalProfile] = useState({});
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const fileInputRef = useRef(null);

  // 2. Appearance & Language State
  const [selectedTheme, setSelectedTheme] = useState(themePreference || 'dark');
  const [selectedLanguage, setSelectedLanguage] = useState(language || 'en');

  // 3. Notifications State
  const [notifications, setNotifications] = useState({
    learning: true,
    quizUpdates: true,
    quests: true,
    games: true,
    achievements: true,
    email: false,
    browserNotifications: false,
  });

  // 4. Privacy & Security State
  const [privacy, setPrivacy] = useState({
    profileVisibility: 'public',
    showActivity: true,
    showStats: true,
  });

  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Active Sessions and 2FA Info
  const [securityInfo, setSecurityInfo] = useState({
    hasPassword: true,
    twoFactorEnabled: false,
    twoFactorStatus: 'unavailable',
    twoFactorNotice: '',
    activeSessions: [],
  });

  // Logout All Confirmation Modal
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  // Delete Account Modal
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteConfirmationText, setDeleteConfirmationText] = useState('');
  const [deletePassword, setDeletePassword] = useState('');
  const [deleteError, setDeleteError] = useState(null);

  const showNotification = (message, type = 'success') => {
    setToast({ type, message });
    setTimeout(() => {
      setToast(null);
    }, 5000);
  };

  // Fetch full settings from backend
  const loadSettingsData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await settingsApi.getSettings();
      if (res?.success && res.settings) {
        const { profile: p, preferences: pref, notifications: notif, privacy: priv, security: sec } = res.settings;

        if (p) {
          const profileData = {
            fullName: p.fullName || authUser?.fullName || '',
            username: p.username || authUser?.username || '',
            email: p.email || authUser?.email || '',
            role: p.role || authUser?.role || 'student',
            interest: p.interest || authUser?.interest || 'Indian History',
            bio: p.bio || authUser?.bio || '',
            location: p.location || authUser?.location || '',
            profileImage: p.profileImage || authUser?.profileImage || '',
            xp: p.xp ?? authUser?.xp ?? 0,
            learningStreak: p.learningStreak ?? authUser?.learningStreak ?? 0,
          };
          setProfile(profileData);
          setOriginalProfile(profileData);
        }

        if (pref) {
          setSelectedTheme(pref.themePreference || themePreference || 'dark');
          setSelectedLanguage(pref.preferredLanguage || language || 'en');
        }

        if (notif) {
          setNotifications(notif);
        }

        if (priv) {
          setPrivacy(priv);
        }

        if (sec) {
          setSecurityInfo(sec);
        }
      }
    } catch (err) {
      console.error('[Settings] Error loading user settings:', err);
      showNotification(
        isHindi
          ? 'सेटिंग्स लोड करने में विफल। पुनः प्रयास करें।'
          : 'Failed to load user settings. Please refresh.',
        'error'
      );
    } finally {
      setLoading(false);
    }
  }, [authUser, isHindi, language, themePreference]);

  useEffect(() => {
    loadSettingsData();
  }, [loadSettingsData]);

  // Keep theme & language in sync with contexts
  useEffect(() => {
    if (themePreference) setSelectedTheme(themePreference);
  }, [themePreference]);

  useEffect(() => {
    if (language) setSelectedLanguage(language);
  }, [language]);

  // ----------------------------------------------------
  // SECTION 1: PROFILE ACTIONS
  // ----------------------------------------------------
  const handleProfileChange = (field, value) => {
    setProfile((prev) => ({ ...prev, [field]: value }));
  };

  const handleResetProfile = () => {
    setProfile(originalProfile);
    showNotification(isHindi ? 'परिवर्तन रीसेट किए गए।' : 'Profile changes cancelled.', 'success');
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    if (!profile.fullName || profile.fullName.trim().length < 3) {
      showNotification(
        isHindi ? 'पूरा नाम कम से कम 3 वर्णों का होना चाहिए।' : 'Full Name must be at least 3 characters long.',
        'error'
      );
      return;
    }
    if (!profile.username || profile.username.trim().length < 3) {
      showNotification(
        isHindi ? 'यूज़रनेम कम से कम 3 वर्णों का होना चाहिए।' : 'Username must be at least 3 characters long.',
        'error'
      );
      return;
    }

    setSavingSection('profile');
    try {
      const res = await settingsApi.updateProfile({
        fullName: profile.fullName.trim(),
        username: profile.username.trim().toLowerCase(),
        bio: profile.bio.trim(),
        location: profile.location.trim(),
        interest: profile.interest,
      });

      if (res?.success) {
        if (res.user) {
          updateUser(res.user);
          setProfile((prev) => ({ ...prev, ...res.user }));
          setOriginalProfile((prev) => ({ ...prev, ...res.user }));
        }
        showNotification(
          isHindi ? 'प्रोफ़ाइल सफलतापूर्वक अपडेट हो गई!' : 'Profile settings successfully updated!'
        );
      } else {
        throw new Error(res?.message || 'Failed to update profile');
      }
    } catch (err) {
      showNotification(err.message || 'Error updating profile', 'error');
    } finally {
      setSavingSection(null);
    }
  };

  const handlePhotoUploadClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.match(/^image\/(jpeg|png|webp|gif)$/i)) {
      showNotification(
        isHindi ? 'कृपया JPG, PNG, या WEBP प्रारूप की छवि चुनें।' : 'Please choose a JPG, PNG, or WEBP image file.',
        'error'
      );
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      showNotification(
        isHindi ? 'फ़ाइल का आकार 5MB से कम होना चाहिए।' : 'Image size must be less than 5 MB.',
        'error'
      );
      return;
    }

    setUploadingPhoto(true);
    try {
      const res = await profileApi.uploadPhoto(file);
      if (res?.user) {
        updateUser(res.user);
        setProfile((prev) => ({
          ...prev,
          profileImage: res.user.profileImage || res.user.profilePhoto || prev.profileImage,
        }));
        showNotification(
          isHindi ? 'प्रोफ़ाइल फ़ोटो सफलतापूर्वक अपडेट की गई!' : 'Profile photo successfully updated everywhere!'
        );
      } else {
        throw new Error(res?.message || 'Upload failed');
      }
    } catch (err) {
      showNotification(err.message || 'Failed to upload photo', 'error');
    } finally {
      setUploadingPhoto(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleRemovePhoto = async () => {
    setUploadingPhoto(true);
    try {
      const res = await profileApi.removePhoto();
      if (res?.user) {
        updateUser(res.user);
        setProfile((prev) => ({ ...prev, profileImage: '' }));
        showNotification(
          isHindi ? 'प्रोफ़ाइल फ़ोटो हटा दी गई।' : 'Profile photo removed successfully.'
        );
      }
    } catch (err) {
      showNotification(err.message || 'Failed to remove photo', 'error');
    } finally {
      setUploadingPhoto(false);
    }
  };

  // ----------------------------------------------------
  // SECTION 2: APPEARANCE ACTIONS
  // ----------------------------------------------------
  const handleSelectTheme = async (themeKey) => {
    setSelectedTheme(themeKey);
    setThemePreference(themeKey);

    try {
      await settingsApi.updatePreferences({ themePreference: themeKey });
      showNotification(
        isHindi
          ? `थीम बदलकर ${themeKey === 'dark' ? 'डार्क नेवी' : themeKey === 'light' ? 'लाइट' : 'सिस्टम'} कर दी गई!`
          : `Appearance theme changed to ${themeKey === 'dark' ? 'Dark Navy' : themeKey === 'light' ? 'Temple Light' : 'System Default'}!`
      );
    } catch (err) {
      console.warn('[Settings] Error saving theme preference:', err.message);
    }
  };

  // ----------------------------------------------------
  // SECTION 3: LANGUAGE ACTIONS
  // ----------------------------------------------------
  const handleSelectLanguage = async (langKey) => {
    setSelectedLanguage(langKey);
    setLanguage(langKey);

    try {
      await settingsApi.updatePreferences({ preferredLanguage: langKey });
      showNotification(
        langKey === 'hi'
          ? 'भारतवर्ष की भाषा सफलतापूर्वक हिन्दी में बदल दी गई!'
          : 'BharatVerse language switched to English everywhere!'
      );
    } catch (err) {
      console.warn('[Settings] Error saving language preference:', err.message);
    }
  };

  // ----------------------------------------------------
  // SECTION 4: NOTIFICATIONS ACTIONS
  // ----------------------------------------------------
  const handleToggleNotification = async (key) => {
    const nextVal = !notifications[key];

    // If enabling browser notifications, request permission
    if (key === 'browserNotifications' && nextVal && typeof window !== 'undefined' && 'Notification' in window) {
      try {
        const permission = await Notification.requestPermission();
        if (permission !== 'granted') {
          showNotification(
            isHindi
              ? 'ब्राउज़र सूचना अनुमति अस्वीकार कर दी गई।'
              : 'Browser notifications permission was not granted by browser settings.',
            'error'
          );
          return;
        }
      } catch {
        // Continue
      }
    }

    const updated = { ...notifications, [key]: nextVal };
    setNotifications(updated);

    try {
      await settingsApi.updateNotifications(updated);
      showNotification(
        isHindi ? 'सूचना प्राथमिकताएं सहेज ली गईं!' : 'Notification preferences saved!'
      );
    } catch (err) {
      showNotification(err.message || 'Failed to save notifications', 'error');
    }
  };

  // ----------------------------------------------------
  // SECTION 5: PRIVACY & SECURITY ACTIONS
  // ----------------------------------------------------
  const handleTogglePrivacy = async (key, value) => {
    const updated = { ...privacy, [key]: value !== undefined ? value : !privacy[key] };
    setPrivacy(updated);

    try {
      await settingsApi.updatePrivacy(updated);
      showNotification(isHindi ? 'गोपनीयता सेटिंग्स सहेजी गईं!' : 'Privacy settings updated!');
    } catch (err) {
      showNotification(err.message || 'Failed to update privacy settings', 'error');
    }
  };

  // Password Strength Calculator
  const getPasswordStrength = (pass) => {
    let score = 0;
    if (!pass) return { score: 0, label: '', color: 'bg-slate-700' };
    if (pass.length >= 8) score += 1;
    if (/[a-z]/.test(pass) && /[A-Z]/.test(pass)) score += 1;
    if (/\d/.test(pass)) score += 1;
    if (/[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(pass)) score += 1;

    switch (score) {
      case 1:
        return { score: 25, label: isHindi ? 'कमजोर' : 'Weak', color: 'bg-red-500' };
      case 2:
        return { score: 50, label: isHindi ? 'साधारण' : 'Fair', color: 'bg-amber-500' };
      case 3:
        return { score: 75, label: isHindi ? 'मजबूत' : 'Good', color: 'bg-sky-500' };
      case 4:
        return { score: 100, label: isHindi ? 'उत्कृष्ट' : 'Strong', color: 'bg-emerald-500' };
      default:
        return { score: 15, label: isHindi ? 'बहुत कमजोर' : 'Very Weak', color: 'bg-red-600' };
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    if (!passwordForm.currentPassword) {
      showNotification(
        isHindi ? 'कृपया अपना वर्तमान पासवर्ड दर्ज करें।' : 'Please enter your current password.',
        'error'
      );
      return;
    }
    if (passwordForm.newPassword.length < 8) {
      showNotification(
        isHindi
          ? 'नया पासवर्ड कम से कम 8 वर्णों का होना चाहिए।'
          : 'New password must be at least 8 characters long.',
        'error'
      );
      return;
    }
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      showNotification(
        isHindi ? 'नया पासवर्ड और पुष्टि पासवर्ड मेल नहीं खाते।' : 'New password and confirmation do not match.',
        'error'
      );
      return;
    }

    setSavingSection('password');
    try {
      const res = await settingsApi.changePassword({
        currentPassword: passwordForm.currentPassword,
        newPassword: passwordForm.newPassword,
      });

      if (res?.success) {
        setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
        showNotification(
          isHindi ? 'पासवर्ड सफलतापूर्वक बदल दिया गया है!' : 'Password successfully changed and secured!'
        );
      } else {
        throw new Error(res?.message || 'Password update failed');
      }
    } catch (err) {
      showNotification(err.message || 'Failed to update password', 'error');
    } finally {
      setSavingSection(null);
    }
  };

  const handleLogoutAllSessions = async () => {
    setSavingSection('session');
    try {
      await settingsApi.logoutAllSessions();
      setShowLogoutModal(false);
      showNotification(
        isHindi
          ? 'अन्य सभी डिवाइस से सफलतापूर्वक लॉग आउट कर दिया गया है।'
          : 'Successfully terminated and logged out of all other active sessions.'
      );
    } catch (err) {
      showNotification(err.message || 'Failed to terminate sessions', 'error');
    } finally {
      setSavingSection(null);
    }
  };

  // ----------------------------------------------------
  // SECTION 6: DATA & ACCOUNT MANAGEMENT
  // ----------------------------------------------------
  const handleExportData = async (type = 'full', format = 'json') => {
    setSavingSection(`export_${type}_${format}`);
    try {
      const res = await settingsApi.exportData(type, format);
      if (res?.success) {
        showNotification(
          isHindi
            ? `फ़ाइल ${res.filename} सफलतापूर्वक डाउनलोड हो गई!`
            : `Data export ${res.filename} generated and downloaded!`
        );
      }
    } catch (err) {
      showNotification(err.message || 'Failed to export data', 'error');
    } finally {
      setSavingSection(null);
    }
  };

  const handleDeleteAccountSubmit = async (e) => {
    e.preventDefault();
    setDeleteError(null);

    if (deleteConfirmationText.trim().toUpperCase() !== 'DELETE') {
      setDeleteError(
        isHindi
          ? 'कृपया पुष्टि करने के लिए ठीक "DELETE" टाइप करें।'
          : 'Please type the exact word "DELETE" to confirm.'
      );
      return;
    }

    if (!deletePassword) {
      setDeleteError(
        isHindi ? 'कृपया खाता हटाने के लिए अपना पासवर्ड दर्ज करें।' : 'Please enter your password to confirm deletion.'
      );
      return;
    }

    setSavingSection('delete');
    try {
      const res = await settingsApi.deleteAccount({
        password: deletePassword,
        confirmationText: deleteConfirmationText.trim().toUpperCase(),
      });

      if (res?.success) {
        showNotification(
          isHindi ? 'आपका खाता सफलतापूर्वक हटा दिया गया है।' : 'Your BharatVerse account has been deleted.',
          'success'
        );
        logout();
        navigate('/');
      } else {
        throw new Error(res?.message || 'Deletion failed');
      }
    } catch (err) {
      setDeleteError(err.message || 'Failed to delete account');
    } finally {
      setSavingSection(null);
    }
  };

  // Navigation Tabs Configuration
  const TABS = [
    { id: 'profile', label: isHindi ? 'प्रोफ़ाइल सेटिंग्स' : 'Profile Settings', icon: User },
    { id: 'appearance', label: isHindi ? 'थीम व दृश्यता' : 'Appearance', icon: SunMoon },
    { id: 'language', label: isHindi ? 'भाषा चयन' : 'Language', icon: Languages },
    { id: 'notifications', label: isHindi ? 'अधिसूचनाएं' : 'Notifications', icon: Bell },
    { id: 'security', label: isHindi ? 'सुरक्षा एवं गोपनीयता' : 'Privacy & Security', icon: Shield },
    { id: 'data', label: isHindi ? 'डेटा व खाता प्रबंधन' : 'Data & Account', icon: Database },
  ];

  return (
    <div className="min-h-screen bg-[#070B14] text-slate-100 flex flex-col font-sans selection:bg-amber-500/30 selection:text-amber-300">
      {/* 1. Dashboard Navbar */}
      <DashboardNavbar
        user={authUser || profile}
        onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
      />

      {/* 2. Main Workspace Layout */}
      <div className="flex-1 flex w-full relative">
        <DashboardSidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        {/* Scrollable Main Content */}
        <main className="flex-1 min-w-0 w-full p-4 sm:p-6 lg:p-8 overflow-y-auto overflow-x-hidden">
          <div className="max-w-6xl mx-auto space-y-6">

            {/* Header Title & Subtitle */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800/80 pb-5">
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold tracking-wide uppercase bg-amber-500/10 border border-amber-500/30 text-amber-400">
                    {isHindi ? 'नियंत्रण कक्ष' : 'Preferences'}
                  </span>
                  <span className="text-xs text-slate-400">
                    {isHindi ? 'भारतवर्ष खाता प्रबंधन' : 'BharatVerse Account Management'}
                  </span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white mt-1.5 flex items-center gap-3">
                  <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-amber-500 bg-clip-text text-transparent">
                    {isHindi ? 'खाता सेटिंग्स एवं प्राथमिकताएं' : 'ACCOUNT SETTINGS & PREFERENCES'}
                  </span>
                </h1>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">
                  {isHindi
                    ? 'अपनी प्रोफ़ाइल, सुरक्षा प्रोटोकॉल, थीम, भाषा एवं अधिसूचना प्राथमिकताओं को प्रबंधित करें।'
                    : 'Manage your heritage profile, security credentials, appearance, language, and notification alerts.'}
                </p>
              </div>

              {/* Quick Profile Summary Badge */}
              <div className="flex items-center gap-3 bg-slate-900/80 border border-slate-800 rounded-2xl px-4 py-2.5 backdrop-blur-md self-start sm:self-auto shrink-0 shadow-sm">
                <img
                  src={getProfileImageUrl(profile.profileImage)}
                  alt={profile.fullName || 'User Avatar'}
                  className="w-9 h-9 rounded-xl object-cover border border-amber-500/40 shadow-inner"
                />
                <div className="text-left">
                  <div className="text-xs font-semibold text-white flex items-center gap-1.5">
                    <span>{profile.fullName || 'Explorer'}</span>
                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-400 border border-amber-500/30 font-mono">
                      @{profile.username || 'user'}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-400 flex items-center gap-2 mt-0.5">
                    <span className="flex items-center gap-1 text-amber-400/90 font-medium">
                      <Sparkles className="w-3 h-3" /> {profile.xp || 0} XP
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1 text-amber-500">
                      <Flame className="w-3 h-3 text-orange-400" /> {profile.learningStreak || 0} {isHindi ? 'दिन' : 'days'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Notification Banner / Toast */}
            {toast && (
              <div
                className={`p-4 rounded-2xl border text-xs sm:text-sm flex items-center justify-between gap-3 transition-all animate-fadeIn ${
                  toast.type === 'success'
                    ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-200'
                    : 'bg-red-950/60 border-red-500/40 text-red-200'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  {toast.type === 'success' ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
                  )}
                  <span className="font-medium">{toast.message}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setToast(null)}
                  className="p-1 hover:bg-white/10 rounded-lg text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* Two-Column Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              
              {/* Left Column: Navigation Sidebar */}
              <div className="lg:col-span-4 space-y-4">
                <div className="bg-slate-900/70 backdrop-blur-md border border-slate-800/90 rounded-2xl p-3 shadow-lg">
                  <div className="px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-800/60 mb-2">
                    {isHindi ? 'सेटिंग्स श्रेणियाँ' : 'Settings Categories'}
                  </div>
                  <nav className="space-y-1.5" aria-label="Settings Navigation">
                    {TABS.map((tab) => {
                      const Icon = tab.icon;
                      const isActive = activeTab === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setActiveTab(tab.id)}
                          className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                            isActive
                              ? 'bg-gradient-to-r from-amber-500/20 to-amber-500/5 text-amber-300 border border-amber-500/40 shadow-sm'
                              : 'text-slate-300 hover:text-white hover:bg-slate-800/60 border border-transparent'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <Icon className={`w-4 h-4 ${isActive ? 'text-amber-400' : 'text-slate-400'}`} />
                            <span>{tab.label}</span>
                          </div>
                          <ChevronRight
                            className={`w-4 h-4 transition-transform ${
                              isActive ? 'text-amber-400 translate-x-0.5' : 'text-slate-600'
                            }`}
                          />
                        </button>
                      );
                    })}
                  </nav>
                </div>

                {/* Helpful Account Badge / Heritage Motto */}
                <div className="bg-gradient-to-br from-amber-500/10 via-slate-900/60 to-slate-950/80 border border-amber-500/20 rounded-2xl p-4 text-xs text-slate-300 space-y-2 backdrop-blur-md shadow-sm">
                  <div className="flex items-center gap-2 text-amber-400 font-semibold">
                    <Award className="w-4 h-4" />
                    <span>{isHindi ? 'विद्या धर्मेण शोभते' : 'Knowledge Adorns Heritage'}</span>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-relaxed">
                    {isHindi
                      ? 'भारतवर्ष आपके डेटा, अध्ययन प्रगति एवं गोपनीयता की अखंडता बनाए रखने के लिए प्रतिबद्ध है।'
                      : 'BharatVerse strictly preserves your verified learning milestones, security hashes, and personalized exploration preferences.'}
                  </p>
                </div>
              </div>

              {/* Right Column: Active Tab Content Panel */}
              <div className="lg:col-span-8 space-y-6">

                {/* ==================================================== */}
                {/* 1. PROFILE SETTINGS TAB */}
                {/* ==================================================== */}
                {activeTab === 'profile' && (
                  <div className="bg-slate-900/70 backdrop-blur-md border border-slate-800/90 rounded-2xl p-5 sm:p-6 shadow-xl space-y-6">
                    <div className="border-b border-slate-800/80 pb-4">
                      <h2 className="text-lg font-bold text-white flex items-center gap-2">
                        <User className="w-5 h-5 text-amber-400" />
                        <span>{isHindi ? 'व्यक्तिगत प्रोफ़ाइल सेटिंग्स' : 'Personal Profile Settings'}</span>
                      </h2>
                      <p className="text-xs text-slate-400 mt-1">
                        {isHindi
                          ? 'अपनी व्यक्तिगत जानकारी, सार्वजनिक बायो एवं रुचि के ऐतिहासिक क्षेत्र अपडेट करें।'
                          : 'Update your display details, public biography, and primary historical interests.'}
                      </p>
                    </div>

                    {/* Profile Photo Upload Section */}
                    <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800/90 flex flex-col sm:flex-row items-center gap-5">
                      <div className="relative group shrink-0">
                        <img
                          src={getProfileImageUrl(profile.profileImage)}
                          alt={profile.fullName || 'User Avatar'}
                          className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover border-2 border-amber-500/40 shadow-lg group-hover:border-amber-400 transition-colors"
                        />
                        <button
                          type="button"
                          onClick={handlePhotoUploadClick}
                          disabled={uploadingPhoto}
                          className="absolute inset-0 bg-black/60 rounded-2xl opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center text-white transition-opacity cursor-pointer backdrop-blur-xs"
                          title="Change Profile Photo"
                        >
                          {uploadingPhoto ? (
                            <Loader2 className="w-5 h-5 animate-spin text-amber-400" />
                          ) : (
                            <>
                              <Camera className="w-5 h-5 text-amber-400" />
                              <span className="text-[10px] font-semibold mt-1">
                                {isHindi ? 'बदलें' : 'Change'}
                              </span>
                            </>
                          )}
                        </button>
                      </div>

                      <div className="flex-1 text-center sm:text-left space-y-2">
                        <h3 className="text-sm font-semibold text-white">
                          {isHindi ? 'प्रोफ़ाइल फ़ोटो' : 'Profile Avatar'}
                        </h3>
                        <p className="text-xs text-slate-400">
                          {isHindi
                            ? 'JPG, PNG, या WEBP प्रारूप समर्थित हैं (अधिकतम 5 MB)। यह सभी पृष्ठों पर दिखाई देगी।'
                            : 'Supports JPG, PNG, or WEBP (Max 5 MB). Synced dynamically across all BharatVerse pages.'}
                        </p>
                        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-1">
                          <input
                            type="file"
                            ref={fileInputRef}
                            onChange={handleFileChange}
                            accept="image/jpeg,image/png,image/webp"
                            className="hidden"
                          />
                          <button
                            type="button"
                            onClick={handlePhotoUploadClick}
                            disabled={uploadingPhoto}
                            className="px-3.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                          >
                            {uploadingPhoto ? (
                              <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            ) : (
                              <Camera className="w-3.5 h-3.5" />
                            )}
                            <span>{isHindi ? 'फ़ोटो अपलोड करें' : 'Upload Photo'}</span>
                          </button>
                          {profile.profileImage && (
                            <button
                              type="button"
                              onClick={handleRemovePhoto}
                              disabled={uploadingPhoto}
                              className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-red-950/60 border border-slate-700 hover:border-red-500/40 text-slate-300 hover:text-red-300 text-xs font-medium transition-colors cursor-pointer disabled:opacity-50"
                            >
                              {isHindi ? 'हटाएं' : 'Remove'}
                            </button>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Profile Edit Form */}
                    <form onSubmit={handleSaveProfile} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Full Name */}
                        <div>
                          <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                            {isHindi ? 'पूरा नाम' : 'Full Name'} <span className="text-amber-400">*</span>
                          </label>
                          <input
                            type="text"
                            value={profile.fullName}
                            onChange={(e) => handleProfileChange('fullName', e.target.value)}
                            placeholder="e.g. Aryabhata Sharma"
                            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/70 border border-slate-800 focus:border-amber-500/80 focus:ring-1 focus:ring-amber-500/50 text-xs sm:text-sm text-white placeholder-slate-500 transition-colors"
                            required
                          />
                        </div>

                        {/* Username */}
                        <div>
                          <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                            {isHindi ? 'यूज़रनेम' : 'Username'} <span className="text-amber-400">*</span>
                          </label>
                          <div className="relative">
                            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 text-xs font-mono">
                              @
                            </span>
                            <input
                              type="text"
                              value={profile.username}
                              onChange={(e) => handleProfileChange('username', e.target.value)}
                              placeholder="scholar_explorer"
                              className="w-full pl-8 pr-3.5 py-2.5 rounded-xl bg-slate-950/70 border border-slate-800 focus:border-amber-500/80 focus:ring-1 focus:ring-amber-500/50 text-xs sm:text-sm text-white placeholder-slate-500 font-mono transition-colors"
                              required
                            />
                          </div>
                        </div>

                        {/* Email Address (Read-Only) */}
                        <div>
                          <label className="block text-xs font-semibold text-slate-300 mb-1.5 flex items-center justify-between">
                            <span>{isHindi ? 'ईमेल पता' : 'Email Address'}</span>
                            <span className="text-[10px] text-amber-400/90 flex items-center gap-1 font-normal">
                              <Lock className="w-3 h-3" /> {isHindi ? 'परिवर्तन अप्राप्य' : 'Read-Only'}
                            </span>
                          </label>
                          <input
                            type="email"
                            value={profile.email}
                            readOnly
                            disabled
                            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/40 border border-slate-800/60 text-xs sm:text-sm text-slate-400 cursor-not-allowed"
                          />
                        </div>

                        {/* Student Role Information */}
                        <div>
                          <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                            {isHindi ? 'अध्येता भूमिका / रैंक' : 'Heritage Role & Status'}
                          </label>
                          <div className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/40 border border-slate-800/60 text-xs sm:text-sm text-amber-300 flex items-center justify-between font-medium">
                            <span className="capitalize">{profile.role || 'Scholar Explorer'}</span>
                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/30">
                              {isHindi ? 'सत्यापित' : 'Active Learner'}
                            </span>
                          </div>
                        </div>

                        {/* Geographical Location */}
                        <div>
                          <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                            {isHindi ? 'भौगोलिक स्थान' : 'Geographical Location'}
                          </label>
                          <input
                            type="text"
                            value={profile.location}
                            onChange={(e) => handleProfileChange('location', e.target.value)}
                            placeholder={isHindi ? 'उदा. नई दिल्ली, भारत' : 'e.g. New Delhi, India'}
                            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/70 border border-slate-800 focus:border-amber-500/80 focus:ring-1 focus:ring-amber-500/50 text-xs sm:text-sm text-white placeholder-slate-500 transition-colors"
                          />
                        </div>

                        {/* Primary Heritage Interest */}
                        <div>
                          <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                            {isHindi ? 'प्राथमिक धरोहर रुचि' : 'Primary Heritage Interest'}
                          </label>
                          <select
                            value={profile.interest}
                            onChange={(e) => handleProfileChange('interest', e.target.value)}
                            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/70 border border-slate-800 focus:border-amber-500/80 focus:ring-1 focus:ring-amber-500/50 text-xs sm:text-sm text-white transition-colors cursor-pointer"
                          >
                            {INTEREST_OPTIONS.map((opt) => (
                              <option key={opt} value={opt} className="bg-slate-900 text-white">
                                {opt}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {/* Bio */}
                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <label className="block text-xs font-semibold text-slate-300">
                            {isHindi ? 'व्यक्तिगत परिचय (बायो)' : 'Personal Biography'}
                          </label>
                          <span
                            className={`text-[11px] font-mono ${
                              profile.bio.length > 280 ? 'text-amber-400 font-bold' : 'text-slate-500'
                            }`}
                          >
                            {profile.bio.length}/300
                          </span>
                        </div>
                        <textarea
                          rows={3}
                          maxLength={300}
                          value={profile.bio}
                          onChange={(e) => handleProfileChange('bio', e.target.value)}
                          placeholder={
                            isHindi
                              ? 'अन्य अध्येताओं को अपनी ऐतिहासिक रुचियों और अनुसंधान के बारे में बताएं...'
                              : 'Share your historical passions, favorite monuments, or research areas with other explorers...'
                          }
                          className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/70 border border-slate-800 focus:border-amber-500/80 focus:ring-1 focus:ring-amber-500/50 text-xs sm:text-sm text-white placeholder-slate-500 resize-none transition-colors"
                        />
                      </div>

                      {/* Form Action Buttons */}
                      <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800/80">
                        <button
                          type="button"
                          onClick={handleResetProfile}
                          disabled={savingSection === 'profile'}
                          className="px-4 py-2 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 text-xs sm:text-sm font-semibold text-slate-300 hover:text-white transition-colors cursor-pointer disabled:opacity-50"
                        >
                          {isHindi ? 'रद्द करें' : 'Cancel'}
                        </button>
                        <button
                          type="submit"
                          disabled={savingSection === 'profile'}
                          className="px-5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 text-xs sm:text-sm font-bold shadow-md shadow-amber-500/20 flex items-center gap-2 transition-all cursor-pointer disabled:opacity-50"
                        >
                          {savingSection === 'profile' ? (
                            <>
                              <Loader2 className="w-4 h-4 animate-spin" />
                              <span>{isHindi ? 'सहेजा जा रहा है...' : 'Saving Changes...'}</span>
                            </>
                          ) : (
                            <>
                              <Save className="w-4 h-4" />
                              <span>{isHindi ? 'परिवर्तन सहेजें' : 'Save Changes'}</span>
                            </>
                          )}
                        </button>
                      </div>
                    </form>
                  </div>
                )}

                {/* ==================================================== */}
                {/* 2. APPEARANCE SETTINGS TAB */}
                {/* ==================================================== */}
                {activeTab === 'appearance' && (
                  <div className="bg-slate-900/70 backdrop-blur-md border border-slate-800/90 rounded-2xl p-5 sm:p-6 shadow-xl space-y-6">
                    <div className="border-b border-slate-800/80 pb-4">
                      <h2 className="text-lg font-bold text-white flex items-center gap-2">
                        <SunMoon className="w-5 h-5 text-amber-400" />
                        <span>{isHindi ? 'दृश्य थीम प्राथमिकताएं' : 'Appearance & Visual Theme'}</span>
                      </h2>
                      <p className="text-xs text-slate-400 mt-1">
                        {isHindi
                          ? 'भारतवर्ष के लिए अपनी पसंदीदा थीम चुनें। यह प्राथमिकता आपके खाते में सहेजी जाएगी।'
                          : 'Choose your visual experience across BharatVerse. Persisted across browser sessions and MongoDB.'}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {/* Dark Mode Card */}
                      <button
                        type="button"
                        onClick={() => handleSelectTheme('dark')}
                        className={`text-left p-4 rounded-2xl border transition-all cursor-pointer relative overflow-hidden flex flex-col justify-between ${
                          selectedTheme === 'dark'
                            ? 'bg-slate-950/90 border-amber-500/80 shadow-lg shadow-amber-500/10'
                            : 'bg-slate-950/40 border-slate-800/80 hover:border-slate-700'
                        }`}
                      >
                        <div>
                          <div className="h-20 w-full rounded-xl bg-[#070B14] border border-amber-500/30 p-2.5 flex flex-col justify-between mb-3 shadow-inner">
                            <div className="flex items-center justify-between">
                              <div className="w-12 h-2 rounded bg-amber-400/80"></div>
                              <div className="w-3 h-3 rounded-full bg-amber-400/80"></div>
                            </div>
                            <div className="space-y-1">
                              <div className="w-full h-1.5 rounded bg-slate-800"></div>
                              <div className="w-3/4 h-1.5 rounded bg-slate-800"></div>
                            </div>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-xs sm:text-sm font-bold text-white">
                              {isHindi ? 'डार्क नेवी (डिफ़ॉल्ट)' : 'Dark Navy (Default)'}
                            </span>
                            {selectedTheme === 'dark' && (
                              <Check className="w-4 h-4 text-amber-400 shrink-0" />
                            )}
                          </div>
                          <p className="text-[11px] text-slate-400 mt-1">
                            {isHindi
                              ? 'शास्त्रीय रात्रि मोड, स्वर्ण हाइलाइट्स के साथ।'
                              : 'Heritage dark palette with golden royal highlights.'}
                          </p>
                        </div>
                      </button>

                      {/* Light Mode Card */}
                      <button
                        type="button"
                        onClick={() => handleSelectTheme('light')}
                        className={`text-left p-4 rounded-2xl border transition-all cursor-pointer relative overflow-hidden flex flex-col justify-between ${
                          selectedTheme === 'light'
                            ? 'bg-slate-950/90 border-amber-500/80 shadow-lg shadow-amber-500/10'
                            : 'bg-slate-950/40 border-slate-800/80 hover:border-slate-700'
                        }`}
                      >
                        <div>
                          <div className="h-20 w-full rounded-xl bg-slate-100 border border-amber-500/30 p-2.5 flex flex-col justify-between mb-3 shadow-inner">
                            <div className="flex items-center justify-between">
                              <div className="w-12 h-2 rounded bg-amber-600"></div>
                              <div className="w-3 h-3 rounded-full bg-amber-600"></div>
                            </div>
                            <div className="space-y-1">
                              <div className="w-full h-1.5 rounded bg-slate-300"></div>
                              <div className="w-3/4 h-1.5 rounded bg-slate-300"></div>
                            </div>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-xs sm:text-sm font-bold text-white">
                              {isHindi ? 'टेम्पल डेलाइट (लाइट)' : 'Temple Daylight (Light)'}
                            </span>
                            {selectedTheme === 'light' && (
                              <Check className="w-4 h-4 text-amber-400 shrink-0" />
                            )}
                          </div>
                          <p className="text-[11px] text-slate-400 mt-1">
                            {isHindi
                              ? 'उज्ज्वल दिन का दृश्य, स्पष्ट पठन अनुभव हेतु।'
                              : 'Clean sunlit stone palette optimized for day reading.'}
                          </p>
                        </div>
                      </button>

                      {/* System Default Card */}
                      <button
                        type="button"
                        onClick={() => handleSelectTheme('system')}
                        className={`text-left p-4 rounded-2xl border transition-all cursor-pointer relative overflow-hidden flex flex-col justify-between ${
                          selectedTheme === 'system'
                            ? 'bg-slate-950/90 border-amber-500/80 shadow-lg shadow-amber-500/10'
                            : 'bg-slate-950/40 border-slate-800/80 hover:border-slate-700'
                        }`}
                      >
                        <div>
                          <div className="h-20 w-full rounded-xl bg-gradient-to-r from-[#070B14] via-slate-700 to-slate-200 border border-amber-500/30 p-2.5 flex flex-col justify-between mb-3 shadow-inner">
                            <div className="flex items-center justify-between">
                              <div className="w-12 h-2 rounded bg-amber-400"></div>
                              <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                            </div>
                            <div className="space-y-1">
                              <div className="w-full h-1.5 rounded bg-slate-600"></div>
                              <div className="w-3/4 h-1.5 rounded bg-slate-600"></div>
                            </div>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-xs sm:text-sm font-bold text-white">
                              {isHindi ? 'सिस्टम डिफ़ॉल्ट' : 'System Default'}
                            </span>
                            {selectedTheme === 'system' && (
                              <Check className="w-4 h-4 text-amber-400 shrink-0" />
                            )}
                          </div>
                          <p className="text-[11px] text-slate-400 mt-1">
                            {isHindi
                              ? 'आपके ऑपरेटिंग सिस्टम की लाइट/डार्क सेटिंग के अनुसार स्वतः सिंक।'
                              : 'Automatically synchronizes with your OS appearance settings.'}
                          </p>
                        </div>
                      </button>
                    </div>

                    <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-300 flex items-center gap-2">
                      <Sparkles className="w-4 h-4 shrink-0 text-amber-400" />
                      <span>
                        {isHindi
                          ? `वर्तमान में सक्रिय दृश्य थीम: ${theme === 'dark' ? 'डार्क नेवी' : 'लाइट'}`
                          : `Currently active resolved theme: ${theme === 'dark' ? 'Dark Navy' : 'Temple Light'}`}
                      </span>
                    </div>
                  </div>
                )}

                {/* ==================================================== */}
                {/* 3. LANGUAGE SETTINGS TAB */}
                {/* ==================================================== */}
                {activeTab === 'language' && (
                  <div className="bg-slate-900/70 backdrop-blur-md border border-slate-800/90 rounded-2xl p-5 sm:p-6 shadow-xl space-y-6">
                    <div className="border-b border-slate-800/80 pb-4">
                      <h2 className="text-lg font-bold text-white flex items-center gap-2">
                        <Languages className="w-5 h-5 text-amber-400" />
                        <span>{isHindi ? 'प्राथमिक भाषा चयन' : 'Language & Localization'}</span>
                      </h2>
                      <p className="text-xs text-slate-400 mt-1">
                        {isHindi
                          ? 'समग्र भारतवर्ष इंटरफ़ेस, ऐतिहासिक आख्यानों, एवं क्विज़ के लिए प्राथमिक भाषा चुनें।'
                          : 'Select your preferred language for historical narratives, monuments, and interface guidance.'}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* English Card */}
                      <button
                        type="button"
                        onClick={() => handleSelectLanguage('en')}
                        className={`text-left p-4 sm:p-5 rounded-2xl border transition-all cursor-pointer relative ${
                          selectedLanguage === 'en'
                            ? 'bg-slate-950/90 border-amber-500/80 shadow-lg shadow-amber-500/10'
                            : 'bg-slate-950/40 border-slate-800/80 hover:border-slate-700'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-base font-bold text-white flex items-center gap-2">
                            <span>English</span>
                            <span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/20 text-amber-400 border border-amber-500/30">
                              Global
                            </span>
                          </span>
                          {selectedLanguage === 'en' && (
                            <Check className="w-5 h-5 text-amber-400 shrink-0" />
                          )}
                        </div>
                        <p className="text-xs text-slate-400 leading-relaxed">
                          Complete historical curriculum, primary archaeological sources, quest storylines, and platform tutorials in international English.
                        </p>
                        <div className="mt-4 pt-3 border-t border-slate-800/60 font-serif italic text-xs text-amber-400/80">
                          &quot;Discover the magnificent ancient tapestry of Bharat.&quot;
                        </div>
                      </button>

                      {/* Hindi Card */}
                      <button
                        type="button"
                        onClick={() => handleSelectLanguage('hi')}
                        className={`text-left p-4 sm:p-5 rounded-2xl border transition-all cursor-pointer relative ${
                          selectedLanguage === 'hi'
                            ? 'bg-slate-950/90 border-amber-500/80 shadow-lg shadow-amber-500/10'
                            : 'bg-slate-950/40 border-slate-800/80 hover:border-slate-700'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-base font-bold text-white flex items-center gap-2">
                            <span>हिन्दी (Hindi)</span>
                            <span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/20 text-amber-400 border border-amber-500/30">
                              राजभाषा
                            </span>
                          </span>
                          {selectedLanguage === 'hi' && (
                            <Check className="w-5 h-5 text-amber-400 shrink-0" />
                          )}
                        </div>
                        <p className="text-xs text-slate-400 leading-relaxed">
                          सम्पूर्ण भारतीय इतिहास पाठ्यक्रम, स्मारक गाथाएं, क्विज़, चुनौतियाँ एवं समग्र अंतरापृष्ठ शुद्ध देवनागरी लिपि में।
                        </p>
                        <div className="mt-4 pt-3 border-t border-slate-800/60 font-serif italic text-xs text-amber-400/80">
                          &quot;भारत के गौरवशाली इतिहास एवं विरासत की पुनर्खोज करें।&quot;
                        </div>
                      </button>
                    </div>

                    <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 text-xs text-slate-400 flex items-center gap-2">
                      <Globe className="w-4 h-4 text-amber-400 shrink-0" />
                      <span>
                        {isHindi
                          ? 'भाषा परिवर्तन संपूर्ण वेबसाइट, संवाद संदेशों एवं सूचनाओं पर तुरंत लागू होता है।'
                          : 'Language switching applies instantaneously across all pages, modals, tooltips, and system notifications.'}
                      </span>
                    </div>
                  </div>
                )}

                {/* ==================================================== */}
                {/* 4. NOTIFICATIONS SETTINGS TAB */}
                {/* ==================================================== */}
                {activeTab === 'notifications' && (
                  <div className="bg-slate-900/70 backdrop-blur-md border border-slate-800/90 rounded-2xl p-5 sm:p-6 shadow-xl space-y-6">
                    <div className="border-b border-slate-800/80 pb-4">
                      <h2 className="text-lg font-bold text-white flex items-center gap-2">
                        <Bell className="w-5 h-5 text-amber-400" />
                        <span>{isHindi ? 'अधिसूचना एवं अलर्ट प्राथमिकताएं' : 'Notification Preferences'}</span>
                      </h2>
                      <p className="text-xs text-slate-400 mt-1">
                        {isHindi
                          ? 'चुनें कि आप किन गतिविधियों और मील के पत्थरों के लिए सूचनाएं प्राप्त करना चाहते हैं।'
                          : 'Configure which learning events, challenges, and heritage updates send you notifications.'}
                      </p>
                    </div>

                    <div className="space-y-3">
                      {[
                        {
                          key: 'learning',
                          title: isHindi ? 'दैनिक अध्ययन एवं स्ट्रीक अनुस्मारक' : 'Learning & Streak Reminders',
                          desc: isHindi
                            ? 'दैनिक अध्ययन स्ट्रीक बनाए रखने और नए पाठों के लिए सूचनाएं।'
                            : 'Daily streak retention nudges, chapter recommendations, and study reminders.',
                        },
                        {
                          key: 'quizUpdates',
                          title: isHindi ? 'प्रश्नोत्तरी एवं ज्ञान प्रतियोगिता अपडेट' : 'Quiz & Trivia Updates',
                          desc: isHindi
                            ? 'नए ऐतिहासिक क्विज़ और साप्ताहिक ज्ञान चुनौतियों की जानकारी प्राप्त करें।'
                            : 'Alerts when fresh historical trivia, chapter quizzes, or challenges unlock.',
                        },
                        {
                          key: 'quests',
                          title: isHindi ? 'ऐतिहासिक अभियान (क्वेस्ट) अलर्ट' : 'Historical Quest Alerts',
                          desc: isHindi
                            ? 'भारत क्वेस्ट अभियानों, नए अध्यायों और कथानक मील के पत्थरों की सूचना।'
                            : 'Notifications for new storyline unlocks, quest completions, and historical missions.',
                        },
                        {
                          key: 'games',
                          title: isHindi ? 'पारंपरिक भारतीय खेल सूचनाएं' : 'Traditional Games Notifications',
                          desc: isHindi
                            ? 'मोक्षपटम, पचीसी आदि खेलों की प्रतियोगिताओं और मैचों के अलर्ट।'
                            : 'Alerts for Moksha Patam, Pachisi, match invitations, and gaming leaderboards.',
                        },
                        {
                          key: 'achievements',
                          title: isHindi ? 'उपलब्धि एवं बैज अनलॉक अलर्ट' : 'Achievement & Trophy Unlocks',
                          desc: isHindi
                            ? 'नए ऐतिहासिक बैज, उपाधियाँ और उपलब्धियां अर्जित करने पर उत्सव सूचनाएं।'
                            : 'Celebratory popups when you unlock new heritage badges, titles, and trophies.',
                        },
                        {
                          key: 'email',
                          title: isHindi ? 'ईमेल सारांश एवं समाचार' : 'Email Digests & Heritage Updates',
                          desc: isHindi
                            ? 'साप्ताहिक प्रगति सारांश और महत्वपूर्ण सांस्कृतिक आयोजनों के ईमेल।'
                            : 'Periodic learning progress digests and major archaeological announcements.',
                        },
                        {
                          key: 'browserNotifications',
                          title: isHindi ? 'ब्राउज़र पुश सूचनाएं' : 'Browser Push Notifications',
                          desc: isHindi
                            ? 'सक्रिय रहने पर आपके डिवाइस या डेस्कटॉप स्क्रीन पर तुरंत अलर्ट।'
                            : 'Direct real-time desktop / device push alerts while interacting with BharatVerse.',
                        },
                      ].map((item) => (
                        <div
                          key={item.key}
                          className="flex items-center justify-between p-3.5 sm:p-4 rounded-xl bg-slate-950/60 border border-slate-800/80 hover:border-slate-700/80 transition-colors"
                        >
                          <div className="pr-4">
                            <h3 className="text-xs sm:text-sm font-semibold text-white">
                              {item.title}
                            </h3>
                            <p className="text-[11px] text-slate-400 mt-0.5">
                              {item.desc}
                            </p>
                          </div>

                          <label className="relative inline-flex items-center cursor-pointer shrink-0">
                            <input
                              type="checkbox"
                              checked={notifications[item.key] ?? false}
                              onChange={() => handleToggleNotification(item.key)}
                              className="sr-only peer"
                            />
                            <div className="w-11 h-6 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-amber-500"></div>
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* ==================================================== */}
                {/* 5. PRIVACY & SECURITY SETTINGS TAB */}
                {/* ==================================================== */}
                {activeTab === 'security' && (
                  <div className="space-y-6">
                    {/* Password Change Card */}
                    <div className="bg-slate-900/70 backdrop-blur-md border border-slate-800/90 rounded-2xl p-5 sm:p-6 shadow-xl space-y-6">
                      <div className="border-b border-slate-800/80 pb-4">
                        <h2 className="text-lg font-bold text-white flex items-center gap-2">
                          <KeyRound className="w-5 h-5 text-amber-400" />
                          <span>{isHindi ? 'पासवर्ड परिवर्तन एवं सुरक्षा' : 'Change Password & Security'}</span>
                        </h2>
                        <p className="text-xs text-slate-400 mt-1">
                          {isHindi
                            ? 'अपना पासवर्ड अद्यतन करें। पासवर्ड में न्यूनतम 8 वर्ण, अपरकेस, संख्या और विशेष वर्ण होने चाहिए।'
                            : 'Update your account access password. Bcrypt hashing ensures plain-text is never stored.'}
                        </p>
                      </div>

                      <form onSubmit={handlePasswordSubmit} className="space-y-4">
                        {/* Current Password */}
                        <div>
                          <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                            {isHindi ? 'वर्तमान पासवर्ड' : 'Current Password'} <span className="text-amber-400">*</span>
                          </label>
                          <div className="relative">
                            <input
                              type={showCurrentPassword ? 'text' : 'password'}
                              value={passwordForm.currentPassword}
                              onChange={(e) =>
                                setPasswordForm((p) => ({ ...p, currentPassword: e.target.value }))
                              }
                              placeholder="••••••••"
                              className="w-full pl-3.5 pr-10 py-2.5 rounded-xl bg-slate-950/70 border border-slate-800 focus:border-amber-500/80 focus:ring-1 focus:ring-amber-500/50 text-xs sm:text-sm text-white placeholder-slate-500 transition-colors font-mono"
                              required
                            />
                            <button
                              type="button"
                              onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors cursor-pointer"
                            >
                              {showCurrentPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </button>
                          </div>
                        </div>

                        {/* New Password */}
                        <div>
                          <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                            {isHindi ? 'नया पासवर्ड' : 'New Secure Password'} <span className="text-amber-400">*</span>
                          </label>
                          <div className="relative">
                            <input
                              type={showNewPassword ? 'text' : 'password'}
                              value={passwordForm.newPassword}
                              onChange={(e) =>
                                setPasswordForm((p) => ({ ...p, newPassword: e.target.value }))
                              }
                              placeholder="••••••••"
                              className="w-full pl-3.5 pr-10 py-2.5 rounded-xl bg-slate-950/70 border border-slate-800 focus:border-amber-500/80 focus:ring-1 focus:ring-amber-500/50 text-xs sm:text-sm text-white placeholder-slate-500 transition-colors font-mono"
                              required
                            />
                            <button
                              type="button"
                              onClick={() => setShowNewPassword(!showNewPassword)}
                              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors cursor-pointer"
                            >
                              {showNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </button>
                          </div>

                          {/* Password Strength Meter */}
                          {passwordForm.newPassword && (
                            <div className="mt-2 space-y-1.5">
                              <div className="flex items-center justify-between text-[11px]">
                                <span className="text-slate-400">{isHindi ? 'पासवर्ड शक्ति:' : 'Password Strength:'}</span>
                                <span className="font-semibold text-amber-400">
                                  {getPasswordStrength(passwordForm.newPassword).label}
                                </span>
                              </div>
                              <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                                <div
                                  className={`h-full transition-all duration-300 ${
                                    getPasswordStrength(passwordForm.newPassword).color
                                  }`}
                                  style={{
                                    width: `${getPasswordStrength(passwordForm.newPassword).score}%`,
                                  }}
                                ></div>
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Confirm Password */}
                        <div>
                          <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                            {isHindi ? 'नए पासवर्ड की पुष्टि करें' : 'Confirm New Password'} <span className="text-amber-400">*</span>
                          </label>
                          <div className="relative">
                            <input
                              type={showConfirmPassword ? 'text' : 'password'}
                              value={passwordForm.confirmPassword}
                              onChange={(e) =>
                                setPasswordForm((p) => ({ ...p, confirmPassword: e.target.value }))
                              }
                              placeholder="••••••••"
                              className="w-full pl-3.5 pr-10 py-2.5 rounded-xl bg-slate-950/70 border border-slate-800 focus:border-amber-500/80 focus:ring-1 focus:ring-amber-500/50 text-xs sm:text-sm text-white placeholder-slate-500 transition-colors font-mono"
                              required
                            />
                            <button
                              type="button"
                              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors cursor-pointer"
                            >
                              {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </button>
                          </div>
                          {passwordForm.newPassword &&
                            passwordForm.confirmPassword &&
                            passwordForm.newPassword !== passwordForm.confirmPassword && (
                              <p className="text-[11px] text-red-400 mt-1">
                                {isHindi ? 'पासवर्ड मेल नहीं खा रहे हैं।' : 'Passwords do not match.'}
                              </p>
                            )}
                        </div>

                        <div className="pt-2 flex justify-end">
                          <button
                            type="submit"
                            disabled={savingSection === 'password'}
                            className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs sm:text-sm font-bold shadow-md shadow-amber-500/20 flex items-center gap-2 transition-all cursor-pointer disabled:opacity-50"
                          >
                            {savingSection === 'password' ? (
                              <>
                                <Loader2 className="w-4 h-4 animate-spin" />
                                <span>{isHindi ? 'अपडेट हो रहा है...' : 'Updating Password...'}</span>
                              </>
                            ) : (
                              <>
                                <Lock className="w-4 h-4" />
                                <span>{isHindi ? 'पासवर्ड अपडेट करें' : 'Update Password'}</span>
                              </>
                            )}
                          </button>
                        </div>
                      </form>
                    </div>

                    {/* Two-Factor Authentication (Honest Status) */}
                    <div className="bg-slate-900/70 backdrop-blur-md border border-slate-800/90 rounded-2xl p-5 sm:p-6 shadow-xl space-y-4">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800/80 pb-4">
                        <div>
                          <h2 className="text-base font-bold text-white flex items-center gap-2">
                            <Shield className="w-5 h-5 text-amber-400" />
                            <span>{isHindi ? 'दो-चरणीय प्रमाणीकरण (2FA)' : 'Two-Factor Authentication (2FA)'}</span>
                          </h2>
                          <p className="text-xs text-slate-400 mt-0.5">
                            {isHindi
                              ? 'प्रमाणक ऐप्स (Google Authenticator, Authy) के साथ अतिरिक्त सुरक्षा स्तर।'
                              : 'Time-based OTP token layer for enhanced session protection.'}
                          </p>
                        </div>
                        <span className="self-start sm:self-auto px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide bg-slate-800 text-slate-400 border border-slate-700">
                          {isHindi ? 'संस्करण 2.4 में नियोजित' : 'Scheduled for v2.4'}
                        </span>
                      </div>

                      <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 text-xs text-slate-400 leading-relaxed">
                        <p>
                          {isHindi
                            ? 'वर्तमान में आपका खाता सुरक्षित JWT टोकन और Bcrypt हैशिंग द्वारा पूर्णतः सुरक्षित है। TOTP आधारित दो-चरणीय प्रमाणीकरण आगामी सुरक्षा अद्यतन में शामिल किया जाएगा।'
                            : 'Your account is securely guarded by industry-standard bcrypt salt-hashing and signed JWT sessions. Authenticator app integration (TOTP) is scheduled for the BharatVerse v2.4 Enterprise Security release.'}
                        </p>
                      </div>
                    </div>

                    {/* Active Sessions Card */}
                    <div className="bg-slate-900/70 backdrop-blur-md border border-slate-800/90 rounded-2xl p-5 sm:p-6 shadow-xl space-y-4">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800/80 pb-4">
                        <div>
                          <h2 className="text-base font-bold text-white flex items-center gap-2">
                            <Laptop className="w-5 h-5 text-amber-400" />
                            <span>{isHindi ? 'सक्रिय सत्र एवं उपकरण' : 'Active Sessions & Devices'}</span>
                          </h2>
                          <p className="text-xs text-slate-400 mt-0.5">
                            {isHindi
                              ? 'वर्तमान में आपके खाते से जुड़े डिवाइस और स्थान।'
                              : 'Devices and locations currently connected to your BharatVerse account.'}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => setShowLogoutModal(true)}
                          className="px-3 py-1.5 rounded-xl bg-red-950/40 hover:bg-red-950/80 border border-red-500/40 text-red-300 hover:text-red-200 text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
                        >
                          <LogOut className="w-3.5 h-3.5" />
                          <span>{isHindi ? 'सभी अन्य डिवाइस से लॉग आउट करें' : 'Logout From All Devices'}</span>
                        </button>
                      </div>

                      {/* Current Session Item */}
                      <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                            <Laptop className="w-5 h-5" />
                          </div>
                          <div>
                            <div className="text-xs sm:text-sm font-semibold text-white flex items-center gap-2">
                              <span>{securityInfo.activeSessions?.[0]?.browser || 'Web Browser'}</span>
                              <span className="text-[10px] px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-medium">
                                {isHindi ? 'वर्तमान सत्र' : 'Active Now'}
                              </span>
                            </div>
                            <div className="text-[11px] text-slate-400 mt-0.5">
                              {securityInfo.activeSessions?.[0]?.os || 'Desktop OS'} • IP:{' '}
                              <span className="font-mono text-slate-300">
                                {securityInfo.activeSessions?.[0]?.ip || '127.0.0.1'}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></div>
                      </div>
                    </div>

                    {/* Privacy Controls Card */}
                    <div className="bg-slate-900/70 backdrop-blur-md border border-slate-800/90 rounded-2xl p-5 sm:p-6 shadow-xl space-y-4">
                      <div className="border-b border-slate-800/80 pb-4">
                        <h2 className="text-base font-bold text-white flex items-center gap-2">
                          <Eye className="w-5 h-5 text-amber-400" />
                          <span>{isHindi ? 'सार्वजनिक गोपनीयता सेटिंग्स' : 'Public Privacy Settings'}</span>
                        </h2>
                        <p className="text-xs text-slate-400 mt-0.5">
                          {isHindi
                            ? 'नियंत्रित करें कि अन्य अध्येता आपकी प्रोफ़ाइल और आंकड़े देख सकते हैं या नहीं।'
                            : 'Control what other explorers can see about your profile and progress.'}
                        </p>
                      </div>

                      <div className="space-y-3">
                        {/* Profile Visibility */}
                        <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div>
                            <h3 className="text-xs sm:text-sm font-semibold text-white">
                              {isHindi ? 'प्रोफ़ाइल दृश्यता' : 'Profile Visibility'}
                            </h3>
                            <p className="text-[11px] text-slate-400 mt-0.5">
                              {isHindi
                                ? 'सार्वजनिक (सभी को दिखाई दे) अथवा निजी।'
                                : 'Public (visible to all explorers) or Private (hidden).'}
                            </p>
                          </div>
                          <select
                            value={privacy.profileVisibility}
                            onChange={(e) => handleTogglePrivacy('profileVisibility', e.target.value)}
                            className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white cursor-pointer"
                          >
                            <option value="public">{isHindi ? 'सार्वजनिक (Public)' : 'Public'}</option>
                            <option value="private">{isHindi ? 'निजी (Private)' : 'Private'}</option>
                          </select>
                        </div>

                        {/* Show Activity */}
                        <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 flex items-center justify-between">
                          <div className="pr-4">
                            <h3 className="text-xs sm:text-sm font-semibold text-white">
                              {isHindi ? 'गतिविधि फ़ीड प्रदर्शित करें' : 'Show Activity in Community Feed'}
                            </h3>
                            <p className="text-[11px] text-slate-400 mt-0.5">
                              {isHindi
                                ? 'किए गए क्विज़ और सीखे गए पाठों को सार्वजनिक फ़ीड में शामिल करें।'
                                : 'Share your quest milestones and lesson completions on the public feed.'}
                            </p>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer shrink-0">
                            <input
                              type="checkbox"
                              checked={privacy.showActivity}
                              onChange={() => handleTogglePrivacy('showActivity')}
                              className="sr-only peer"
                            />
                            <div className="w-11 h-6 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-amber-500"></div>
                          </label>
                        </div>

                        {/* Show Stats */}
                        <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 flex items-center justify-between">
                          <div className="pr-4">
                            <h3 className="text-xs sm:text-sm font-semibold text-white">
                              {isHindi ? 'लीडरबोर्ड पर आंकड़े दिखाएं' : 'Display XP & Badges on Leaderboards'}
                            </h3>
                            <p className="text-[11px] text-slate-400 mt-0.5">
                              {isHindi
                                ? 'सार्वजनिक अध्ययन रैंकिंग और पदक तालिका में भाग लें।'
                                : 'Compete openly on the national BharatVerse scholar rank tables.'}
                            </p>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer shrink-0">
                            <input
                              type="checkbox"
                              checked={privacy.showStats}
                              onChange={() => handleTogglePrivacy('showStats')}
                              className="sr-only peer"
                            />
                            <div className="w-11 h-6 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-amber-500"></div>
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* ==================================================== */}
                {/* 6. DATA & ACCOUNT MANAGEMENT TAB */}
                {/* ==================================================== */}
                {activeTab === 'data' && (
                  <div className="space-y-6">
                    {/* Data Export Card */}
                    <div className="bg-slate-900/70 backdrop-blur-md border border-slate-800/90 rounded-2xl p-5 sm:p-6 shadow-xl space-y-4">
                      <div className="border-b border-slate-800/80 pb-4">
                        <h2 className="text-lg font-bold text-white flex items-center gap-2">
                          <Download className="w-5 h-5 text-amber-400" />
                          <span>{isHindi ? 'डेटा डाउनलोड एवं निर्यात' : 'Download & Export My Data'}</span>
                        </h2>
                        <p className="text-xs text-slate-400 mt-1">
                          {isHindi
                            ? 'अपनी अध्ययन प्रगति, हल किए गए क्विज़, गेम परिणाम एवं खाता जानकारी डाउनलोड करें।'
                            : 'Export a complete archive of your verified learning, quizzes, quests, and game records.'}
                        </p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        {/* Download JSON */}
                        <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 flex flex-col justify-between space-y-3">
                          <div>
                            <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-white">
                              <FileText className="w-4 h-4 text-amber-400" />
                              <span>{isHindi ? 'पूर्ण डेटा पुरालेख (JSON)' : 'Complete User Archive (JSON)'}</span>
                            </div>
                            <p className="text-[11px] text-slate-400 mt-1">
                              {isHindi
                                ? 'समग्र प्रोफ़ाइल, उपलब्धियां, क्विज़, क्वेस्ट और गतिविधि इतिहास का पूर्ण JSON।'
                                : 'Machine-readable full dump of your profile, achievements, quizzes, quests, and activities.'}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleExportData('full', 'json')}
                            disabled={savingSection?.startsWith('export')}
                            className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-amber-300 hover:text-white transition-colors flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                          >
                            {savingSection === 'export_full_json' ? (
                              <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            ) : (
                              <Download className="w-3.5 h-3.5" />
                            )}
                            <span>{isHindi ? 'JSON डाउनलोड करें' : 'Download JSON'}</span>
                          </button>
                        </div>

                        {/* Download Full CSV */}
                        <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 flex flex-col justify-between space-y-3">
                          <div>
                            <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-white">
                              <Database className="w-4 h-4 text-emerald-400" />
                              <span>{isHindi ? 'उपलब्धि एवं सारांश (CSV)' : 'Achievements & Summary (CSV)'}</span>
                            </div>
                            <p className="text-[11px] text-slate-400 mt-1">
                              {isHindi
                                ? 'स्प्रेडशीट विश्लेषण के लिए अर्जित की गई सभी उपलब्धियों का CSV फ़ॉर्मैट।'
                                : 'Tabular spreadsheet export of earned heritage milestones, dates, and mastery scores.'}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleExportData('full', 'csv')}
                            disabled={savingSection?.startsWith('export')}
                            className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-emerald-300 hover:text-white transition-colors flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                          >
                            {savingSection === 'export_full_csv' ? (
                              <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            ) : (
                              <Download className="w-3.5 h-3.5" />
                            )}
                            <span>{isHindi ? 'CSV डाउनलोड करें' : 'Download CSV'}</span>
                          </button>
                        </div>

                        {/* Download Learning Progress CSV */}
                        <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 flex flex-col justify-between space-y-3">
                          <div>
                            <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-white">
                              <Sparkles className="w-4 h-4 text-sky-400" />
                              <span>{isHindi ? 'अध्ययन एवं क्विज़ प्रगति (CSV)' : 'Learning & Quiz Records (CSV)'}</span>
                            </div>
                            <p className="text-[11px] text-slate-400 mt-1">
                              {isHindi
                                ? 'प्रत्येक पाठ और हल किए गए क्विज़ स्कोर का विस्तृत सारणीबद्ध डेटा।'
                                : 'Individual history lesson completions, scores, and quiz accuracy percentages.'}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleExportData('learning', 'csv')}
                            disabled={savingSection?.startsWith('export')}
                            className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-sky-300 hover:text-white transition-colors flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                          >
                            {savingSection === 'export_learning_csv' ? (
                              <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            ) : (
                              <Download className="w-3.5 h-3.5" />
                            )}
                            <span>{isHindi ? 'लर्निंग CSV डाउनलोड करें' : 'Export Learning CSV'}</span>
                          </button>
                        </div>

                        {/* Download Games History CSV */}
                        <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 flex flex-col justify-between space-y-3">
                          <div>
                            <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-white">
                              <Award className="w-4 h-4 text-orange-400" />
                              <span>{isHindi ? 'पारंपरिक खेल इतिहास (CSV)' : 'Traditional Games History (CSV)'}</span>
                            </div>
                            <p className="text-[11px] text-slate-400 mt-1">
                              {isHindi
                                ? 'मोक्षपटम एवं अन्य खेलों के खेले गए मैच, जीत-हार और अनुभव अंक।'
                                : 'Match summaries, victories, win ratios, and XP earned in traditional Indian games.'}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleExportData('games', 'csv')}
                            disabled={savingSection?.startsWith('export')}
                            className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-orange-300 hover:text-white transition-colors flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                          >
                            {savingSection === 'export_games_csv' ? (
                              <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            ) : (
                              <Download className="w-3.5 h-3.5" />
                            )}
                            <span>{isHindi ? 'गेम्स CSV डाउनलोड करें' : 'Export Games CSV'}</span>
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Danger Zone: Delete Account */}
                    <div className="bg-red-950/20 backdrop-blur-md border border-red-500/30 rounded-2xl p-5 sm:p-6 shadow-xl space-y-4">
                      <div className="border-b border-red-500/20 pb-4">
                        <div className="flex items-center gap-2 text-red-400 font-bold text-xs uppercase tracking-wider">
                          <AlertTriangle className="w-4 h-4" />
                          <span>{isHindi ? 'संकट क्षेत्र (खतरा)' : 'Danger Zone'}</span>
                        </div>
                        <h2 className="text-lg font-bold text-white mt-1">
                          {isHindi ? 'खाता स्थायी रूप से हटाएं' : 'Permanently Delete Account'}
                        </h2>
                        <p className="text-xs text-red-200/80 mt-1 leading-relaxed">
                          {isHindi
                            ? 'खाता हटाने के पश्चात आपकी सभी अध्ययन प्रगति, अर्जित की गई उपलब्धियाँ, क्विज़ एवं व्यक्तिगत जानकारी हमेशा के लिए मिटा दी जाएगी। यह क्रिया पूर्ववत नहीं की जा सकती।'
                            : 'Once your account is deleted, your progress, earned badges, quiz answers, and personal history are permanently erased from MongoDB. This action is irreversible.'}
                        </p>
                      </div>

                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                        <div className="text-xs text-slate-400">
                          {isHindi
                            ? 'सुरक्षा कारणों से हटाने से पहले पासवर्ड सत्यापन एवं पुष्टि आवश्यक होगी।'
                            : 'Requires active password confirmation and typing "DELETE" in capital letters.'}
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setDeleteError(null);
                            setDeleteConfirmationText('');
                            setDeletePassword('');
                            setShowDeleteModal(true);
                          }}
                          className="px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs sm:text-sm font-bold shadow-md shadow-red-600/30 flex items-center justify-center gap-2 transition-colors cursor-pointer self-start sm:self-auto"
                        >
                          <Trash2 className="w-4 h-4" />
                          <span>{isHindi ? 'मेरा खाता हटाएं' : 'Delete My Account'}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}

              </div>
            </div>

          </div>
        </main>
      </div>

      {/* ==================================================== */}
      {/* MODAL 1: LOGOUT ALL SESSIONS CONFIRMATION */}
      {/* ==================================================== */}
      {showLogoutModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl animate-fadeIn">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mx-auto">
              <LogOut className="w-6 h-6" />
            </div>
            <div className="text-center space-y-1">
              <h3 className="text-lg font-bold text-white">
                {isHindi ? 'अन्य सभी डिवाइस से लॉग आउट करें?' : 'Logout from all devices?'}
              </h3>
              <p className="text-xs text-slate-400">
                {isHindi
                  ? 'यह क्रिया आपके वर्तमान ब्राउज़र के अलावा अन्य सभी सक्रिय उपकरणों के टोकन को अमान्य कर देगी।'
                  : 'This will invalidate active tokens across any other phone, tablet, or browser signed into your account.'}
              </p>
            </div>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowLogoutModal(false)}
                className="flex-1 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300 transition-colors cursor-pointer"
              >
                {isHindi ? 'रद्द करें' : 'Cancel'}
              </button>
              <button
                type="button"
                onClick={handleLogoutAllSessions}
                disabled={savingSection === 'session'}
                className="flex-1 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold transition-colors flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                {savingSection === 'session' ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <span>{isHindi ? 'हाँ, लॉग आउट करें' : 'Yes, Terminate All'}</span>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================== */}
      {/* MODAL 2: HIGH-SECURITY DELETE ACCOUNT CONFIRMATION */}
      {/* ==================================================== */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-950 border border-red-500/40 rounded-2xl max-w-lg w-full p-6 sm:p-7 space-y-5 shadow-2xl animate-fadeIn">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-400 shrink-0">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">
                  {isHindi ? 'खाता स्थायी विलोपन पुष्टि' : 'Confirm Permanent Account Deletion'}
                </h3>
                <p className="text-xs text-red-300">
                  {isHindi ? 'अपरिवर्तनीय प्रक्रिया • सभी डेटा नष्ट हो जाएगा' : 'Irreversible Action • Permanent Data Erase'}
                </p>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed bg-red-950/30 p-3 rounded-xl border border-red-500/20">
              {isHindi
                ? 'सावधानी: यह क्रिया आपके पूरे खाते, अध्ययन इतिहास, प्रश्नोत्तरी अंक, और बैज को स्थायी रूप से हटा देगी। आगे बढ़ने के लिए नीचे "DELETE" लिखें और अपना पासवर्ड दर्ज करें।'
                : 'Warning: This will permanently delete your user profile, learning progress, achievements, quizzes, and game stats from BharatVerse. To proceed, please confirm your credentials below.'}
            </p>

            {deleteError && (
              <div className="p-3 rounded-xl bg-red-950/80 border border-red-500/50 text-red-200 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                <span>{deleteError}</span>
              </div>
            )}

            <form onSubmit={handleDeleteAccountSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  {isHindi ? 'पुष्टि हेतु "DELETE" लिखें:' : 'Type "DELETE" to confirm:'}
                </label>
                <input
                  type="text"
                  value={deleteConfirmationText}
                  onChange={(e) => setDeleteConfirmationText(e.target.value)}
                  placeholder="DELETE"
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-700 focus:border-red-500 focus:ring-1 focus:ring-red-500 text-xs sm:text-sm text-white font-mono tracking-wider"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  {isHindi ? 'अपना वर्तमान पासवर्ड दर्ज करें:' : 'Enter your current password:'}
                </label>
                <input
                  type="password"
                  value={deletePassword}
                  onChange={(e) => setDeletePassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-700 focus:border-red-500 focus:ring-1 focus:ring-red-500 text-xs sm:text-sm text-white font-mono"
                  required
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowDeleteModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300 transition-colors cursor-pointer"
                >
                  {isHindi ? 'रद्द करें' : 'Cancel'}
                </button>
                <button
                  type="submit"
                  disabled={
                    savingSection === 'delete' ||
                    deleteConfirmationText.trim().toUpperCase() !== 'DELETE' ||
                    !deletePassword
                  }
                  className="px-5 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed shadow-md shadow-red-600/30"
                >
                  {savingSection === 'delete' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>{isHindi ? 'हटाया जा रहा है...' : 'Deleting Account...'}</span>
                    </>
                  ) : (
                    <>
                      <Trash2 className="w-4 h-4" />
                      <span>{isHindi ? 'स्थायी रूप से हटाएं' : 'Permanently Delete'}</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Settings;

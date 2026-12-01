import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { 
  User, 
  ShieldCheck, 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  Calendar, 
  BookOpen, 
  ChevronDown, 
  ArrowRight, 
  Check, 
  AlertCircle, 
  Info, 
  CheckCircle2, 
  Loader2, 
  X,
  FileText,
  Upload,
  Camera,
  Trash2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const PERMITTED_INTERESTS_DATA = [
  { value: 'Indian History', labelEn: 'Indian History', labelHi: 'भारतीय इतिहास' },
  { value: 'Indian Culture', labelEn: 'Indian Culture', labelHi: 'भारतीय संस्कृति' },
  { value: 'Ancient Civilizations', labelEn: 'Ancient Civilizations', labelHi: 'प्राचीन सभ्यताएं' },
  { value: 'Indian Monuments', labelEn: 'Indian Monuments', labelHi: 'भारतीय स्मारक' },
  { value: 'Traditional Games', labelEn: 'Traditional Games', labelHi: 'पारंपरिक खेल' },
  { value: 'Historical Exploration', labelEn: 'Historical Exploration', labelHi: 'ऐतिहासिक अन्वेषण' },
  { value: 'Civilization Building', labelEn: 'Civilization Building', labelHi: 'सभ्यता निर्माण' }
];

const RegisterForm = () => {
  const { isHindi } = useLanguage();
  const [userType, setUserType] = useState('student'); // 'student' or 'admin'
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [interest, setInterest] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  // Profile Photo Upload State
  const [photoFile, setPhotoFile] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);
  const fileInputRef = React.useRef(null);

  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [githubLoading, setGithubLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [statusBanner, setStatusBanner] = useState(null);
  
  // Modals for Terms & Privacy Policy
  const [modalContent, setModalContent] = useState(null);

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const queryParams = new URLSearchParams(window.location.search);
    const oauthError = queryParams.get('error');
    if (oauthError) {
      setStatusBanner({
        type: 'error',
        title: isHindi ? 'प्रमाणीकरण सूचना' : 'Authentication Notice',
        text: decodeURIComponent(oauthError),
      });
      const cleanUrl = window.location.pathname;
      window.history.replaceState({}, document.title, cleanUrl);
    } else if (location.state?.authRequired || location.state?.error) {
      setStatusBanner({
        type: 'auth-required',
        title: isHindi ? 'साइन इन आवश्यक है' : 'SIGN IN REQUIRED',
        text: location.state.error || (isHindi 
          ? "इस सुविधा का उपयोग करने के लिए कृपया साइन इन करें। भारत के इतिहास, संस्कृति और विरासत का अन्वेषण करने के लिए भारतवर्ष से जुड़ें।" 
          : "Please sign in to access this feature. Join BharatVerse to explore India's history, culture and heritage."),
      });
    }
  }, [location.key, location.state, isHindi]);

  // Client-side pre-validation
  const validateForm = () => {
    const errs = {};

    if (!fullName.trim()) {
      errs.fullName = isHindi ? 'पूरा नाम आवश्यक है।' : 'Full name is required.';
    } else if (fullName.trim().length < 3) {
      errs.fullName = isHindi ? 'पूरा नाम कम से कम 3 अक्षरों का होना चाहिए।' : 'Full name must be at least 3 characters.';
    } else if (fullName.trim().length > 60) {
      errs.fullName = isHindi ? 'पूरा नाम 60 अक्षरों से अधिक नहीं हो सकता।' : 'Full name cannot exceed 60 characters.';
    }

    if (!email.trim()) {
      errs.email = isHindi ? 'ईमेल पता आवश्यक है।' : 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errs.email = isHindi ? 'कृपया एक मान्य ईमेल पता दर्ज करें।' : 'Please enter a valid email address.';
    }

    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,}$/;
    if (!password) {
      errs.password = isHindi ? 'पासवर्ड आवश्यक है।' : 'Password is required.';
    } else if (!passwordRegex.test(password)) {
      errs.password = isHindi 
        ? 'पासवर्ड 8+ वर्णों का होना चाहिए जिसमें बड़े, छोटे अक्षर, संख्या और विशेष वर्ण शामिल हों।' 
        : 'Password must be 8+ chars with uppercase, lowercase, number & special char.';
    }

    if (!confirmPassword) {
      errs.confirmPassword = isHindi ? 'कृपया अपने पासवर्ड की पुष्टि करें।' : 'Please confirm your password.';
    } else if (password !== confirmPassword) {
      errs.confirmPassword = isHindi ? 'पासवर्ड मेल नहीं खाते।' : 'Passwords do not match.';
    }

    if (!dateOfBirth) {
      errs.dateOfBirth = isHindi ? 'जन्म तिथि आवश्यक है।' : 'Date of birth is required.';
    } else {
      const dob = new Date(dateOfBirth);
      const now = new Date();
      if (isNaN(dob.getTime())) {
        errs.dateOfBirth = isHindi ? 'कृपया एक मान्य तिथि चुनें।' : 'Please select a valid date.';
      } else if (dob > now) {
        errs.dateOfBirth = isHindi ? 'जन्म तिथि भविष्य की नहीं हो सकती।' : 'Date of birth cannot be in the future.';
      } else {
        let age = now.getFullYear() - dob.getFullYear();
        const m = now.getMonth() - dob.getMonth();
        if (m < 0 || (m === 0 && now.getDate() < dob.getDate())) {
          age--;
        }
        if (age < 13) {
          errs.dateOfBirth = isHindi ? 'पंजीकरण के लिए आपकी आयु कम से कम 13 वर्ष होनी चाहिए।' : 'You must be at least 13 years old to register.';
        }
      }
    }

    if (!interest) {
      errs.interest = isHindi ? 'कृपया अपनी प्राथमिक रुचि चुनें।' : 'Please select your primary interest.';
    }

    if (!acceptedTerms) {
      errs.acceptedTerms = isHindi 
        ? 'आपको नियम और शर्तों तथा गोपनीयता नीति से सहमत होना होगा।' 
        : 'You must agree to the Terms & Conditions and Privacy Policy.';
    }

    if (errors.profilePhoto) {
      errs.profilePhoto = errors.profilePhoto;
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handlePhotoSelect = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setErrors((prev) => ({ ...prev, profilePhoto: null }));

    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    const validExtensions = /\.(jpe?g|png|webp)$/i;

    if (!validTypes.includes(file.type.toLowerCase()) && !validExtensions.test(file.name)) {
      setPhotoFile(null);
      if (photoPreview) {
        URL.revokeObjectURL(photoPreview);
        setPhotoPreview(null);
      }
      setErrors((prev) => ({
        ...prev,
        profilePhoto: isHindi 
          ? 'असमर्थित फ़ाइल प्रारूप। कृपया JPG, PNG, या WEBP छवि अपलोड करें।' 
          : 'Unsupported file format. Please upload a JPG, PNG, or WEBP image.',
      }));
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setPhotoFile(null);
      if (photoPreview) {
        URL.revokeObjectURL(photoPreview);
        setPhotoPreview(null);
      }
      setErrors((prev) => ({
        ...prev,
        profilePhoto: isHindi 
          ? 'छवि का आकार 5 MB की सीमा से अधिक है। कृपया एक छोटी तस्वीर चुनें।' 
          : 'Image size exceeds the 5 MB limit. Please select a smaller photo.',
      }));
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    setPhotoFile(file);
    if (photoPreview) {
      URL.revokeObjectURL(photoPreview);
    }
    const previewUrl = URL.createObjectURL(file);
    setPhotoPreview(previewUrl);
  };

  const handleRemovePhoto = () => {
    if (photoPreview) {
      URL.revokeObjectURL(photoPreview);
    }
    setPhotoFile(null);
    setPhotoPreview(null);
    setErrors((prev) => ({ ...prev, profilePhoto: null }));
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleAdminSelect = () => {
    setUserType('admin');
    setStatusBanner({
      type: 'warn',
      title: isHindi ? 'सुरक्षा सूचना: व्यवस्थापक प्रावधान' : 'Security Notice: Administrator Provisioning',
      text: isHindi 
        ? 'सार्वजनिक पंजीकरण के माध्यम से व्यवस्थापक खाते नहीं बनाए जा सकते। सामान्य आंगतुक छात्र/अन्वेषक के रूप में पंजीकृत होंगे।' 
        : 'Administrator accounts cannot be created through public registration. Public visitors will be registered as Student / Explorer accounts. For admin access, contact the BharatVerse portal authority.',
    });
  };

  const handleStudentSelect = () => {
    setUserType('student');
    if (statusBanner && (statusBanner.title.includes('Administrator') || statusBanner.title.includes('व्यवस्थापक'))) {
      setStatusBanner(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    setStatusBanner(null);

    const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

    try {
      let response;
      if (photoFile) {
        const formData = new FormData();
        formData.append('fullName', fullName.trim());
        formData.append('email', email.trim().toLowerCase());
        formData.append('password', password);
        formData.append('confirmPassword', confirmPassword);
        formData.append('dateOfBirth', dateOfBirth);
        formData.append('interest', interest);
        formData.append('acceptedTerms', 'true');
        formData.append('role', 'student');
        formData.append('profilePhoto', photoFile);

        response = await fetch(`${API_URL}/api/auth/register`, {
          method: 'POST',
          body: formData,
        });
      } else {
        response = await fetch(`${API_URL}/api/auth/register`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            fullName: fullName.trim(),
            email: email.trim().toLowerCase(),
            password,
            confirmPassword,
            dateOfBirth,
            interest,
            acceptedTerms: true,
            role: 'student',
          }),
        });
      }

      const data = await response.json();

      if (!response.ok) {
        if (response.status === 409) {
          setErrors((prev) => ({
            ...prev,
            email: isHindi 
              ? 'इस ईमेल पते के साथ एक खाता पहले से मौजूद है।' 
              : (data.message || 'An account with this email address already exists.'),
          }));
          setStatusBanner({
            type: 'error',
            title: isHindi ? 'डुप्लिकेट खाता पाया गया' : 'Duplicate Account Detected',
            text: isHindi 
              ? 'इस ईमेल के साथ एक खाता पहले से मौजूद है। कृपया इसके बजाय लॉगिन करें या दूसरा ईमेल उपयोग करें।' 
              : 'An account with this email already exists. Please login instead or use another email.',
          });
        } else {
          setStatusBanner({
            type: 'error',
            title: isHindi ? 'पंजीकरण त्रुटि' : 'Registration Error',
            text: data.message || (isHindi ? 'खाता बनाने में विफल। कृपया अपने इनपुट की जाँच करें।' : 'Failed to create account. Please check your inputs.'),
          });
        }
        setLoading(false);
        return;
      }

      // Successful registration
      setPassword('');
      setConfirmPassword('');
      if (photoPreview) {
        URL.revokeObjectURL(photoPreview);
      }
      setPhotoFile(null);
      setPhotoPreview(null);

      setStatusBanner({
        type: 'success',
        title: isHindi ? 'खाता सफलतापूर्वक बनाया गया!' : 'Account Created Successfully!',
        text: isHindi 
          ? `भारतवर्ष में आपका स्वागत है, ${data.user.fullName}! आपका अन्वेषक खाता सहेज लिया गया है। लॉगिन पर पुनः निर्देशित किया जा रहा है...` 
          : `Welcome to BharatVerse, ${data.user.fullName}! Your explorer account is saved in MongoDB. Redirecting to Login...`,
      });

      setTimeout(() => {
        navigate('/login', {
          state: {
            registeredEmail: data.user.email,
            successMessage: isHindi 
              ? 'खाता सफलतापूर्वक पंजीकृत! अपनी यात्रा जारी रखने के लिए कृपया लॉगिन करें।' 
              : 'Account successfully registered! Please login to continue your journey.',
          },
        });
      }, 1600);

    } catch (err) {
      console.error('[Registration API Error]:', err);
      setStatusBanner({
        type: 'error',
        title: isHindi ? 'सर्वर कनेक्शन सूचना' : 'Server Connection Notice',
        text: isHindi 
          ? 'भारतवर्ष बैकएंड सर्वर से कनेक्ट करने में असमर्थ। कृपया सुनिश्चित करें कि बैकएंड सर्वर चालू है।' 
          : 'Unable to connect to the BharatVerse backend server at http://localhost:5000. Please ensure the backend server is running.',
      });
      setLoading(false);
    }
  };

  const handleSocialClick = (provider) => {
    setStatusBanner(null);
    const apiBase = typeof window !== 'undefined' && window.__BHARATVERSE_API_URL__
      ? window.__BHARATVERSE_API_URL__
      : 'http://localhost:5000/api';

    if (provider === 'Google') {
      setGoogleLoading(true);
      window.location.href = `${apiBase}/auth/google`;
    } else if (provider === 'GitHub') {
      setGithubLoading(true);
      window.location.href = `${apiBase}/auth/github`;
    }
  };

  return (
    <div className="relative w-full max-w-lg mx-auto select-none">
      {/* Terms & Privacy Policy Modal */}
      {modalContent && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-[#071827] border border-[#F5B942]/40 rounded-2xl max-w-lg w-full p-6 text-left shadow-2xl relative max-h-[85vh] flex flex-col">
            <button
              onClick={() => setModalContent(null)}
              className="absolute top-4 right-4 text-[#D1D5DB] hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2.5 mb-3">
              <FileText className="w-5 h-5 text-[#F5B942]" />
              <h3 className="text-lg font-bold text-white font-serif-title">
                {modalContent === 'terms' 
                  ? (isHindi ? 'नियम और शर्तें' : 'Terms & Conditions') 
                  : (isHindi ? 'गोपनीयता नीति' : 'Privacy Policy')}
              </h3>
            </div>
            <div className="overflow-y-auto text-xs text-[#D1D5DB] space-y-3 pr-2 flex-1 my-2 leading-relaxed">
              {modalContent === 'terms' ? (
                isHindi ? (
                  <>
                    <p>भारतवर्ष में आपका स्वागत है, जो भारतीय इतिहास, सभ्यता, संस्कृति और पारंपरिक खेलों के अन्वेषण, संरक्षण और उत्सव के लिए समर्पित एक इंटरैक्टिव मंच है।</p>
                    <p><strong className="text-white">1. खाता पंजीकरण:</strong> उपयोगकर्ताओं की आयु कम से कम 13 वर्ष होनी चाहिए। आप सटीक और सत्य पंजीकरण जानकारी प्रदान करने के लिए सहमत हैं।</p>
                    <p><strong className="text-white">2. उपयोगकर्ता आचरण:</strong> भारतवर्ष एक शैक्षणिक और सांस्कृतिक मंच है। सभी इंटरैक्टिव खोजों, मंचों और खेलों में सम्मानजनक, विद्वतापूर्ण भागीदारी अनिवार्य है।</p>
                    <p><strong className="text-white">3. बौद्धिक संपदा:</strong> सभी सांस्कृतिक चित्रण, 3D संपत्तियां, समयरेखा और मूल ग्रंथ भारतीय सांस्कृतिक कॉपीराइट कानूनों के तहत संरक्षित हैं।</p>
                  </>
                ) : (
                  <>
                    <p>Welcome to BharatVerse, an interactive platform dedicated to exploring, preserving, and celebrating Indian history, civilization, culture, and traditional games.</p>
                    <p><strong className="text-white">1. Account Registration:</strong> Users must be at least 13 years of age. You agree to provide accurate and truthful registration information.</p>
                    <p><strong className="text-white">2. User Conduct:</strong> BharatVerse is an academic and cultural platform. Respectful, scholarly participation is mandatory across all interactive quests, forums, and games.</p>
                    <p><strong className="text-white">3. Intellectual Property:</strong> All cultural illustrations, 3D assets, timelines, and original texts are protected under Indian cultural copyright laws.</p>
                  </>
                )
              ) : (
                isHindi ? (
                  <>
                    <p>भारतवर्ष में, आपकी व्यक्तिगत गोपनीयता और ऐतिहासिक यात्रा डेटा उच्च-मानक एन्क्रिप्शन के साथ सुरक्षित हैं।</p>
                    <p><strong className="text-white">1. एकत्रित डेटा:</strong> पूरा नाम, सत्यापित ईमेल पता, जन्म तिथि (आयु सत्यापन के लिए), और चयनित सांस्कृतिक रुचियां।</p>
                    <p><strong className="text-white">2. पासवर्ड सुरक्षा:</strong> पासवर्ड कभी भी सादे पाठ में संग्रहीत नहीं होते हैं। सभी पासवर्ड डेटाबेस में सुरक्षित करने से पहले नमकीन bcrypt हैशिंग से गुजरते हैं।</p>
                    <p><strong className="text-white">3. कोई तृतीय-पक्ष बिक्री नहीं:</strong> आपके डेटा का उपयोग केवल शैक्षिक प्रगति ट्रैकिंग, क्वेस्ट महारत और उपलब्धि पुरस्कारों के लिए किया जाता है।</p>
                  </>
                ) : (
                  <>
                    <p>At BharatVerse, your personal privacy and historical journey data are protected with high-standard encryption.</p>
                    <p><strong className="text-white">1. Data Collected:</strong> Full name, verified email address, date of birth (for age verification), and selected cultural interests.</p>
                    <p><strong className="text-white">2. Password Security:</strong> Passwords are never stored in plain text. All passwords undergo salted bcrypt hashing prior to database persistence.</p>
                    <p><strong className="text-white">3. No Third-party Sales:</strong> Your data is strictly used for educational progress tracking, quest masteries, and achievement rewards.</p>
                  </>
                )
              )}
            </div>
            <button
              onClick={() => {
                setAcceptedTerms(true);
                setModalContent(null);
                if (errors.acceptedTerms) setErrors((prev) => ({ ...prev, acceptedTerms: null }));
              }}
              className="w-full mt-3 py-2.5 rounded-xl bg-[#F5B942] text-[#050D18] font-bold text-xs shadow hover:bg-[#E9A52D] cursor-pointer"
            >
              {isHindi ? 'मैं समझता हूँ और स्वीकार करता हूँ' : 'I Understand & Accept'}
            </button>
          </div>
        </div>
      )}

      {/* Main Glassmorphic Card */}
      <div className="relative rounded-2xl sm:rounded-3xl bg-[#071827]/90 backdrop-blur-xl border border-[#F5B942]/35 shadow-[0_12px_40px_rgba(0,0,0,0.7)] p-4 sm:p-6 md:p-7 flex flex-col justify-between overflow-hidden">
        
        {/* Subtle Ambient Golden Glow */}
        <div className="absolute -top-16 -right-16 w-36 h-36 bg-[#F5B942]/10 rounded-full blur-2xl pointer-events-none" />

        {/* TOP HEADER: Golden Mandir Icon, Brand Name, Heading & Subtitle */}
        <div className="flex flex-col items-center text-center mb-3">
          <div className="flex items-center justify-center gap-2 mb-1.5">
            <div className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center shrink-0">
              <img
                src="/assets/temple-logo.png"
                alt="BharatVerse Mandir Logo"
                className="w-full h-full object-contain filter drop-shadow-[0_0_10px_rgba(245,185,66,0.7)]"
              />
            </div>
            <span className="font-display font-extrabold text-xl sm:text-2xl tracking-wide">
              <span className="text-white">Bharat</span>
              <span className="text-[#F5B942] ml-0.5">Verse</span>
            </span>
          </div>

          <h3 className="font-serif-title font-bold text-lg sm:text-xl md:text-2xl text-white tracking-wide">
            {isHindi ? 'अपना खाता बनाएं' : 'Create Your Account'}
          </h3>
          <p className="text-[11px] sm:text-xs text-[#D1D5DB] mt-0.5 font-normal max-w-sm leading-relaxed">
            {isHindi 
              ? 'भारत के गौरवशाली इतिहास, संस्कृति और धरोहर की अपनी यात्रा शुरू करें।' 
              : "Start your journey through India's glorious history, culture and heritage."}
          </p>
        </div>

        {/* USER TYPE SELECTION: Student / Explorer & Admin */}
        <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-[#050D18]/80 border border-white/10 mb-3">
          <button
            type="button"
            onClick={handleStudentSelect}
            className={`flex items-center justify-center gap-2 py-1.5 px-3 rounded-lg text-xs font-bold transition-all duration-200 cursor-pointer ${
              userType === 'student'
                ? 'bg-[#F5B942] text-[#050D18] shadow-md'
                : 'text-[#D1D5DB] hover:text-white hover:bg-white/5'
            }`}
          >
            <User className="w-3.5 h-3.5" />
            <span>{isHindi ? 'छात्र / अन्वेषक' : 'Student / Explorer'}</span>
          </button>

          <button
            type="button"
            onClick={handleAdminSelect}
            className={`flex items-center justify-center gap-2 py-1.5 px-3 rounded-lg text-xs font-bold transition-all duration-200 cursor-pointer ${
              userType === 'admin'
                ? 'bg-amber-600/30 text-amber-300 border border-amber-500/50'
                : 'text-[#D1D5DB] hover:text-white hover:bg-white/5'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{isHindi ? 'प्रशासक' : 'Admin'}</span>
          </button>
        </div>

        {/* Informative / Error Status Banner */}
        <AnimatePresence>
          {statusBanner && (
            statusBanner.type === 'auth-required' ? (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="auth-required-alert mb-4 p-4 rounded-[16px] border border-[#dc4545] bg-[rgba(100,20,25,0.22)] text-white text-xs text-left relative flex items-start gap-3 shadow-[0_4px_20px_rgba(220,69,69,0.18)]"
                role="alert"
              >
                <AlertCircle className="alert-icon w-5 h-5 shrink-0 mt-0.5 text-[#ff5252]" />
                <div className="flex-1 pr-4">
                  <h3 className="font-bold text-xs uppercase tracking-wider block text-[#ff6262] font-serif-title">
                    {statusBanner.title || (isHindi ? 'साइन इन आवश्यक है' : 'SIGN IN REQUIRED')}
                  </h3>
                  <p className="text-[#ffc4c4] text-xs leading-relaxed block mt-1">
                    {statusBanner.text}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setStatusBanner(null)}
                  className="close-btn absolute top-3 right-3 text-[#ff7777] hover:text-white p-1 hover:bg-red-500/10 rounded-lg transition-colors cursor-pointer"
                  aria-label="Close sign in alert"
                >
                  <X className="w-4 h-4" />
                </button>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className={`mb-4 p-3 rounded-xl border text-xs text-left relative flex items-start gap-2.5 ${
                  statusBanner.type === 'error'
                    ? 'bg-red-500/10 border-red-500/40 text-red-200'
                    : statusBanner.type === 'success'
                    ? 'bg-emerald-500/15 border-emerald-500/50 text-emerald-200'
                    : 'bg-amber-500/10 border-amber-500/40 text-amber-200'
                }`}
              >
                {statusBanner.type === 'success' ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-400" />
                ) : statusBanner.type === 'error' ? (
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-400" />
                ) : (
                  <Info className="w-4 h-4 shrink-0 mt-0.5 text-amber-400" />
                )}
                <div className="flex-1 pr-4">
                  <span className="font-bold block text-white text-[11px] uppercase tracking-wider">{statusBanner.title}</span>
                  <span className="text-xs leading-relaxed block mt-0.5">{statusBanner.text}</span>
                </div>
                <button
                  onClick={() => setStatusBanner(null)}
                  className="absolute top-2 right-2 text-gray-400 hover:text-white"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </motion.div>
            )
          )}
        </AnimatePresence>

        {/* REGISTRATION FORM FIELDS */}
        <form onSubmit={handleSubmit} className="space-y-2.5 text-left">
          {/* FIELD 0: Profile Photo Upload (Optional) */}
          <div className="flex flex-col items-center justify-center p-3 rounded-2xl bg-[#050D18]/80 border border-white/10 text-center transition-all">
            <div className="relative group">
              <div 
                onClick={() => fileInputRef.current?.click()}
                className={`w-20 h-20 rounded-full border-2 ${
                  errors.profilePhoto ? 'border-red-500' : 'border-[#F5B942]'
                } overflow-hidden bg-[#071827] flex items-center justify-center shadow-[0_0_15px_rgba(245,185,66,0.25)] relative cursor-pointer hover:border-[#F5B942]/80 transition-all`}
              >
                {photoPreview ? (
                  <img
                    src={photoPreview}
                    alt="Profile Preview"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center text-gray-400 group-hover:text-[#F5B942] transition-colors">
                    <Upload className="w-6 h-6 text-[#F5B942] mb-0.5" />
                    <span className="text-[10px] text-gray-400 font-medium">
                      {isHindi ? 'अपलोड' : 'Upload'}
                    </span>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-[#F5B942] hover:bg-amber-400 text-[#050D18] flex items-center justify-center shadow-lg transition-transform hover:scale-110 cursor-pointer border-2 border-[#071827]"
                title={isHindi ? 'फ़ोटो चुनें' : 'Choose Photo'}
              >
                <Camera className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="mt-2 flex flex-col items-center">
              <span className="text-xs font-semibold text-white tracking-wide">
                {isHindi ? 'प्रोफ़ाइल फ़ोटो अपलोड करें' : 'Upload Profile Photo'}
              </span>
              <span className="text-[10px] text-gray-400 mt-0.5">
                {isHindi ? 'JPG, PNG, या WEBP (अधिकतम 5 MB)' : 'JPG, PNG, or WEBP (Max 5 MB)'}
              </span>

              {/* Hidden file input */}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/jpg,image/png,image/webp"
                onChange={handlePhotoSelect}
                className="hidden"
                id="profile-photo-signup-input"
              />

              {/* Choose Photo / Change & Remove Buttons */}
              <div className="flex items-center gap-2 mt-2">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="px-3 py-1 rounded-lg bg-[#F5B942] hover:bg-amber-400 text-[#050D18] text-xs font-bold transition-all shadow cursor-pointer flex items-center gap-1.5"
                >
                  <Upload className="w-3 h-3" />
                  <span>
                    {photoFile 
                      ? (isHindi ? 'फ़ोटो बदलें' : 'Change Photo') 
                      : (isHindi ? 'फ़ोटो चुनें' : 'Choose Photo')}
                  </span>
                </button>

                {photoFile && (
                  <button
                    type="button"
                    onClick={handleRemovePhoto}
                    className="px-2.5 py-1 rounded-lg bg-red-500/15 hover:bg-red-500/25 border border-red-500/30 text-red-300 text-xs font-medium transition-colors cursor-pointer flex items-center gap-1"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>{isHindi ? 'हटाएं' : 'Remove'}</span>
                  </button>
                )}
              </div>
            </div>

            {/* Error Message */}
            {errors.profilePhoto && (
              <p className="text-[11px] text-red-400 mt-2 flex items-center gap-1 font-medium">
                <AlertCircle className="w-3 h-3 shrink-0" />
                <span>{errors.profilePhoto}</span>
              </p>
            )}
          </div>

          {/* FIELD 1: Full Name */}
          <div>
            <label className="block text-xs font-semibold text-[#D1D5DB] mb-0.5">
              {isHindi ? 'पूरा नाम' : 'Full Name'}
            </label>
            <div className="relative">
              <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF]" />
              <input
                type="text"
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: null }));
                }}
                placeholder={isHindi ? 'अपना पूरा नाम दर्ज करें' : 'Enter your full name'}
                className={`w-full bg-[#050D18]/80 border ${
                  errors.fullName ? 'border-red-500/80 focus:border-red-500' : 'border-white/15 focus:border-[#F5B942]'
                } rounded-xl pl-10 pr-3.5 py-1.5 text-xs sm:text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-[#F5B942]/40 transition-colors`}
              />
            </div>
            {errors.fullName && (
              <p className="text-[11px] text-red-400 mt-0.5 flex items-center gap-1 font-medium">
                <AlertCircle className="w-3 h-3" />
                <span>{errors.fullName}</span>
              </p>
            )}
          </div>

          {/* FIELD 2: Email Address */}
          <div>
            <label className="block text-xs font-semibold text-[#D1D5DB] mb-0.5">
              {isHindi ? 'ईमेल पता' : 'Email Address'}
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF]" />
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((prev) => ({ ...prev, email: null }));
                }}
                placeholder={isHindi ? 'अपना ईमेल दर्ज करें' : 'Enter your email'}
                className={`w-full bg-[#050D18]/80 border ${
                  errors.email ? 'border-red-500/80 focus:border-red-500' : 'border-white/15 focus:border-[#F5B942]'
                } rounded-xl pl-10 pr-3.5 py-1.5 text-xs sm:text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-[#F5B942]/40 transition-colors`}
              />
            </div>
            {errors.email && (
              <p className="text-[11px] text-red-400 mt-0.5 flex items-center gap-1 font-medium">
                <AlertCircle className="w-3 h-3" />
                <span>{errors.email}</span>
              </p>
            )}
          </div>

          {/* FIELD 3: Password */}
          <div>
            <label className="block text-xs font-semibold text-[#D1D5DB] mb-0.5">
              {isHindi ? 'पासवर्ड' : 'Password'}
            </label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF]" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errors.password) setErrors((prev) => ({ ...prev, password: null }));
                }}
                placeholder={isHindi ? 'एक मजबूत पासवर्ड बनाएं' : 'Create a strong password'}
                className={`w-full bg-[#050D18]/80 border ${
                  errors.password ? 'border-red-500/80 focus:border-red-500' : 'border-white/15 focus:border-[#F5B942]'
                } rounded-xl pl-10 pr-10 py-1.5 text-xs sm:text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-[#F5B942]/40 transition-colors`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                title={showPassword ? (isHindi ? 'पासवर्ड छिपाएं' : 'Hide password') : (isHindi ? 'पासवर्ड दिखाएं' : 'Show password')}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {errors.password && (
              <p className="text-[11px] text-red-400 mt-0.5 flex items-center gap-1 font-medium">
                <AlertCircle className="w-3 h-3" />
                <span>{errors.password}</span>
              </p>
            )}
          </div>

          {/* FIELD 4: Confirm Password */}
          <div>
            <label className="block text-xs font-semibold text-[#D1D5DB] mb-0.5">
              {isHindi ? 'पासवर्ड की पुष्टि करें' : 'Confirm Password'}
            </label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF]" />
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  if (errors.confirmPassword) setErrors((prev) => ({ ...prev, confirmPassword: null }));
                }}
                placeholder={isHindi ? 'अपने पासवर्ड की दोबारा पुष्टि करें' : 'Confirm your password'}
                className={`w-full bg-[#050D18]/80 border ${
                  errors.confirmPassword ? 'border-red-500/80 focus:border-red-500' : 'border-white/15 focus:border-[#F5B942]'
                } rounded-xl pl-10 pr-10 py-1.5 text-xs sm:text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-[#F5B942]/40 transition-colors`}
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                title={showConfirmPassword ? (isHindi ? 'पासवर्ड छिपाएं' : 'Hide password') : (isHindi ? 'पासवर्ड दिखाएं' : 'Show password')}
              >
                {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {errors.confirmPassword && (
              <p className="text-[11px] text-red-400 mt-0.5 flex items-center gap-1 font-medium">
                <AlertCircle className="w-3 h-3" />
                <span>{errors.confirmPassword}</span>
              </p>
            )}
          </div>

          {/* FIELD 5: Date of Birth */}
          <div>
            <label className="block text-xs font-semibold text-[#D1D5DB] mb-0.5">
              {isHindi ? 'जन्म तिथि' : 'Date of Birth'}
            </label>
            <div className="relative">
              <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF]" />
              <input
                type="date"
                value={dateOfBirth}
                max={new Date().toISOString().split('T')[0]}
                onChange={(e) => {
                  setDateOfBirth(e.target.value);
                  if (errors.dateOfBirth) setErrors((prev) => ({ ...prev, dateOfBirth: null }));
                }}
                className={`w-full bg-[#050D18]/80 border ${
                  errors.dateOfBirth ? 'border-red-500/80 focus:border-red-500' : 'border-white/15 focus:border-[#F5B942]'
                } rounded-xl pl-10 pr-3.5 py-1.5 text-xs sm:text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-[#F5B942]/40 transition-colors scheme-dark`}
              />
            </div>
            {errors.dateOfBirth && (
              <p className="text-[11px] text-red-400 mt-0.5 flex items-center gap-1 font-medium">
                <AlertCircle className="w-3 h-3" />
                <span>{errors.dateOfBirth}</span>
              </p>
            )}
          </div>

          {/* FIELD 6: Select Your Interest */}
          <div>
            <label className="block text-xs font-semibold text-[#D1D5DB] mb-0.5">
              {isHindi ? 'अपनी रुचि का चयन करें' : 'Select Your Interest'}
            </label>
            <div className="relative">
              <BookOpen className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF] pointer-events-none" />
              <select
                value={interest}
                onChange={(e) => {
                  setInterest(e.target.value);
                  if (errors.interest) setErrors((prev) => ({ ...prev, interest: null }));
                }}
                className={`w-full bg-[#050D18]/90 border ${
                  errors.interest ? 'border-red-500/80 focus:border-red-500' : 'border-white/15 focus:border-[#F5B942]'
                } rounded-xl pl-10 pr-10 py-1.5 text-xs sm:text-sm text-white focus:outline-none focus:ring-1 focus:ring-[#F5B942]/40 transition-colors appearance-none cursor-pointer`}
              >
                <option value="" disabled className="bg-[#071827] text-gray-400">
                  {isHindi ? 'अपनी मुख्य रुचि चुनें' : 'Choose your main interest'}
                </option>
                {PERMITTED_INTERESTS_DATA.map((item) => (
                  <option key={item.value} value={item.value} className="bg-[#071827] text-white py-1">
                    {isHindi ? item.labelHi : item.labelEn}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>
            {errors.interest && (
              <p className="text-[11px] text-red-400 mt-0.5 flex items-center gap-1 font-medium">
                <AlertCircle className="w-3 h-3" />
                <span>{errors.interest}</span>
              </p>
            )}
          </div>

          {/* FIELD 7: Terms & Conditions Checkbox */}
          <div className="pt-0.5">
            <div className="flex items-start gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setAcceptedTerms(!acceptedTerms);
                  if (errors.acceptedTerms) setErrors((prev) => ({ ...prev, acceptedTerms: null }));
                }}
                className={`w-4 h-4 mt-0.5 rounded border flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                  acceptedTerms
                    ? 'bg-[#F5B942] border-[#F5B942] text-[#050D18]'
                    : 'bg-[#050D18] border-white/25 text-transparent'
                }`}
              >
                <Check className="w-3 h-3 stroke-[3]" />
              </button>
              <span className="text-[11px] sm:text-xs text-[#D1D5DB] leading-tight">
                {isHindi ? (
                  <>
                    मैं{' '}
                    <button
                      type="button"
                      onClick={() => setModalContent('terms')}
                      className="text-[#F5B942] hover:underline font-semibold"
                    >
                      नियम और शर्तों
                    </button>{' '}
                    तथा{' '}
                    <button
                      type="button"
                      onClick={() => setModalContent('privacy')}
                      className="text-[#F5B942] hover:underline font-semibold"
                    >
                      गोपनीयता नीति
                    </button>{' '}
                    से सहमत हूँ
                  </>
                ) : (
                  <>
                    I agree to the{' '}
                    <button
                      type="button"
                      onClick={() => setModalContent('terms')}
                      className="text-[#F5B942] hover:underline font-semibold"
                    >
                      Terms & Conditions
                    </button>{' '}
                    and{' '}
                    <button
                      type="button"
                      onClick={() => setModalContent('privacy')}
                      className="text-[#F5B942] hover:underline font-semibold"
                    >
                      Privacy Policy
                    </button>
                  </>
                )}
              </span>
            </div>
            {errors.acceptedTerms && (
              <p className="text-[11px] text-red-400 mt-0.5 flex items-center gap-1 font-medium">
                <AlertCircle className="w-3 h-3" />
                <span>{errors.acceptedTerms}</span>
              </p>
            )}
          </div>

          {/* CREATE ACCOUNT BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full flex items-center justify-center gap-2 py-2.5 sm:py-3 rounded-xl bg-gradient-to-r from-[#F5B942] to-[#E9A52D] hover:from-[#FDE047] hover:to-[#F5B942] text-[#050D18] font-bold text-xs sm:text-sm tracking-wide shadow-[0_4px_18px_rgba(245,185,66,0.35)] hover:shadow-[0_6px_25px_rgba(245,185,66,0.5)] hover:scale-[1.01] active:scale-[0.99] transition-all duration-200 mt-2 cursor-pointer ${
              loading ? 'opacity-70 cursor-not-allowed' : ''
            }`}
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>{isHindi ? 'भारतवर्ष डेटाबेस में सहेजा जा रहा है...' : 'Saving to BharatVerse Database...'}</span>
              </>
            ) : (
              <>
                <span>{isHindi ? 'खाता बनाएं' : 'Create Account'}</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* SEPARATOR: OR */}
        <div className="relative my-2.5 flex items-center justify-center">
          <div className="w-full border-t border-white/10" />
          <span className="absolute bg-[#071827] px-3 text-[11px] font-semibold text-[#9CA3AF] uppercase tracking-wider">
            {isHindi ? 'या' : 'OR'}
          </span>
        </div>

        {/* SOCIAL REGISTRATION BUTTONS */}
        <div className="space-y-1.5">
          {/* Google Button */}
          <button
            type="button"
            disabled={googleLoading || githubLoading || loading}
            onClick={() => handleSocialClick('Google')}
            className="w-full flex items-center justify-center gap-2 py-2 rounded-xl border border-white/15 hover:border-white/30 bg-[#050D18]/70 hover:bg-[#050D18] text-white text-xs font-semibold transition-all duration-200 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {googleLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-[#F5B942]" />
                <span className="text-[#F5B942]">{isHindi ? 'Google से जुड़ रहा है...' : 'Connecting with Google...'}</span>
              </>
            ) : (
              <>
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path
                    fill="#EA4335"
                    d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.4 9 5 12 5z"
                  />
                  <path
                    fill="#4285F4"
                    d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.8z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.6 14.8c-.2-.7-.4-1.4-.4-2.2s.2-1.5.4-2.2L1.9 7.5C.7 9.8 0 12.4 0 15.2s.7 5.4 1.9 7.7l3.7-2.9z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23.5c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.4-6.4-5.2L1.9 16.5C3.7 20.2 7.5 23.5 12 23.5z"
                  />
                </svg>
                <span>{isHindi ? 'Google के साथ जारी रखें' : 'Continue with Google'}</span>
              </>
            )}
          </button>

          {/* GitHub Button */}
          <button
            type="button"
            disabled={googleLoading || githubLoading || loading}
            onClick={() => handleSocialClick('GitHub')}
            className="w-full flex items-center justify-center gap-2 py-2 rounded-xl border border-white/15 hover:border-white/30 bg-[#050D18]/70 hover:bg-[#050D18] text-white text-xs font-semibold transition-all duration-200 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {githubLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-[#F5B942]" />
                <span className="text-[#F5B942]">{isHindi ? 'GitHub से जुड़ रहा है...' : 'Connecting with GitHub...'}</span>
              </>
            ) : (
              <>
                <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
                <span>{isHindi ? 'GitHub के साथ जारी रखें' : 'Continue with GitHub'}</span>
              </>
            )}
          </button>
        </div>

        {/* LOGIN NAVIGATION */}
        <div className="mt-2.5 text-center text-xs text-[#D1D5DB]">
          <span>{isHindi ? 'पहले से खाता है? ' : 'Already have an account? '}</span>
          <Link
            to="/login"
            className="text-[#F5B942] hover:text-[#E9A52D] font-bold hover:underline ml-1"
          >
            {isHindi ? 'यहाँ लॉगिन करें' : 'Login Here'}
          </Link>
        </div>

        {/* Traditional Indian decorative golden border at bottom */}
        <div className="absolute bottom-0 inset-x-0 h-1.5 bg-gradient-to-r from-transparent via-[#F5B942] to-transparent opacity-80" />
      </div>
    </div>
  );
};

export default RegisterForm;
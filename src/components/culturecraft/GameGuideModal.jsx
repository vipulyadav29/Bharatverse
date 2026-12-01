import React from 'react';
import { X, Landmark, Wheat, Swords, Sparkles, ArrowRightLeft, BookMarked } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const GameGuideModal = ({ isOpen, onClose }) => {
  const { isHindi } = useLanguage();
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 animate-in fade-in duration-200 text-left"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-3xl bg-gradient-to-b from-[#091e36] to-[#071829] border border-[#F5B942]/40 shadow-2xl p-6 sm:p-8 space-y-5 max-h-[85vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2.5">
            <Landmark className="w-6 h-6 text-[#F5B942]" />
            <h3 className="text-xl font-bold text-white font-serif">
              {isHindi ? 'संस्कृति शिल्प साम्राज्यिक मार्गदर्शिका' : 'CultureCraft Imperial Guide'}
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

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto space-y-4 pr-1 text-xs sm:text-sm text-gray-300 scrollbar-thin">
          <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 space-y-1">
            <h4 className="font-bold text-[#F5B942] flex items-center gap-2">
              <Wheat className="w-4 h-4 text-amber-400" />
              {isHindi ? '१. संसाधन उत्पादन एवं संरक्षण' : '1. Resource Generation & Preservation'}
            </h4>
            <p className="text-xs text-gray-300 leading-relaxed">
              {isHindi
                ? 'आपका साम्राज्य निरंतर अन्न, काष्ठ, पाषाण, स्वर्ण, प्रजा और ज्ञान का उत्पादन करता है। सूखे से अन्न बचाने के लिए अन्नागार का उन्नयन करें और स्वर्ण संग्रह बढ़ाने के लिए व्यापारी बाज़ार का निर्माण करें।'
                : 'Your empire continuously produces Food, Wood, Stone, Gold, Population, and Culture on the server. Upgrade your Granary to shield food stores against drought and build Bazaars to accelerate gold coin accumulation.'}
            </p>
          </div>

          <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 space-y-1">
            <h4 className="font-bold text-[#F5B942] flex items-center gap-2">
              <Landmark className="w-4 h-4 text-purple-400" />
              {isHindi ? '२. प्रांतीय संरचनाएँ एवं उन्नयन' : '2. Provincial Structures & Upgrades'}
            </h4>
            <p className="text-xs text-gray-300 leading-relaxed">
              {isHindi
                ? 'मानचित्र पर सीधे खेत, मंदिर, छावनी और विद्यापीठ का निर्माण करें। प्रत्येक स्तर से उत्पादन बढ़ता है और प्रजा की प्रसन्नता व बुनियादी ढाँचे में वृद्धि होती है।'
                : 'Construct farms, temples, barracks, and universities directly on the interactive map. Each structure level unlocks higher production rates and boosts imperial happiness and infrastructure statistics.'}
            </p>
          </div>

          <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 space-y-1">
            <h4 className="font-bold text-[#F5B942] flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              {isHindi ? '३. शोध एवं नवाचार' : '3. Research Innovations'}
            </h4>
            <p className="text-xs text-gray-300 leading-relaxed">
              {isHindi
                ? '४ आधारभूत विद्याओं में निपुणता प्राप्त करें: उन्नत नहरें (+२५% अन्न), उन्नत व्यापारिक मार्ग (+२० स्वर्ण/मिनट), शिक्षा प्रणाली (+२५ संस्कृति/मिनट), और धनुर्वेद सैन्य प्रशिक्षण (+२०% सैन्य शक्ति)।'
                : 'Master the 4 foundational sciences: Improved Canals (+25% Food), Advanced Trade Routes (+20 Gold/min), Education System (+25 Culture/min), and Dhanurveda Military Training (+20% Military).'}
            </p>
          </div>

          <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 space-y-1">
            <h4 className="font-bold text-[#F5B942] flex items-center gap-2">
              <ArrowRightLeft className="w-4 h-4 text-emerald-400" />
              {isHindi ? '४. व्यापारिक काफिले एवं वस्तु-विनिमय' : '4. Caravan Barter & Trade Routes'}
            </h4>
            <p className="text-xs text-gray-300 leading-relaxed">
              {isHindi
                ? 'अधिशेष अनाज, काष्ठ और पाषाण का व्यापारिक काफिलों के साथ विनिमय करके दुर्लभ स्वर्ण मुद्राएँ और पवित्र शास्त्र प्राप्त करें।'
                : 'Exchange surplus grains, timber, and sandstone with allied merchant caravans to acquire rare gold coinage and sacred scriptures.'}
            </p>
          </div>

          <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 space-y-1">
            <h4 className="font-bold text-[#F5B942] flex items-center gap-2">
              <BookMarked className="w-4 h-4 text-orange-400" />
              {isHindi ? '५. साम्राज्यिक नीतियाँ एवं राजधर्म' : '5. Imperial Policies & Dharma'}
            </h4>
            <p className="text-xs text-gray-300 leading-relaxed">
              {isHindi
                ? 'धार्मिक कल्याण, साम्राज्यिक राजमार्ग या नौसैनिक विस्तार जैसे ३ शाही शासनादेश लागू करके अपने साम्राज्य को नई ऊँचाइयों पर ले जाएं।'
                : 'Enact up to 3 imperial edicts such as Dharmic Welfare, Imperial Roadways, or Maritime Expansion to align your civilizational focus with your strategic goals.'}
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-2 border-t border-white/10 text-right">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2 rounded-xl bg-gradient-to-r from-[#F5B942] to-[#E9A52D] text-[#050D18] font-bold text-xs"
          >
            {isHindi ? 'समझ गया, महाराज' : 'Understood, Your Majesty'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default GameGuideModal;

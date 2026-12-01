import React, { useState } from 'react';
import { Bookmark, ExternalLink, Trash2, Filter, BookOpen, Landmark, Compass, Gamepad2 } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const getCategories = (isHindi) => [
  { id: 'all', label: isHindi ? 'सभी सहेजे गए' : 'All Saved' },
  { id: 'History', label: isHindi ? 'कहानियां एवं विषय' : 'Stories & Topics' },
  { id: 'Monuments', label: isHindi ? 'स्मारक' : 'Monuments' },
  { id: 'Quests', label: isHindi ? 'अभियान' : 'Quests' },
  { id: 'Games', label: isHindi ? 'खेल' : 'Games' },
];

const SavedItemsTab = ({ savedItems = [], onRemoveItem }) => {
  const { isHindi } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const categories = getCategories(isHindi);

  const filteredItems = selectedCategory === 'all'
    ? savedItems
    : savedItems.filter((item) =>
        item.category?.toLowerCase().includes(selectedCategory.toLowerCase()) ||
        item.itemType?.toLowerCase() === selectedCategory.toLowerCase()
      );

  return (
    <div className="rounded-3xl border border-white/10 bg-[#071829] shadow-lg p-6 text-left space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <Bookmark className="w-5 h-5 text-[#F5B942]" />
            <h3 className="text-xl font-bold text-white font-serif tracking-tight">
              {isHindi ? 'सहेजी गई विरासत सामग्री' : 'Saved Heritage Items'}
            </h3>
          </div>
          <p className="text-xs text-gray-400 mt-0.5">
            {isHindi
              ? 'ऐतिहासिक लेखों, 3D स्मारकों, अभियानों और खेलों का व्यक्तिगत संग्रह।'
              : 'Personal archive of curated historical articles, 3D monuments, quests, and games.'}
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                selectedCategory === cat.id
                  ? 'bg-[#F5B942] text-black font-bold shadow'
                  : 'bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white border border-white/5'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Saved Items */}
      {filteredItems.length === 0 ? (
        <div className="p-12 rounded-2xl bg-white/5 border border-white/5 text-center space-y-2">
          <Bookmark className="w-8 h-8 text-gray-500 mx-auto" />
          <h4 className="text-sm font-bold text-white">
            {isHindi ? 'कोई सहेजी गई सामग्री नहीं मिली' : 'No Saved Items Found'}
          </h4>
          <p className="text-xs text-gray-400 max-w-sm mx-auto">
            {isHindi
              ? 'आपने इस श्रेणी में अभी कोई सामग्री सहेजी नहीं है। अपना संग्रह बनाने के लिए किसी भी स्मारक, कहानी या अभियान पर "सहेजें" पर क्लिक करें।'
              : 'You haven\'t bookmarked any heritage items in this category yet. Click "Save" on any monument, story, or quest to build your collection.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredItems.map((item) => (
            <div
              key={item._id}
              className="rounded-2xl border border-white/10 bg-white/5 hover:border-[#F5B942]/50 transition-all overflow-hidden flex flex-col justify-between group"
            >
              <div className="relative h-32 w-full overflow-hidden bg-black/50">
                <img
                  src={item.image || '/assets/card-learn-history-clean.png'}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  onError={(e) => {
                    e.target.src = '/assets/card-learn-history-clean.png';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071829] via-transparent to-transparent" />
                <span className="absolute top-2 left-2 px-2.5 py-0.5 rounded-full bg-black/60 backdrop-blur-md text-[#F5B942] text-[10px] font-bold border border-[#F5B942]/30 uppercase">
                  {item.category || item.itemType}
                </span>
              </div>

              <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="text-sm font-bold text-white group-hover:text-[#F5B942] transition-colors line-clamp-1">
                    {item.title}
                  </h4>
                  <p className="text-xs text-gray-300 line-clamp-2 mt-1 leading-relaxed">
                    {item.description || (isHindi ? 'व्यक्तिगत प्रोफ़ाइल में सहेजी गई विरासत सामग्री।' : 'Curated heritage asset saved to personal profile.')}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                  <a
                    href={item.link || '/dashboard'}
                    className="inline-flex items-center gap-1 text-xs text-[#F5B942] hover:text-amber-300 font-semibold"
                  >
                    <span>{isHindi ? 'खोलें' : 'Open Item'}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>

                  <button
                    type="button"
                    onClick={() => onRemoveItem(item._id)}
                    className="p-1.5 rounded-lg text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
                    title={isHindi ? 'सहेजी गई सूची से हटाएं' : 'Remove from saved items'}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SavedItemsTab;
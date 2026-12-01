import React from 'react';
import { Palette, Sparkles, MapPin, Calendar, ExternalLink } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { getHistoricalItemImage, getCategoryArchitecturalFallback } from '../../utils/historicalImageMap';

const ArtArchitectureSection = ({ artArchitecture, periodTitle = 'This Historical Period', onOpenImage }) => {
  const { isHindi } = useLanguage();

  const title = artArchitecture?.title || (isHindi ? 'कला, स्थापत्य, मूर्तिकला एवं स्मारक धरोहर' : 'Art, Architecture, Sculptural Mastery & Monumental Heritage');
  const subtitle =
    artArchitecture?.subtitle ||
    (isHindi
      ? `${periodTitle} के प्रमुख स्थापत्य चमत्कार, मूर्तिकला अभिव्यक्तियाँ, शैलकृत स्मारक और सौंदर्यशास्त्रीय परंपराएं।`
      : `Signature architectural masterworks, sculptural expressions, rock-cut monuments, and aesthetic idioms of the ${periodTitle}.`);

  const defaultArtworks = isHindi
    ? [
        {
          title: 'भव्य नागरिक एवं मंदिर स्थापत्य',
          category: 'संरचनात्मक स्थापत्य',
          site: 'प्रमुख महानगरीय केंद्र',
          dating: 'ऐतिहासिक युग',
          image: '/assets/topics/indian-temple-architecture.jpg',
          summary: 'उन्नत स्थानिक ज्यामिति, सुदृढ़ पत्थर चिनाई और अनुपातिक नगर योजना को प्रदर्शित करती स्थापत्य कला।',
        },
        {
          title: 'मूर्तिकला एवं धातुकर्म कृतियां',
          category: 'मूर्तिकला एवं धातुशिल्प',
          site: 'क्षेत्रीय उत्खनन स्थल',
          dating: 'शास्त्रीय युग',
          image: '/assets/monument-ellora-caves.jpg',
          summary: 'सजीव प्राकृतिक भावभंगिमा, आध्यात्मिक शांति और बारीक अलंकरण को दर्शाती उत्कृष्ट मूर्तिकला।',
        },
      ]
    : [
        {
          title: 'Monumental Civic & Temple Architecture',
          category: 'Structural Architecture',
          site: 'Major Metropolitan Center',
          dating: 'Historical Epoch',
          image: '/assets/topics/indian-temple-architecture.jpg',
          summary:
            'Architectural engineering reflecting advanced spatial geometry, durable masonry construction, and harmonious proportioned planning.',
        },
        {
          title: 'Sculptural & Metallurgical Masterpieces',
          category: 'Plastic Arts & Metallurgy',
          site: 'Regional Discovery Site',
          dating: 'Classical Epoch',
          image: '/assets/monument-ellora-caves.jpg',
          summary:
            'Sculptural artistry capturing refined physiological naturalism, spiritual tranquility, and intricate ornamental detailing.',
        },
      ];

  const artworks = (artArchitecture?.masterworks && artArchitecture.masterworks.length > 0)
    ? artArchitecture.masterworks
    : defaultArtworks;

  return (
    <section id="art" className="scroll-mt-32 space-y-8 text-left">
      {/* Section Header */}
      <div className="border-b border-white/10 pb-4">
        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#F5B942] font-mono font-bold mb-1">
          <Palette className="w-3.5 h-3.5" />
          <span>{isHindi ? 'सौंदर्य एवं स्थापत्य स्मारक' : 'Aesthetic & Structural Monumentality'}</span>
        </div>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-white tracking-tight">
          {title}
        </h2>
        <p className="text-sm sm:text-base text-gray-400 mt-1 max-w-3xl">
          {subtitle}
        </p>
      </div>

      {/* Artworks & Monuments Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {artworks.map((item, idx) => {
          const displayImg = getHistoricalItemImage(item.title, item.image);
          return (
          <div
            key={item.title || idx}
            className="group rounded-2xl bg-[#071526] border border-white/10 hover:border-[#F5B942]/40 overflow-hidden shadow-lg transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
          >
            <div>
              {/* Image Preview Container */}
              <div
                className="relative aspect-[16/10] w-full overflow-hidden bg-black/40 cursor-pointer"
                onClick={() => onOpenImage && onOpenImage(displayImg)}
              >
                <img
                  src={displayImg}
                  alt={item.title}
                  className="w-full h-full object-cover object-center filter brightness-90 group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    e.currentTarget.src = getCategoryArchitecturalFallback(item.title || item.category);
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071526] via-transparent to-transparent opacity-80" />
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#050D18]/80 backdrop-blur-md border border-[#F5B942]/30 text-[10px] font-mono font-bold text-[#F5B942] uppercase">
                  {item.category}
                </div>
              </div>

              {/* Textual Content */}
              <div className="p-5 space-y-2.5">
                <h3 className="text-lg font-serif font-bold text-white group-hover:text-[#F5B942] transition-colors leading-snug">
                  {item.title}
                </h3>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-gray-400 font-mono">
                  {item.site && (
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-emerald-400" />
                      <span>{item.site}</span>
                    </span>
                  )}
                  {item.dating && (
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-[#F5B942]" />
                      <span>{item.dating}</span>
                    </span>
                  )}
                </div>

                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-sans line-clamp-4">
                  {item.summary || item.description}
                </p>
              </div>
            </div>
          </div>
        );
        })}
      </div>
    </section>
  );
};

export default ArtArchitectureSection;

import React from 'react';
import { Camera, ZoomIn, MapPin, Calendar } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { getHistoricalItemImage } from '../../utils/historicalImageMap';

const HistoricalGallerySection = ({ gallery = [], periodTitle = 'This Era', onOpenImage }) => {
  const { isHindi } = useLanguage();

  const defaultGallery = isHindi
    ? [
        {
          url: '/assets/topics/indus-valley-civilization.jpg',
          title: 'विशाल स्नानागार के अवशेष',
          site: 'मोहनजोदड़ो, सिंध',
          dating: 'लगभग 2500 ईसा पूर्व',
          category: 'जल स्थापत्य',
          source: 'पुरातत्व सर्वेक्षण / यूनेस्को विश्व धरोहर',
          caption: 'डामर-सील पकी ईंटों, सीढ़ियों और आसपास के वस्त्र-परिवर्तन कक्षों से निर्मित भूमिगत सार्वजनिक अनुष्ठानिक स्नानागार।',
        },
        {
          url: '/assets/monument-harappa.jpg',
          title: 'हड़प्पा पुरातात्विक उत्खनन',
          site: 'हड़प्पा, पंजाब',
          dating: 'लगभग 2600 ईसा पूर्व',
          category: 'नगरीय स्थापत्य',
          source: 'भारतीय पुरातत्व सर्वेक्षण (ASI)',
          caption: 'पकी ईंटों के आवासीय भवन, ग्रिड-नियोजित गलियां और अन्न भंडार पोडियम के अवशेष।',
        },
        {
          url: '/assets/topics/ancient-indian-science.jpg',
          title: 'प्राचीन कांस्य एवं धातुकर्म कला',
          site: 'मोहनजोदड़ो',
          dating: 'लगभग 2500 ईसा पूर्व',
          category: 'सूक्ष्म धातुकर्म मूर्तिकला',
          source: 'राष्ट्रीय संग्रहालय, नई दिल्ली',
          caption: 'मोम-ढलाई (Lost-wax) तकनीक से निर्मित उत्कृष्ट धातुशिल्प एवं वैज्ञानिक कलाकृतियां।',
        },
        {
          url: '/assets/topics/indian-culture-traditions.jpg',
          title: 'पशुपति मुहर एवं सिंधु लिपि',
          site: 'मोहनजोदड़ो',
          dating: 'लगभग 2400 ईसा पूर्व',
          category: 'उत्कीर्ण मुद्रा (सील)',
          source: 'राष्ट्रीय संग्रहालय, नई दिल्ली',
          caption: 'पशुओं से घिरे योगासन में बैठे एक सींग वाले देवता को दर्शाती नक्काशीदार सेलखड़ी मुहर, जिसके शीर्ष पर चित्रात्मक लिपि है।',
        },
        {
          url: '/assets/monument-dholavira.jpg',
          title: 'शैलकृत जल संचयन जलाशय',
          site: 'धोलावीरा, गुजरात',
          dating: 'लगभग 2600–2200 ईसा पूर्व',
          category: 'हाइड्रोलिक इंजीनियरिंग',
          source: 'भारतीय पुरातत्व सर्वेक्षण (ASI)',
          caption: 'कच्छ के महान रण में मौसमी मानसूनी वर्षा के संचयन के लिए पत्थरों को काटकर बनाए गए विशाल जल संरक्षण जलाशय।',
        },
        {
          url: '/assets/monument-dholavira.jpg',
          title: 'ज्वारीय गोदीवाड़ा एवं जल-कपाट',
          site: 'लोथल, गुजरात',
          dating: 'लगभग 2400 ईसा पूर्व',
          category: 'समुद्री गोदीवाड़ा (डॉकयार्ड)',
          source: 'भारतीय पुरातत्व सर्वेक्षण (ASI)',
          caption: 'प्राचीन भोगवा नदी और अरब सागर से जुड़ा विश्व का प्रथम वैज्ञानिक रूप से निर्मित ज्वारीय गोदीवाड़ा।',
        },
      ]
    : [
        {
          url: '/assets/topics/indus-valley-civilization.jpg',
          title: 'The Great Bath Ruins',
          site: 'Mohenjo-daro, Sindh',
          dating: 'c. 2500 BCE',
          category: 'Hydraulic Architecture',
          source: 'Archaeological Survey of Pakistan / UNESCO World Heritage',
          caption: 'The subterranean ritual public bath built with bitumen-sealed baked bricks, flight of steps, and surrounding changing rooms.',
        },
        {
          url: '/assets/monument-harappa.jpg',
          title: 'Harappan Metropolitan Ruins',
          site: 'Harappa, Punjab',
          dating: 'c. 2600 BCE',
          category: 'Urban Civil Architecture',
          source: 'Archaeological Survey of India',
          caption: 'Standardized baked brick residential quarters, orthogonal streets, and public granary platforms.',
        },
        {
          url: '/assets/topics/ancient-indian-science.jpg',
          title: 'Ancient Metallurgy & Craft',
          site: 'Mohenjo-daro',
          dating: 'c. 2500 BCE',
          category: 'Lost-Wax Metallurgy',
          source: 'National Museum, New Delhi, India',
          caption: 'Masterpieces of prehistoric metallurgy, precision chert weights, and lapidary carnelian bead craft.',
        },
        {
          url: '/assets/topics/indian-culture-traditions.jpg',
          title: 'Pashupati Seal & Indus Script',
          site: 'Mohenjo-daro',
          dating: 'c. 2400 BCE',
          category: 'Intaglio Stamp Seal',
          source: 'National Museum, New Delhi',
          caption: 'Carved steatite intaglio seal featuring a seated horned figure flanked by animals, crowned with pictographic script.',
        },
        {
          url: '/assets/monument-dholavira.jpg',
          title: 'Rock-Cut Cascading Reservoirs',
          site: 'Dholavira, Gujarat',
          dating: 'c. 2600–2200 BCE',
          category: 'Hydraulic Engineering',
          source: 'Archaeological Survey of India (ASI)',
          caption: 'Enormous stone-cut water conservation tanks engineered to harvest seasonal monsoon run-off in the Great Rann of Kutch.',
        },
        {
          url: '/assets/monument-dholavira.jpg',
          title: 'Tidal Basin & Sluice Channel',
          site: 'Lothal, Gujarat',
          dating: 'c. 2400 BCE',
          category: 'Maritime Dockyard',
          source: 'Archaeological Survey of India (ASI)',
          caption: 'The world’s earliest scientifically engineered tidal dockyard connecting to the ancient Bhogava River and Arabian Sea.',
        },
      ];

  const galleryItems = gallery.length > 0 ? gallery : defaultGallery;

  return (
    <section id="gallery" className="scroll-mt-32 space-y-8 text-left">
      {/* Section Header */}
      <div className="border-b border-white/10 pb-4">
        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#F5B942] font-mono font-bold mb-1">
          <Camera className="w-3.5 h-3.5" />
          <span>{isHindi ? 'पुरातात्विक चित्र अभिलेख' : 'Archaeological Visual Record'}</span>
        </div>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-white tracking-tight">
          {isHindi ? 'ऐतिहासिक अवशेष एवं स्थल चित्र दीर्घा' : 'Historical Relic & Site Gallery'}
        </h2>
        <p className="text-sm sm:text-base text-gray-400 mt-1 max-w-3xl">
          {isHindi
            ? 'उच्च-परिभाषा लाइटबॉक्स दृश्य में देखने के लिए किसी भी पुरातात्विक अवशेष या उत्खनन चित्र पर क्लिक करें।'
            : 'Click any archaeological relic or excavation landscape to inspect in high-definition lightbox modal view.'}
        </p>
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {galleryItems.map((item, idx) => {
          const displayUrl = getHistoricalItemImage(item.title, item.url || item.image);
          return (
          <div
            key={item.title || idx}
            onClick={() => onOpenImage && onOpenImage({ ...item, url: displayUrl })}
            className="group relative rounded-2xl overflow-hidden bg-[#071322] border border-white/10 hover:border-[#F5B942]/50 shadow-lg cursor-pointer transition-all duration-300 hover:-translate-y-1"
          >
            {/* Image */}
            <div className="aspect-[4/3] w-full overflow-hidden bg-black/40">
              <img
                src={displayUrl}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-95"
                onError={(e) => {
                  e.currentTarget.src = '/assets/topics/indus-valley-civilization.jpg';
                }}
              />
            </div>

            {/* Hover Floating Action Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#050D18] via-[#050D18]/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
              <div className="flex items-center justify-between text-xs font-mono text-[#F5B942] mb-1">
                <span className="uppercase font-bold tracking-wider">{item.category}</span>
                <span className="flex items-center gap-1">
                  <ZoomIn className="w-3.5 h-3.5" />
                  {isHindi ? 'विस्तार से देखें' : 'Inspect'}
                </span>
              </div>
              <h4 className="text-base font-serif font-bold text-white leading-tight mb-1">
                {item.title}
              </h4>
              <p className="text-xs text-gray-300 line-clamp-2 leading-relaxed">
                {item.caption || item.desc || item.description}
              </p>
              <div className="flex items-center gap-3 mt-2 text-[10px] text-gray-400 font-mono">
                {item.site && (
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-[#F5B942]" />
                    {item.site}
                  </span>
                )}
                {item.dating && (
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-cyan-400" />
                    {item.dating}
                  </span>
                )}
              </div>
            </div>

            {/* Default Caption on Card Footer */}
            <div className="p-4 border-t border-white/5 space-y-1 group-hover:hidden">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-serif font-bold text-white truncate">
                  {item.title}
                </h4>
                <span className="text-[10px] font-mono text-[#F5B942] uppercase shrink-0">
                  {item.category}
                </span>
              </div>
              <p className="text-xs text-gray-400 line-clamp-1">
                {item.caption || item.desc}
              </p>
            </div>
          </div>
        );
        })}
      </div>
    </section>
  );
};

export default HistoricalGallerySection;

import React, { useState } from 'react';
import { MapPin, Globe2, Compass, Layers, Check } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const GeographySitesSection = ({ sites = [], regionDescription, periodTitle = 'This Historical Period' }) => {
  const [selectedSite, setSelectedSite] = useState(0);
  const { isHindi } = useLanguage();

  const defaultSites = isHindi
    ? [
        {
          name: 'हड़प्पा',
          location: 'साहीवाल जिला, पंजाब, पाकिस्तान',
          river: 'रावी नदी',
          discoveryYear: '1921 (दयाराम साहनी)',
          image: '/assets/monument-harappa.jpg',
          features: [
            'हवादार गलियारों के साथ एक पंक्ति में बने छह विशाल अन्नागार',
            'कब्रिस्तान R37 और कब्रिस्तान H के शवाधान',
            'सजीव मांसपेशियों को प्रदर्शित करता लाल बलुआ पत्थर का मानव धड़',
            'अनाज कूटने के लिए वृत्ताकार ईंटों के चबूतरे',
            'अन्नागार परिसर के समीप कारीगरों के आवास',
          ],
          description: 'खोजा गया प्रथम स्थल जिसने संपूर्ण सभ्यता को अपना नाम दिया। रावी नदी के व्यापारिक मार्गों पर स्थित हड़प्पा एक विशाल उत्तरी प्रवेश द्वार था।',
        },
        {
          name: 'मोहनजोदड़ो (मृतकों का टीला)',
          location: 'लरकाना जिला, सिंध, पाकिस्तान',
          river: 'सिंधु नदी',
          discoveryYear: '1922 (राखालदास बनर्जी)',
          image: '/assets/topics/indus-valley-civilization.jpg',
          features: [
            'विशाल स्नानागार: बिटुमेन (डामर) से जलरोधी सार्वजनिक अनुष्ठानिक जलाशय',
            'उन्नत वायु संचार नलिकाओं वाला विशाल अन्नागार',
            'कांस्य नर्तकी की मूर्ति (मोम-ढलाई शिल्प का उत्कृष्ट नमूना)',
            'सेलखड़ी का पुरोहित-राजा की आवक्ष प्रतिमा',
            'सभा भवन और पुरोहितों का महाविद्यालय',
          ],
          description: 'कांस्य युग के विशालतम महानगरों में से एक, जिसमें 40,000 नागरिक भूमिगत पक्की ईंटों की स्वच्छता प्रणाली के साथ निवास करते थे।',
        },
        {
          name: 'धोलावीरा',
          location: 'खादिर बेट, कच्छ जिला, गुजरात, भारत',
          river: 'मनहर एवं मनसर मौसमी जलधाराएं',
          discoveryYear: '1968 (जे.पी. जोशी), उत्खनन: आर.एस. बिष्ट',
          image: '/assets/monument-dholavira.jpg',
          features: [
            'त्रि-स्तरीय नगर योजना: दुर्ग (सिटाडेल), मध्यम नगर और निचला नगर',
            'जल संचयन इंजीनियरिंग: चट्टानों को काटकर बनाए गए 16 विशाल जलाशय',
            'उत्तरी द्वार के पास 10 अक्षरों वाला सिंधु साइनबोर्ड शिलालेख',
            'पॉलिशदार बलुआ पत्थर की चिनाई और स्तंभों के आधार',
            'भव्य औपचारिक क्रीड़ांगन (स्टेडियम)',
          ],
          description: 'कच्छ के रण के एक द्वीप पर स्थित वास्तुकला का चमत्कार, जो यूनेस्को विश्व धरोहर प्रमाणित जल संरक्षण प्रणाली के लिए प्रसिद्ध है।',
        },
        {
          name: 'लोथल',
          location: 'अहमदाबाद जिला, गुजरात, भारत',
          river: 'भोगवा नदी (भाल क्षेत्र)',
          discoveryYear: '1954 (एस.आर. राव)',
          image: '/assets/monument-dholavira.jpg',
          features: [
            'विश्व की प्राचीनतम ज्वारीय गोदीवाड़ा (डॉकयार्ड - 214 × 36 मीटर)',
            'अंतरराष्ट्रीय समुद्री व्यापार की पुष्टि करने वाली फारस की खाड़ी की मुहर',
            'कार्नेलियन और सेलखड़ी के सूक्ष्म मनकों का निर्माण कारखाना',
            'युग्म शवाधान जो विशिष्ट अंत्येष्टि प्रथाओं को दर्शाते हैं',
            'सटीक ज्यामितीय और नौसैनिक माप हेतु हाथीदांत का पैमाना',
          ],
          description: 'हड़प्पा सभ्यता का प्रमुख बंदरगाह एवं औद्योगिक विनिर्माण केंद्र, जो मेसोपोटामिया, माकन और फारस की खाड़ी से जुड़ा था।',
        },
        {
          name: 'कालीबंगन (काली चूड़ियाँ)',
          location: 'हनुमानगढ़ जिला, राजस्थान, भारत',
          river: 'घग्गर नदी (प्राचीन सरस्वती घाटी)',
          discoveryYear: '1953 (ए. घोष), उत्खनन: बी.बी. लाल',
          image: '/assets/topics/indus-valley-civilization.jpg',
          features: [
            'विश्व का सबसे प्राचीन जुता हुआ कृषि खेत (ग्रिड-पैटर्न हल रेखाएं)',
            'हवन कुंडों और बलि गड्ढों से युक्त 7 ईंट-निर्मित अग्नि वेदियां',
            'विशाल मात्रा में प्राप्त पकी मिट्टी की चूड़ियाँ',
            'पालतू ऊंटों की अस्थियों के प्रमाण',
            'कच्ची ईंटों से सुरक्षित नगर प्राचीर',
          ],
          description: 'घग्गर नदी के तट पर स्थित कालीबंगन विश्व में दोहरी फसल प्रणाली और जुते हुए खेत का प्राचीनतम भौतिक साक्ष्य प्रस्तुत करता है।',
        },
        {
          name: 'राखीगढ़ी',
          location: 'हिसार जिला, हरियाणा, भारत',
          river: 'दृषद्वती / घग्गर घाटी',
          discoveryYear: '1969, उत्खनन: अमरेंद्र नाथ एवं वसंत शिंदे',
          image: '/assets/monument-harappa.jpg',
          features: [
            'विश्व में सबसे विशाल हड़प्पा स्थल (>350–550 हेक्टेयर विस्तार)',
            '4,500 वर्ष पुराने कंकालों से प्राचीन डीएनए (DNA) निष्कर्षण',
            'लाजवर्द (लैपिस लाजुली) और कार्नेलियन मनकों की कार्यशालाएं',
            'पकी ईंटों की ढकी नालियाँ और जल निकासी व्यवस्था',
            'प्रारंभिक से परिपक्व हड़प्पा काल का निरंतर पुरातात्विक अनुक्रम',
          ],
          description: 'क्षेत्रफल में मोहनजोदड़ो से भी विशाल, राखीगढ़ी ने भारतीय उपमहाद्वीप में स्वदेशी नगरीय विकास की समझ को एक नई दिशा दी है।',
        },
      ]
    : [
        {
          name: 'Harappa',
          location: 'Sahiwal District, Punjab, Pakistan',
          river: 'Ravi River',
          discoveryYear: '1921 (Daya Ram Sahni)',
          image: '/assets/monument-harappa.jpg',
          features: [
            'Six Granaries in a row with ventilation passages',
            'Cemetery R37 and Cemetery H burials',
            'Red sandstone male torso showcasing lifelike musculature',
            'Circular brick working floors for pounding grain',
            'Barracks for workmen adjacent to the granary complex',
          ],
          description: 'The first site discovered that gave its name to the entire culture. Harappa was a massive northern gateway city commanding key trade routes along the Ravi into the Himalayan foothills.',
        },
        {
          name: 'Mohenjo-daro (Mound of the Dead)',
          location: 'Larkana District, Sindh, Pakistan',
          river: 'Indus River',
          discoveryYear: '1922 (Rakhaldas Banerji)',
          image: '/assets/topics/indus-valley-civilization.jpg',
          features: [
            'The Great Bath: bitumen-lined public ritual reservoir',
            'The Great Granary with elevated ventilation ducts',
            'The Bronze Dancing Girl (lost-wax cast masterpiece)',
            'The Steatite Priest-King bust',
            'Multi-room Assembly Hall and College of Priests',
          ],
          description: 'The southern urban metropolis of the civilization and one of the largest early bronze-age cities on Earth, housing up to 40,000 citizens with advanced subterranean brick sanitation.',
        },
        {
          name: 'Dholavira',
          location: 'Khadir Bet, Kutch District, Gujarat, India',
          river: 'Manhar & Mansar seasonal streams',
          discoveryYear: '1968 (J.P. Joshi), Excavated by R.S. Bisht',
          image: '/assets/monument-dholavira.jpg',
          features: [
            'Tripartite city layout: Citadel, Middle Town, and Lower Town',
            'Mastery of hydraulic engineering: 16 cascading rock-cut reservoirs',
            'The 10-character Indus Signboard inscription near the northern gate',
            'Massive polished sandstone masonry and pillar bases',
            'Expansive ceremonial ceremonial grounds / stadium',
          ],
          description: 'An architectural marvel situated on an island in the Great Rann of Kutch, Dholavira is renowned for its UNESCO World Heritage certified hydraulic water-harvesting engineering.',
        },
        {
          name: 'Lothal',
          location: 'Ahmedabad District, Gujarat, India',
          river: 'Bhogava River (Bhal Region)',
          discoveryYear: '1954 (S.R. Rao)',
          image: '/assets/monument-dholavira.jpg',
          features: [
            'World’s oldest engineered tidal dockyard (214 × 36 meters)',
            'Persian Gulf button seal confirming international maritime commerce',
            'Specialized micro-bead carnelian and steatite factory',
            'Twin burials indicating unique mortuary customs',
            'Ivory scale for precise geometric and maritime measurement',
          ],
          description: 'The premier Harappan seaport and industrial manufacturing hub, connecting the riverine heartland with Persian Gulf ports, Magan (Oman), and Mesopotamian trading centers.',
        },
        {
          name: 'Kalibangan (Black Bangles)',
          location: 'Hanumangarh District, Rajasthan, India',
          river: 'Ghaggar River (ancient Saraswati basin)',
          discoveryYear: '1953 (A. Ghosh), Excavated by B.B. Lal',
          image: '/assets/topics/indus-valley-civilization.jpg',
          features: [
            'World’s earliest ploughed agricultural field (criss-cross furrows)',
            'Row of 7 brick-built ritual fire altars with sacrificial pits',
            'Terracotta terracotta bangles found in massive quantities',
            'Bones of domesticated camels recovered from deposits',
            'Mud-brick fortifications protecting both Citadel and residential areas',
          ],
          description: 'Located along the dried bed of the Ghaggar, Kalibangan provides indisputable evidence for the world’s oldest recorded double-cropping agricultural field system.',
        },
        {
          name: 'Rakhigarhi',
          location: 'Hisar District, Haryana, India',
          river: 'Drishadvati / Ghaggar basin',
          discoveryYear: '1969, Excavated by Amarendra Nath & Vasant Shinde',
          image: '/assets/monument-harappa.jpg',
          features: [
            'Largest confirmed Harappan site in the world (>350–550 hectares)',
            'Ancient DNA extraction from 4,500-year-old skeletons',
            'Lapidary workshops for lapis lazuli and carnelian craftsmanship',
            'Burnt-brick drainage with terracotta soak jars at house junctions',
            'Continuous stratigraphic sequence from Early to Mature Harappan',
          ],
          description: 'Surpassing Mohenjo-daro in physical footprint, Rakhigarhi has revolutionized our understanding of indigenous urban development and biological continuity in the Indian subcontinent.',
        },
      ];

  const siteList = sites.length > 0 ? sites : defaultSites;
  const currentRaw = siteList[selectedSite] || siteList[0] || {};
  const current = {
    ...currentRaw,
    name: currentRaw.name || (isHindi ? 'उत्खनन स्थल' : 'Excavation Site'),
    location: currentRaw.location || currentRaw.stateRegion || currentRaw.region || (isHindi ? 'ऐतिहासिक क्षेत्र' : 'Historical Region'),
    river: currentRaw.river || currentRaw.riparian || (isHindi ? 'नदी घाटी / जल तंत्र' : 'River Basin / Water System'),
    discoveryYear: currentRaw.discoveryYear || currentRaw.dating || currentRaw.discoveryDate || (isHindi ? 'पुरातात्विक उत्खनन' : 'Archaeological Discovery'),
    description: currentRaw.description || currentRaw.desc || currentRaw.archaeologicalSignificance || (isHindi ? 'दस्तावेजीकृत ऐतिहासिक केंद्र।' : 'Documented historical center.'),
    features: currentRaw.features || currentRaw.keyFindings || currentRaw.highlights || [],
  };

  return (
    <section id="geography" className="scroll-mt-32 space-y-8 text-left">
      {/* Section Header */}
      <div className="border-b border-white/10 pb-4">
        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#F5B942] font-mono font-bold mb-1">
          <Globe2 className="w-3.5 h-3.5" />
          <span>{isHindi ? 'स्थानिक मानचित्रण' : 'Spatial Cartography'}</span>
        </div>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-white tracking-tight">
          {isHindi ? 'भौगोलिक विस्तार और प्रमुख ऐतिहासिक स्थल' : 'Geographic Extent & Major Historical Sites'}
        </h2>
        <p className="text-sm sm:text-base text-gray-400 mt-1 max-w-3xl">
          {regionDescription ||
            (isHindi
              ? `${periodTitle} की प्रमुख बस्तियाँ, पुरातात्विक उत्खनन, व्यापारिक मार्ग और महानगर।`
              : `Primary settlements, archaeological excavations, trade arteries, and metropolitan capitals of the ${periodTitle}.`)}
        </p>
      </div>

      {/* Interactive Site Explorer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Site Tabs List */}
        <div className="lg:col-span-4 space-y-2">
          <span className="text-xs uppercase font-mono tracking-wider text-gray-400 font-bold block mb-1">
            {isHindi ? 'एक उत्खनन स्थल चुनें:' : 'Select an Excavation Hub:'}
          </span>
          <div className="space-y-2">
            {siteList.map((site, index) => {
              const isSelected = selectedSite === index;
              return (
                <button
                  key={index}
                  type="button"
                  onClick={() => setSelectedSite(index)}
                  className={`w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                    isSelected
                      ? 'bg-[#0b1c30] border-[#F5B942] shadow-[0_0_16px_rgba(245,185,66,0.2)] text-white'
                      : 'bg-white/[0.02] border-white/10 hover:border-white/20 text-gray-400 hover:text-gray-200'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`w-6 h-6 rounded-md flex items-center justify-center text-xs font-mono font-bold ${
                        isSelected
                          ? 'bg-[#F5B942] text-[#050D18]'
                          : 'bg-white/10 text-gray-300'
                      }`}
                    >
                      {index + 1}
                    </span>
                    <div>
                      <div className="text-sm font-serif font-bold tracking-tight">
                        {site.name}
                      </div>
                      <div className="text-[11px] text-gray-400 line-clamp-1">
                        {((site.location || site.stateRegion || '').includes(',')
                          ? (site.location || site.stateRegion || '').split(',')[1]?.trim()
                          : (site.location || site.stateRegion || ''))}
                      </div>
                    </div>
                  </div>
                  <MapPin
                    className={`w-4 h-4 shrink-0 ${
                      isSelected ? 'text-[#F5B942]' : 'text-gray-500'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Site Detailed Dossier Card */}
        <div className="lg:col-span-8 rounded-2xl bg-gradient-to-b from-[#07172b] to-[#050D18] border border-[#F5B942]/30 p-5 sm:p-7 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-white/10 pb-5">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-[#F5B942]/15 text-[#F5B942] border border-[#F5B942]/30 mb-2">
                <Compass className="w-3.5 h-3.5" />
                <span>{isHindi ? 'उत्खनन किया गया:' : 'Excavated:'} {current.discoveryYear}</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white tracking-tight">
                {current.name}
              </h3>
              <p className="text-xs sm:text-sm text-gray-300 flex items-center gap-1.5 mt-1">
                <MapPin className="w-3.5 h-3.5 text-[#F5B942] shrink-0" />
                <span>{current.location}</span>
              </p>
              <p className="text-xs text-cyan-400 font-mono mt-1">
                {isHindi ? 'तटीय जीवनधारा:' : 'Riparian Lifeblood:'} {current.river}
              </p>
            </div>
          </div>

          <p className="text-sm sm:text-base text-gray-300 leading-relaxed font-sans my-4">
            {current.description}
          </p>

          <div className="space-y-3 pt-2">
            <h4 className="text-xs font-mono uppercase tracking-widest text-[#F5B942] font-bold flex items-center gap-1.5">
              <Layers className="w-4 h-4" />
              <span>{isHindi ? 'प्रमुख स्थापत्य और पुरातात्विक खोजें' : 'Key Architectural & Archaeological Discoveries'}</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {current.features.map((feat, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-lg bg-black/30 border border-white/5 flex items-start gap-2.5 text-xs text-gray-300 leading-snug"
                >
                  <div className="w-4 h-4 rounded-full bg-[#F5B942]/20 text-[#F5B942] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5" />
                  </div>
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GeographySitesSection;

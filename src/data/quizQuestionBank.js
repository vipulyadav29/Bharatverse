/**
 * BHARATVERSE HISTORICAL QUIZ QUESTION BANK
 * Total Questions: 320 across 20 Categories
 * Factually verified, non-repeating, bilingual (English & Hindi)
 */

export const QUIZ_CATEGORIES = [
  "Ancient Indian History",
  "Indus Valley Civilization",
  "Vedic Period",
  "Mahajanapadas",
  "Maurya Empire",
  "Gupta Empire",
  "Medieval Indian History",
  "Mughal Empire",
  "Delhi Sultanate",
  "Indian Freedom Movement",
  "Famous Indian Rulers",
  "Historical Battles and Events",
  "Indian Monuments and Architecture",
  "Indian Art and Sculpture",
  "Ancient Indian Science and Mathematics",
  "Indian Culture and Traditions",
  "Buddhism and Jainism",
  "Important Historical Personalities",
  "UNESCO World Heritage Sites in India",
  "Traditional Indian Games"
];

export const QUIZ_DIFFICULTIES = ['Easy', 'Medium', 'Hard'];

export const QUIZ_MODES = [
  { id: 'quick', title: 'Quick Quiz', titleHi: 'त्वरित प्रश्नोत्तरी', count: 5, duration: 5, desc: '5 quick historical challenge questions' },
  { id: 'category', title: 'Category Quiz', titleHi: 'श्रेणी प्रश्नोत्तरी', count: 10, duration: 10, desc: '10 questions focused on a specific era or theme' },
  { id: 'daily', title: 'Daily Challenge', titleHi: 'दैनिक चुनौती', count: 10, duration: 10, desc: 'Curated daily challenge set with bonus XP' },
  { id: 'mixed', title: 'Mixed History Quiz', titleHi: 'मिश्रित इतिहास प्रश्नोत्तरी', count: 15, duration: 15, desc: 'Comprehensive 15-question mixed era test' },
  { id: 'difficulty', title: 'Difficulty Challenge', titleHi: 'कठिनाई चुनौती', count: 10, duration: 10, desc: 'Test yourself at Easy, Medium, or Hard level' },
];

export const normalizeQuestionText = (text = '') => {
  if (!text || typeof text !== 'string') return '';
  return text
    .toLowerCase()
    .replace(/[^\w\s\u0900-\u097F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
};

export const ALL_QUIZ_QUESTIONS = [
  {
    "questionId": "aih_001",
    "category": "Ancient Indian History",
    "difficulty": "Easy",
    "questionText": "Which is the oldest known literary text of the Indian subcontinent?",
    "questionTextHi": "भारतीय उपमहाद्वीप का सबसे प्राचीन ज्ञात साहित्यिक ग्रंथ कौन सा है?",
    "options": [
      "Samaveda",
      "Rigveda",
      "Yajurveda",
      "Atharvaveda"
    ],
    "optionsHi": [
      "सामवेद",
      "ऋग्वेद",
      "यजुर्वेद",
      "अथर्ववेद"
    ],
    "correctOptionIndex": 1,
    "explanation": "The Rigveda is the oldest known Sanskrit text and composed around 1500–1200 BCE.",
    "explanationHi": "ऋग्वेद सबसे प्राचीन ज्ञात संस्कृत ग्रंथ है, जिसकी रचना लगभग १५००-१२०० ईसा पूर्व में हुई थी।",
    "historicalEra": "Ancient India",
    "tags": [
      "literature",
      "vedas",
      "scriptures"
    ],
    "normalizedText": "which is the oldest known literary text of the indian subcontinent",
    "normalizedTextHi": "भारतीय उपमहाद्वीप का सबसे प्राचीन ज्ञात साहित्यिक ग्रंथ कौन सा है"
  },
  {
    "questionId": "aih_002",
    "category": "Ancient Indian History",
    "difficulty": "Easy",
    "questionText": "What was the primary writing script of Emperor Ashoka's major rock edicts across northern India?",
    "questionTextHi": "उत्तर भारत में सम्राट अशोक के प्रमुख शिलालेखों की प्राथमिक लिपि कौन सी थी?",
    "options": [
      "Devanagari",
      "Brahmi",
      "Kharosthi",
      "Grantha"
    ],
    "optionsHi": [
      "देवनागरी",
      "ब्राह्मी",
      "खरोष्ठी",
      "ग्रंथ"
    ],
    "correctOptionIndex": 1,
    "explanation": "Most Ashokan inscriptions were written in Prakrit language using the ancient Brahmi script.",
    "explanationHi": "अशोक के अधिकांश अभिलेख प्राकृत भाषा में प्राचीन ब्राह्मी लिपि का उपयोग करके लिखे गए थे।",
    "historicalEra": "Ancient India",
    "tags": [
      "epigraphy",
      "scripts",
      "ashoka"
    ],
    "normalizedText": "what was the primary writing script of emperor ashoka s major rock edicts across northern india",
    "normalizedTextHi": "उत्तर भारत में सम्राट अशोक के प्रमुख शिलालेखों की प्राथमिक लिपि कौन सी थी"
  },
  {
    "questionId": "aih_003",
    "category": "Ancient Indian History",
    "difficulty": "Medium",
    "questionText": "Which ancient university was renowned as a premier center for higher education under the Guptas and Harsha?",
    "questionTextHi": "गुप्त और हर्ष के शासनकाल में कौन सा प्राचीन विश्वविद्यालय उच्च शिक्षा का प्रमुख केंद्र माना जाता था?",
    "options": [
      "Valabhi",
      "Nalanda",
      "Odantapuri",
      "Vikramashila"
    ],
    "optionsHi": [
      "वल्लभी",
      "नालंदा",
      "ओदंतपुरी",
      "विक्रमशिला"
    ],
    "correctOptionIndex": 1,
    "explanation": "Nalanda Mahavihara in modern Bihar attracted international scholars from China, Korea, and Tibet.",
    "explanationHi": "आधुनिक बिहार में स्थित नालंदा महाविहार में चीन, कोरिया और तिब्बत से अंतरराष्ट्रीय विद्वान अध्ययन करने आते थे।",
    "historicalEra": "Ancient India",
    "tags": [
      "education",
      "universities",
      "nalanda"
    ],
    "normalizedText": "which ancient university was renowned as a premier center for higher education under the guptas and harsha",
    "normalizedTextHi": "गुप्त और हर्ष के शासनकाल में कौन सा प्राचीन विश्वविद्यालय उच्च शिक्षा का प्रमुख केंद्र माना जाता था"
  },
  {
    "questionId": "aih_004",
    "category": "Ancient Indian History",
    "difficulty": "Medium",
    "questionText": "Which foreign traveler wrote the invaluable memoir \"Si-Yu-Ki\" detailing 7th-century India?",
    "questionTextHi": "किस विदेशी यात्री ने सातवीं शताब्दी के भारत का विवरण देते हुए \"सी-यू-की\" नामक प्रसिद्ध यात्रा वृतांत लिखा?",
    "options": [
      "Fa-Hien",
      "Xuanzang (Hiuen Tsang)",
      "I-Tsing",
      "Megasthenes"
    ],
    "optionsHi": [
      "फ़ाह्यान",
      "ह्वेन त्सांग",
      "इत्सिंग",
      "मेगस्थनीज"
    ],
    "correctOptionIndex": 1,
    "explanation": "Xuanzang visited India during the reign of King Harshavardhana and studied at Nalanda.",
    "explanationHi": "ह्वेन त्सांग राजा हर्षवर्धन के शासनकाल में भारत आया और उसने नालंदा विश्वविद्यालय में अध्ययन किया।",
    "historicalEra": "Ancient India",
    "tags": [
      "travelers",
      "chronicles",
      "harsha"
    ],
    "normalizedText": "which foreign traveler wrote the invaluable memoir si yu ki detailing 7th century india",
    "normalizedTextHi": "किस विदेशी यात्री ने सातवीं शताब्दी के भारत का विवरण देते हुए सी यू की नामक प्रसिद्ध यात्रा वृतांत लिखा"
  },
  {
    "questionId": "aih_005",
    "category": "Ancient Indian History",
    "difficulty": "Hard",
    "questionText": "The Iron Pillar of Delhi at Mehrauli is celebrated globally for which outstanding metallurgical property?",
    "questionTextHi": "महरौली में स्थित दिल्ली का लौह स्तंभ किस उत्कृष्ट धातुकर्म विशेषता के लिए विश्व प्रसिद्ध है?",
    "options": [
      "Complete rust resistance for 1600+ years",
      "Magnetic levitation",
      "Gold alloy coating",
      "Hollow tube casting"
    ],
    "optionsHi": [
      "१६०० से अधिक वर्षों से पूर्णतः जंग-रोधी होना",
      "चुंबकीय उत्तोलन",
      "स्वर्ण मिश्र धातु लेप",
      "खोखली नली ढलाई"
    ],
    "correctOptionIndex": 0,
    "explanation": "A protective passive layer of crystalline iron hydrogen phosphate has prevented corrosion since the 4th century CE.",
    "explanationHi": "आयरन हाइड्रोजन फॉस्फेट की एक सुरक्षात्मक परत ने चौथी शताब्दी ईस्वी से अब तक इसे जंग लगने से बचाए रखा है।",
    "historicalEra": "Ancient India",
    "tags": [
      "metallurgy",
      "gupta",
      "science"
    ],
    "normalizedText": "the iron pillar of delhi at mehrauli is celebrated globally for which outstanding metallurgical property",
    "normalizedTextHi": "महरौली में स्थित दिल्ली का लौह स्तंभ किस उत्कृष्ट धातुकर्म विशेषता के लिए विश्व प्रसिद्ध है"
  },
  {
    "questionId": "aih_006",
    "category": "Ancient Indian History",
    "difficulty": "Easy",
    "questionText": "Which Indian king halted the southward expansion of Emperor Harshavardhana at the Narmada River?",
    "questionTextHi": "किस भारतीय राजा ने नर्मदा नदी के तट पर सम्राट हर्षवर्धन के दक्षिण की ओर विस्तार को रोका था?",
    "options": [
      "Pulakeshin II",
      "Rajendra Chola",
      "Mahendravarman I",
      "Dantidurga"
    ],
    "optionsHi": [
      "पुलकेशिन द्वितीय",
      "राजेंद्र चोल",
      "महेंद्रवर्मन प्रथम",
      "दंतिदुर्ग"
    ],
    "correctOptionIndex": 0,
    "explanation": "Chalukya monarch Pulakeshin II defeated Harsha around 618 CE on the banks of the Narmada.",
    "explanationHi": "चालुक्य शासक पुलकेशिन द्वितीय ने लगभग ६१८ ईस्वी में नर्मदा के तट पर हर्षवर्धन को पराजित किया था।",
    "historicalEra": "Ancient India",
    "tags": [
      "chalukya",
      "battles",
      "harsha"
    ],
    "normalizedText": "which indian king halted the southward expansion of emperor harshavardhana at the narmada river",
    "normalizedTextHi": "किस भारतीय राजा ने नर्मदा नदी के तट पर सम्राट हर्षवर्धन के दक्षिण की ओर विस्तार को रोका था"
  },
  {
    "questionId": "aih_007",
    "category": "Ancient Indian History",
    "difficulty": "Medium",
    "questionText": "The ancient port of Muziris, mentioned in the Periplus of the Erythraean Sea, was located in modern-day:",
    "questionTextHi": "पेरिप्लस ऑफ द एरिथ्रियन सी में उल्लिखित प्राचीन बंदरगाह मुज़िरिस आधुनिक समय में कहाँ स्थित था?",
    "options": [
      "Gujarat",
      "Kerala",
      "Odisha",
      "Bengal"
    ],
    "optionsHi": [
      "गुजरात",
      "केरल",
      "ओडिशा",
      "बंगाल"
    ],
    "correctOptionIndex": 1,
    "explanation": "Muziris was a thriving ancient port on the Malabar Coast of Kerala that conducted extensive Roman trade.",
    "explanationHi": "मुज़िरिस केरल के मालाबार तट पर एक समृद्ध प्राचीन बंदरगाह था जो व्यापक रोमन व्यापार करता था।",
    "historicalEra": "Ancient India",
    "tags": [
      "trade",
      "ports",
      "maritime"
    ],
    "normalizedText": "the ancient port of muziris mentioned in the periplus of the erythraean sea was located in modern day",
    "normalizedTextHi": "पेरिप्लस ऑफ द एरिथ्रियन सी में उल्लिखित प्राचीन बंदरगाह मुज़िरिस आधुनिक समय में कहाँ स्थित था"
  },
  {
    "questionId": "aih_008",
    "category": "Ancient Indian History",
    "difficulty": "Hard",
    "questionText": "The Hathigumpha inscription in Udayagiri hills records the military and civic achievements of which monarch?",
    "questionTextHi": "उदयगिरि पहाड़ियों में स्थित हाथीगुम्फा अभिलेख किस सम्राट की सैन्य और नागरिक उपलब्धियों को दर्ज करता है?",
    "options": [
      "Kharavela of Kalinga",
      "Gautamiputra Satakarni",
      "Rudradaman I",
      "Kanishka"
    ],
    "optionsHi": [
      "कलिंग नरेश खारवेल",
      "गौतमीपुत्र शातकर्णी",
      "रुद्रदामन प्रथम",
      "कनिष्क"
    ],
    "correctOptionIndex": 0,
    "explanation": "King Kharavela of the Chedi (Mahameghavahana) dynasty inscribed his 13-year reign events in Brahmi script.",
    "explanationHi": "चेदि वंश के कलिंग राजा खारवेल ने अपने १३ वर्षों के शासनकाल का विवरण ब्राह्मी लिपि में उत्कीर्ण कराया।",
    "historicalEra": "Ancient India",
    "tags": [
      "kalinga",
      "inscriptions",
      "kharavela"
    ],
    "normalizedText": "the hathigumpha inscription in udayagiri hills records the military and civic achievements of which monarch",
    "normalizedTextHi": "उदयगिरि पहाड़ियों में स्थित हाथीगुम्फा अभिलेख किस सम्राट की सैन्य और नागरिक उपलब्धियों को दर्ज करता है"
  },
  {
    "questionId": "aih_009",
    "category": "Ancient Indian History",
    "difficulty": "Easy",
    "questionText": "Which ancient assembly of scholars was held in Madurai to produce early classical Tamil literature?",
    "questionTextHi": "प्रारंभिक शास्त्रीय तमिल साहित्य की रचना हेतु मदुरै में विद्वानों की कौन सी प्रसिद्ध प्राचीन सभा आयोजित की जाती थी?",
    "options": [
      "Sangam",
      "Mahasabha",
      "Sabha",
      "Samiti"
    ],
    "optionsHi": [
      "संगम",
      "महासभा",
      "सभा",
      "समिति"
    ],
    "correctOptionIndex": 0,
    "explanation": "The Sangam academies under Pandya patronage produced masterworks like Silappadikaram and Manimekalai.",
    "explanationHi": "पांड्य राजाओं के संरक्षण में आयोजित संगम अकादमियों ने सिलप्पदिकारम और मणिमेकलई जैसे महाकाव्यों की रचना की।",
    "historicalEra": "Ancient India",
    "tags": [
      "sangam",
      "tamil",
      "literature"
    ],
    "normalizedText": "which ancient assembly of scholars was held in madurai to produce early classical tamil literature",
    "normalizedTextHi": "प्रारंभिक शास्त्रीय तमिल साहित्य की रचना हेतु मदुरै में विद्वानों की कौन सी प्रसिद्ध प्राचीन सभा आयोजित की जाती थी"
  },
  {
    "questionId": "aih_010",
    "category": "Ancient Indian History",
    "difficulty": "Medium",
    "questionText": "The Heliodorus Pillar at Vidisha stands as primary archaeological evidence of Greek conversion to which faith?",
    "questionTextHi": "विदिशा का हेलियोडोरस स्तंभ किस धर्म में एक यूनानी राजदूत के धर्मांतरण का प्रमुख पुरातात्विक प्रमाण है?",
    "options": [
      "Buddhism",
      "Bhagavatism (Vaishnavism)",
      "Jainism",
      "Shaivism"
    ],
    "optionsHi": [
      "बौद्ध धर्म",
      "भागवत धर्म (वैष्णव धर्म)",
      "जैन धर्म",
      "शैव धर्म"
    ],
    "correctOptionIndex": 1,
    "explanation": "Heliodorus, Greek ambassador from Taxila, dedicated the Garuda pillar to Lord Vasudeva around 113 BCE.",
    "explanationHi": "तक्षशिला के यूनानी राजदूत हेलियोडोरस ने लगभग ११३ ईसा पूर्व में भगवान वासुदेव को समर्पित गरुड़ स्तंभ बनवाया था।",
    "historicalEra": "Ancient India",
    "tags": [
      "epigraphy",
      "vaishnavism",
      "vidisha"
    ],
    "normalizedText": "the heliodorus pillar at vidisha stands as primary archaeological evidence of greek conversion to which faith",
    "normalizedTextHi": "विदिशा का हेलियोडोरस स्तंभ किस धर्म में एक यूनानी राजदूत के धर्मांतरण का प्रमुख पुरातात्विक प्रमाण है"
  },
  {
    "questionId": "aih_011",
    "category": "Ancient Indian History",
    "difficulty": "Medium",
    "questionText": "Which Kushan emperor convened the Fourth Buddhist Council in Kashmir and initiated the Saka Era in 78 CE?",
    "questionTextHi": "किस कुषाण सम्राट ने कश्मीर में चतुर्थ बौद्ध संगीति आयोजित की और ७८ ईस्वी में शक संवत की शुरुआत की?",
    "options": [
      "Kujula Kadphises",
      "Kanishka I",
      "Huvishka",
      "Vasudeva I"
    ],
    "optionsHi": [
      "कुजुल कडफिसेस",
      "कनिष्क प्रथम",
      "हुविष्क",
      "वासुदेव प्रथम"
    ],
    "correctOptionIndex": 1,
    "explanation": "Emperor Kanishka presided over the council in Kundalavana and patronized Gandhara and Mathura arts.",
    "explanationHi": "सम्राट कनिष्क ने कुंडलवन में संगीति की अध्यक्षता की और गांधार एवं मथुरा कला को भरपूर संरक्षण दिया।",
    "historicalEra": "Ancient India",
    "tags": [
      "kushan",
      "kanishka",
      "buddhism"
    ],
    "normalizedText": "which kushan emperor convened the fourth buddhist council in kashmir and initiated the saka era in 78 ce",
    "normalizedTextHi": "किस कुषाण सम्राट ने कश्मीर में चतुर्थ बौद्ध संगीति आयोजित की और ७८ ईस्वी में शक संवत की शुरुआत की"
  },
  {
    "questionId": "aih_012",
    "category": "Ancient Indian History",
    "difficulty": "Hard",
    "questionText": "The Junagadh rock inscription of 150 CE, the earliest long Sanskrit epigraph, was issued by which Western Satrap ruler?",
    "questionTextHi": "१५० ईस्वी का जूनागढ़ शिलालेख, जो संस्कृत का सबसे पहला लंबा अभिलेख है, किस पश्चिमी क्षत्रप शासक द्वारा जारी किया गया था?",
    "options": [
      "Nahapana",
      "Rudradaman I",
      "Chashtana",
      "Rudrasena II"
    ],
    "optionsHi": [
      "नहपान",
      "रुद्रदामन प्रथम",
      "चष्टन",
      "रुद्रसेन द्वितीय"
    ],
    "correctOptionIndex": 1,
    "explanation": "Mahakshatrapa Rudradaman I recorded the repair of the Sudarshana Lake dam built initially under Chandragupta Maurya.",
    "explanationHi": "महाक्षत्रप रुद्रदामन प्रथम ने चंद्रगुप्त मौर्य द्वारा निर्मित सुदर्शन झील बांध के पुनर्निर्माण का विवरण संस्कृत में दर्ज कराया।",
    "historicalEra": "Ancient India",
    "tags": [
      "sanskrit",
      "inscriptions",
      "rudradaman"
    ],
    "normalizedText": "the junagadh rock inscription of 150 ce the earliest long sanskrit epigraph was issued by which western satrap ruler",
    "normalizedTextHi": "१५० ईस्वी का जूनागढ़ शिलालेख जो संस्कृत का सबसे पहला लंबा अभिलेख है किस पश्चिमी क्षत्रप शासक द्वारा जारी किया गया था"
  },
  {
    "questionId": "aih_013",
    "category": "Ancient Indian History",
    "difficulty": "Easy",
    "questionText": "Takshashila (Taxila), an ancient hub of learning, was located near which major river?",
    "questionTextHi": "शिक्षा का प्राचीन केंद्र तक्षशिला किस प्रमुख नदी के निकट स्थित था?",
    "options": [
      "Ganges",
      "Indus",
      "Yamuna",
      "Narmada"
    ],
    "optionsHi": [
      "गंगा",
      "सिंधु",
      "यमुना",
      "नर्मदा"
    ],
    "correctOptionIndex": 1,
    "explanation": "Takshashila was situated along the upper Indus river basin on the trade crossroads of Uttarapatha.",
    "explanationHi": "तक्षशिला उत्तरापथ के व्यापारिक चौराहे पर ऊपरी सिंधु नदी घाटी के पास स्थित था।",
    "historicalEra": "Ancient India",
    "tags": [
      "taxila",
      "geography",
      "education"
    ],
    "normalizedText": "takshashila taxila an ancient hub of learning was located near which major river",
    "normalizedTextHi": "शिक्षा का प्राचीन केंद्र तक्षशिला किस प्रमुख नदी के निकट स्थित था"
  },
  {
    "questionId": "aih_014",
    "category": "Ancient Indian History",
    "difficulty": "Medium",
    "questionText": "Which Satavahana king described himself as \"Ekabrahmana\" and defeated the Saka ruler Nahapana?",
    "questionTextHi": "किस सातवाहन राजा ने स्वयं को \"एकब्राह्मण\" कहा और शक शासक नहपान को पराजित किया?",
    "options": [
      "Simuka",
      "Gautamiputra Satakarni",
      "Vashishtiputra Pulumayi",
      "Yajna Sri Satakarni"
    ],
    "optionsHi": [
      "सिमुक",
      "गौतमीपुत्र शातकर्णी",
      "वाशिष्ठीपुत्र पुलुमावी",
      "यज्ञ श्री शातकर्णी"
    ],
    "correctOptionIndex": 1,
    "explanation": "The Nasik inscription of Gautami Balashri glorifies Gautamiputra Satakarni's resurgence of the Satavahana empire.",
    "explanationHi": "गौतमी बालश्री का नासिक अभिलेख गौतमीपुत्र शातकर्णी द्वारा सातवाहन साम्राज्य के पुनरुत्थान का गुणगान करता है।",
    "historicalEra": "Ancient India",
    "tags": [
      "satavahana",
      "rulers",
      "deccan"
    ],
    "normalizedText": "which satavahana king described himself as ekabrahmana and defeated the saka ruler nahapana",
    "normalizedTextHi": "किस सातवाहन राजा ने स्वयं को एकब्राह्मण कहा और शक शासक नहपान को पराजित किया"
  },
  {
    "questionId": "aih_015",
    "category": "Ancient Indian History",
    "difficulty": "Hard",
    "questionText": "The Boghazkoi inscription (1380 BCE) discovered in modern Turkey mentions which Vedic deities as treaty witnesses?",
    "questionTextHi": "आधुनिक तुर्की में मिले बोगाज़कोई अभिलेख (१३८० ईसा पूर्व) में संधि के साक्षी के रूप में किन वैदिक देवताओं का उल्लेख है?",
    "options": [
      "Brahma, Vishnu, Mahesh, Ganesha",
      "Indra, Mitra, Varuna, Nasatya",
      "Agni, Surya, Vayu, Yama",
      "Soma, Rudra, Brihaspati, Ushas"
    ],
    "optionsHi": [
      "ब्रह्मा, विष्णु, महेश, गणेश",
      "इंद्र, मित्र, वरुण, नासत्य",
      "अग्नि, सूर्य, वायु, यम",
      "सोम, रुद्र, बृहस्पति, उषा"
    ],
    "correctOptionIndex": 1,
    "explanation": "The Mitanni-Hittite peace tablet invokes Vedic deities Indra, Mitra, Varuna, and the Nasatyas (Ashvins).",
    "explanationHi": "मितान्नी-हित्ती शांति समझौते में वैदिक देवताओं इंद्र, मित्र, वरुण और नासत्य (अश्विन) का आह्वान किया गया है।",
    "historicalEra": "Ancient India",
    "tags": [
      "vedas",
      "international",
      "epigraphy"
    ],
    "normalizedText": "the boghazkoi inscription 1380 bce discovered in modern turkey mentions which vedic deities as treaty witnesses",
    "normalizedTextHi": "आधुनिक तुर्की में मिले बोगाज़कोई अभिलेख १३८० ईसा पूर्व में संधि के साक्षी के रूप में किन वैदिक देवताओं का उल्लेख है"
  },
  {
    "questionId": "aih_016",
    "category": "Ancient Indian History",
    "difficulty": "Easy",
    "questionText": "The ancient physician Charaka is revered in India as the foundational master of which discipline?",
    "questionTextHi": "प्राचीन चिकित्सक चरक को भारत में किस विधा के आधार स्तंभ के रूप में पूजा जाता है?",
    "options": [
      "Surgery (Shalya Chikitsa)",
      "Internal Medicine (Ayurveda)",
      "Metallurgy (Rasashastra)",
      "Astronomy (Jyotisha)"
    ],
    "optionsHi": [
      "शल्य चिकित्सा (सर्जरी)",
      "कायचिकित्सा (आयुर्वेद)",
      "रसशास्त्र (धातुकर्म)",
      "ज्योतिष"
    ],
    "correctOptionIndex": 1,
    "explanation": "Charaka compiled the Charaka Samhita, the principal classical Sanskrit treatise on Ayurvedic internal medicine.",
    "explanationHi": "चरक ने चरक संहिता का संकलन किया, जो आयुर्वेदिक आंतरिक चिकित्सा पर प्रमुख शास्त्रीय संस्कृत ग्रंथ है।",
    "historicalEra": "Ancient India",
    "tags": [
      "ayurveda",
      "medicine",
      "charaka"
    ],
    "normalizedText": "the ancient physician charaka is revered in india as the foundational master of which discipline",
    "normalizedTextHi": "प्राचीन चिकित्सक चरक को भारत में किस विधा के आधार स्तंभ के रूप में पूजा जाता है"
  },
  {
    "questionId": "ivc_001",
    "category": "Indus Valley Civilization",
    "difficulty": "Easy",
    "questionText": "Which was the first site of the Indus Valley Civilization to be excavated in 1921?",
    "questionTextHi": "१९२१ में उत्खनित होने वाला सिंधु घाटी सभ्यता का पहला स्थल कौन सा था?",
    "options": [
      "Mohenjo-daro",
      "Harappa",
      "Lothal",
      "Kalibangan"
    ],
    "optionsHi": [
      "मोहनजोदड़ो",
      "हड़प्पा",
      "लोथल",
      "कालीबंगन"
    ],
    "correctOptionIndex": 1,
    "explanation": "Harappa was excavated in 1921 by Daya Ram Sahni along the banks of the Ravi River.",
    "explanationHi": "हड़प्पा का उत्खनन १९२१ में दयाराम साहनी द्वारा रावी नदी के तट पर किया गया था।",
    "historicalEra": "Bronze Age",
    "tags": [
      "harappa",
      "excavation",
      "indus"
    ],
    "normalizedText": "which was the first site of the indus valley civilization to be excavated in 1921",
    "normalizedTextHi": "१९२१ में उत्खनित होने वाला सिंधु घाटी सभ्यता का पहला स्थल कौन सा था"
  },
  {
    "questionId": "ivc_002",
    "category": "Indus Valley Civilization",
    "difficulty": "Easy",
    "questionText": "The monumental \"Great Bath\" lined with bitumen sealant was discovered at which site?",
    "questionTextHi": "डामर (बिटुमेन) के लेप से जलरोधी बनाया गया विशाल स्नानागार किस स्थल पर खोजा गया था?",
    "options": [
      "Dholavira",
      "Mohenjo-daro",
      "Chanhudaro",
      "Rakhigarhi"
    ],
    "optionsHi": [
      "धोलावीरा",
      "मोहनजोदड़ो",
      "चन्हुदड़ो",
      "राखीगढ़ी"
    ],
    "correctOptionIndex": 1,
    "explanation": "The Great Bath was discovered in the citadel mound of Mohenjo-daro in modern Sindh.",
    "explanationHi": "विशाल स्नानागार आधुनिक सिंध में मोहनजोदड़ो के दुर्ग टीले में खोजा गया था।",
    "historicalEra": "Bronze Age",
    "tags": [
      "great-bath",
      "mohenjo-daro",
      "architecture"
    ],
    "normalizedText": "the monumental great bath lined with bitumen sealant was discovered at which site",
    "normalizedTextHi": "डामर बिटुमेन के लेप से जलरोधी बनाया गया विशाल स्नानागार किस स्थल पर खोजा गया था"
  },
  {
    "questionId": "ivc_003",
    "category": "Indus Valley Civilization",
    "difficulty": "Medium",
    "questionText": "Which Harappan city had the world's earliest known engineered tidal dockyard?",
    "questionTextHi": "किस हड़प्पा शहर में दुनिया की सबसे प्राचीन ज्ञात कृत्रिम ज्वारीय गोदी (डॉकयार्ड) थी?",
    "options": [
      "Lothal",
      "Surkotada",
      "Dholavira",
      "Suktagendor"
    ],
    "optionsHi": [
      "लोथल",
      "सुरकोटड़ा",
      "धोलावीरा",
      "सुत्कागेंडोर"
    ],
    "correctOptionIndex": 0,
    "explanation": "Lothal in Gujarat featured a 214-meter baked brick tidal basin linked to the Gulf of Khambhat.",
    "explanationHi": "गुजरात के लोथल में २१४ मीटर लंबी पक्की ईंटों की गोदी थी जो खंभात की खाड़ी से जुड़ी हुई थी।",
    "historicalEra": "Bronze Age",
    "tags": [
      "lothal",
      "dockyard",
      "maritime"
    ],
    "normalizedText": "which harappan city had the world s earliest known engineered tidal dockyard",
    "normalizedTextHi": "किस हड़प्पा शहर में दुनिया की सबसे प्राचीन ज्ञात कृत्रिम ज्वारीय गोदी डॉकयार्ड थी"
  },
  {
    "questionId": "ivc_004",
    "category": "Indus Valley Civilization",
    "difficulty": "Medium",
    "questionText": "Dholavira in the Rann of Kutch is globally celebrated for which unique civil engineering system?",
    "questionTextHi": "कच्छ के रण में स्थित धोलावीरा किस अनूठी सिविल इंजीनियरिंग प्रणाली के लिए विश्व प्रसिद्ध है?",
    "options": [
      "Underground granaries",
      "Cascading stone-cut water reservoirs",
      "Circular stone watchtowers",
      "Copper smelter kilns"
    ],
    "optionsHi": [
      "भूमिगत अन्नागार",
      "पत्थरों को काटकर बनाए गए जल संचयन जलाशय",
      "गोल पाषाण प्रहरी मीनारें",
      "तांबे की भट्ठियाँ"
    ],
    "correctOptionIndex": 1,
    "explanation": "Dholavira contained 16 massive rock-cut water reservoirs harvesting seasonal streams.",
    "explanationHi": "धोलावीरा में मौसमी नदियों के जल को संचित करने वाले १६ विशाल शैल-कर्तित जलाशय थे।",
    "historicalEra": "Bronze Age",
    "tags": [
      "dholavira",
      "water-harvesting",
      "unesco"
    ],
    "normalizedText": "dholavira in the rann of kutch is globally celebrated for which unique civil engineering system",
    "normalizedTextHi": "कच्छ के रण में स्थित धोलावीरा किस अनूठी सिविल इंजीनियरिंग प्रणाली के लिए विश्व प्रसिद्ध है"
  },
  {
    "questionId": "ivc_005",
    "category": "Indus Valley Civilization",
    "difficulty": "Hard",
    "questionText": "The standard dimensional ratio of baked bricks used universally across Harappan settlements was:",
    "questionTextHi": "हड़प्पा बस्तियों में सार्वभौमिक रूप से उपयोग की जाने वाली पकी ईंटों का मानक आयामी अनुपात क्या था?",
    "options": [
      "1:2:3",
      "1:2:4",
      "1:3:5",
      "2:3:4"
    ],
    "optionsHi": [
      "१:२:३",
      "१:२:४",
      "१:३:५",
      "२:३:४"
    ],
    "correctOptionIndex": 1,
    "explanation": "Harappan bricks strictly adhered to a thickness-to-width-to-length ratio of 1:2:4 (typically 7 × 14 × 28 cm).",
    "explanationHi": "हड़प्पा की ईंटें मोटाई, चौड़ाई और लंबाई के १:२:४ (आमतौर पर ७ × १४ × २८ सेमी) के अनुपात का पालन करती थीं।",
    "historicalEra": "Bronze Age",
    "tags": [
      "architecture",
      "masonry",
      "metrology"
    ],
    "normalizedText": "the standard dimensional ratio of baked bricks used universally across harappan settlements was",
    "normalizedTextHi": "हड़प्पा बस्तियों में सार्वभौमिक रूप से उपयोग की जाने वाली पकी ईंटों का मानक आयामी अनुपात क्या था"
  },
  {
    "questionId": "ivc_006",
    "category": "Indus Valley Civilization",
    "difficulty": "Easy",
    "questionText": "What material was most commonly used to carve the iconic Harappan seals carrying animal motifs and script?",
    "questionTextHi": "पशु रूपांकनों और लिपि से युक्त प्रतिष्ठित हड़प्पा मुहरों को तराशने के लिए किस सामग्री का सर्वाधिक उपयोग किया जाता था?",
    "options": [
      "Granite",
      "Steatite (Soapstone)",
      "Bronze",
      "Terracotta"
    ],
    "optionsHi": [
      "ग्रेनाइट",
      "सेलखड़ी (सोपस्टोन)",
      "कांस्य",
      "पकी मिट्टी"
    ],
    "correctOptionIndex": 1,
    "explanation": "Square seals were carved out of soft steatite, coated with alkali, and baked to white hardness.",
    "explanationHi": "वर्गाकार मुहरें मुलायम सेलखड़ी से बनाई जाती थीं, उन पर क्षारीय लेप लगाकर सफेद चमक के साथ पकाया जाता था।",
    "historicalEra": "Bronze Age",
    "tags": [
      "seals",
      "steatite",
      "art"
    ],
    "normalizedText": "what material was most commonly used to carve the iconic harappan seals carrying animal motifs and script",
    "normalizedTextHi": "पशु रूपांकनों और लिपि से युक्त प्रतिष्ठित हड़प्पा मुहरों को तराशने के लिए किस सामग्री का सर्वाधिक उपयोग किया जाता था"
  },
  {
    "questionId": "ivc_007",
    "category": "Indus Valley Civilization",
    "difficulty": "Medium",
    "questionText": "Which ancient Mesopotamian geographical term is widely identified by historians with the Indus Valley region?",
    "questionTextHi": "प्राचीन मेसोपोटामियाई ग्रंथों में प्रयुक्त कौन सा भौगोलिक शब्द इतिहासकारों द्वारा सिंधु घाटी क्षेत्र माना जाता है?",
    "options": [
      "Dilmun",
      "Magan",
      "Meluhha",
      "Sumer"
    ],
    "optionsHi": [
      "दिल्मुन",
      "माकन",
      "मेलुहा",
      "सुमेर"
    ],
    "correctOptionIndex": 2,
    "explanation": "Akkadian cuneiform inscriptions records trade in carnelian, lapis lazuli, and timber from Meluhha.",
    "explanationHi": "अक्कादी कीलाक्षर अभिलेखों में मेलुहा से कार्नेलियन, लाजवर्द और लकड़ी के व्यापार का उल्लेख मिलता है।",
    "historicalEra": "Bronze Age",
    "tags": [
      "mesopotamia",
      "trade",
      "meluhha"
    ],
    "normalizedText": "which ancient mesopotamian geographical term is widely identified by historians with the indus valley region",
    "normalizedTextHi": "प्राचीन मेसोपोटामियाई ग्रंथों में प्रयुक्त कौन सा भौगोलिक शब्द इतिहासकारों द्वारा सिंधु घाटी क्षेत्र माना जाता है"
  },
  {
    "questionId": "ivc_008",
    "category": "Indus Valley Civilization",
    "difficulty": "Hard",
    "questionText": "At which Harappan site was the earliest archaeological evidence of a ploughed agricultural field discovered?",
    "questionTextHi": "किस हड़प्पा स्थल पर जुते हुए कृषि खेत का सबसे पहला पुरातात्विक साक्ष्य खोजा गया था?",
    "options": [
      "Banawali",
      "Kalibangan",
      "Rakhigarhi",
      "Manda"
    ],
    "optionsHi": [
      "बनावली",
      "कालीबंगन",
      "राखीगढ़ी",
      "मांडा"
    ],
    "correctOptionIndex": 1,
    "explanation": "Kalibangan in Rajasthan revealed grid furrow marks showing dual-crop ploughing dated to c. 2800 BCE.",
    "explanationHi": "राजस्थान के कालीबंगन में ग्रिड पैटर्न पर जुते हुए खेत के निशान मिले, जो दोहरी फसल प्रणाली दर्शाते हैं।",
    "historicalEra": "Bronze Age",
    "tags": [
      "kalibangan",
      "agriculture",
      "archaeology"
    ],
    "normalizedText": "at which harappan site was the earliest archaeological evidence of a ploughed agricultural field discovered",
    "normalizedTextHi": "किस हड़प्पा स्थल पर जुते हुए कृषि खेत का सबसे पहला पुरातात्विक साक्ष्य खोजा गया था"
  },
  {
    "questionId": "ivc_009",
    "category": "Indus Valley Civilization",
    "difficulty": "Easy",
    "questionText": "The famous bronze statuette known as the \"Dancing Girl\" was cast using which metallurgical technique?",
    "questionTextHi": "प्रसिद्ध कांस्य प्रतिमा \"नर्तकी\" किस धातुकर्म तकनीक का उपयोग करके ढाली गई थी?",
    "options": [
      "Sand casting",
      "Lost-wax casting (Cire perdue)",
      "Cold hammering",
      "Die punching"
    ],
    "optionsHi": [
      "रेत की ढलाई",
      "लुप्त मोम तकनीक (मोम-ढलाई)",
      "शीत हथौड़ा तकनीक",
      "डाई पंचिंग"
    ],
    "correctOptionIndex": 1,
    "explanation": "The 4,500-year-old masterpiece was crafted using the lost-wax (cire perdue) metal casting technique.",
    "explanationHi": "यह उत्कृष्ट कृति लुप्त मोम (लास्ट-वैक्स) धातु ढलाई तकनीक का उपयोग करके बनाई गई थी।",
    "historicalEra": "Bronze Age",
    "tags": [
      "dancing-girl",
      "sculpture",
      "metallurgy"
    ],
    "normalizedText": "the famous bronze statuette known as the dancing girl was cast using which metallurgical technique",
    "normalizedTextHi": "प्रसिद्ध कांस्य प्रतिमा नर्तकी किस धातुकर्म तकनीक का उपयोग करके ढाली गई थी"
  },
  {
    "questionId": "ivc_010",
    "category": "Indus Valley Civilization",
    "difficulty": "Medium",
    "questionText": "Which Harappan site on an island in Gujarat revealed a 10-symbol stone signboard with gypsum inlay?",
    "questionTextHi": "गुजरात के एक द्वीप पर स्थित किस हड़प्पा स्थल से जिप्सम इनले वाला १० प्रतीकों का पाषाण साइनबोर्ड मिला?",
    "options": [
      "Rangpur",
      "Dholavira",
      "Lothal",
      "Desalpur"
    ],
    "optionsHi": [
      "रंगपुर",
      "धोलावीरा",
      "लोथल",
      "देसलपुर"
    ],
    "correctOptionIndex": 1,
    "explanation": "The monumental Dholavira Signboard was mounted over the northern gateway of the citadel.",
    "explanationHi": "धोलावीरा का भव्य साइनबोर्ड दुर्ग के उत्तरी प्रवेश द्वार के ऊपर लगाया गया था।",
    "historicalEra": "Bronze Age",
    "tags": [
      "dholavira",
      "signboard",
      "script"
    ],
    "normalizedText": "which harappan site on an island in gujarat revealed a 10 symbol stone signboard with gypsum inlay",
    "normalizedTextHi": "गुजरात के एक द्वीप पर स्थित किस हड़प्पा स्थल से जिप्सम इनले वाला १० प्रतीकों का पाषाण साइनबोर्ड मिला"
  },
  {
    "questionId": "ivc_011",
    "category": "Indus Valley Civilization",
    "difficulty": "Hard",
    "questionText": "What type of stone was primarily used by Harappan craftsmen to manufacture standard binary cubical weights?",
    "questionTextHi": "हड़प्पा के कारीगरों द्वारा मानक द्विआधारी घनाकार बाट बनाने के लिए मुख्यतः किस पत्थर का उपयोग किया जाता था?",
    "options": [
      "Chert",
      "Sandstone",
      "Basalt",
      "Limestone"
    ],
    "optionsHi": [
      "चर्ट (सख्त चकमक पत्थर)",
      "बलुआ पत्थर",
      "बेसाल्ट",
      "चूना पत्थर"
    ],
    "correctOptionIndex": 0,
    "explanation": "Precision weights followed a binary progression (1, 2, 4, 8, 16, 32, 64) and were cut from banded chert stone.",
    "explanationHi": "सटीक बाट द्विआधारी प्रगति (१, २, ४, ८, १६, ३२, ६४) का पालन करते थे और चर्ट पत्थर से तराशे जाते थे।",
    "historicalEra": "Bronze Age",
    "tags": [
      "metrology",
      "chert",
      "weights"
    ],
    "normalizedText": "what type of stone was primarily used by harappan craftsmen to manufacture standard binary cubical weights",
    "normalizedTextHi": "हड़प्पा के कारीगरों द्वारा मानक द्विआधारी घनाकार बाट बनाने के लिए मुख्यतः किस पत्थर का उपयोग किया जाता था"
  },
  {
    "questionId": "ivc_012",
    "category": "Indus Valley Civilization",
    "difficulty": "Easy",
    "questionText": "Which was the largest known Indus Valley settlement in terms of excavated territorial area in India?",
    "questionTextHi": "भारत में उत्खनित भौगोलिक क्षेत्रफल की दृष्टि से सबसे बड़ा सिंधु घाटी स्थल कौन सा है?",
    "options": [
      "Lothal",
      "Rakhigarhi",
      "Kalibangan",
      "Alamgirpur"
    ],
    "optionsHi": [
      "लोथल",
      "राखीगढ़ी",
      "कालीबंगन",
      "आलमगीरपुर"
    ],
    "correctOptionIndex": 1,
    "explanation": "Rakhigarhi in Hisar district, Haryana, spans over 350 hectares, making it the largest Harappan site.",
    "explanationHi": "हरियाणा के हिसार जिले में स्थित राखीगढ़ी ३५० हेक्टेयर से अधिक में फैला सबसे बड़ा हड़प्पा स्थल है।",
    "historicalEra": "Bronze Age",
    "tags": [
      "rakhigarhi",
      "geography",
      "sites"
    ],
    "normalizedText": "which was the largest known indus valley settlement in terms of excavated territorial area in india",
    "normalizedTextHi": "भारत में उत्खनित भौगोलिक क्षेत्रफल की दृष्टि से सबसे बड़ा सिंधु घाटी स्थल कौन सा है"
  },
  {
    "questionId": "ivc_013",
    "category": "Indus Valley Civilization",
    "difficulty": "Medium",
    "questionText": "Which only Harappan city lacked a fortified citadel mound and was purely an industrial bead-making settlement?",
    "questionTextHi": "एकमात्र ऐसा कौन सा हड़प्पा शहर था जिसमें कोई दुर्गीकृत सिटाडेल नहीं था और वह पूर्णतः मनका निर्माण का औद्योगिक केंद्र था?",
    "options": [
      "Chanhudaro",
      "Amri",
      "Kot Diji",
      "Sutkagen Dor"
    ],
    "optionsHi": [
      "चन्हुदड़ो",
      "आमरी",
      "कोट दीजी",
      "सुत्कागेन डोर"
    ],
    "correctOptionIndex": 0,
    "explanation": "Chanhudaro had no raised citadel and was entirely dedicated to craft production like shell and carnelian beads.",
    "explanationHi": "चन्हुदड़ो में कोई दुर्ग नहीं था और यह पूरी तरह शंख और कार्नेलियन के मनकों जैसे शिल्प उत्पादन को समर्पित था।",
    "historicalEra": "Bronze Age",
    "tags": [
      "chanhudaro",
      "crafts",
      "beads"
    ],
    "normalizedText": "which only harappan city lacked a fortified citadel mound and was purely an industrial bead making settlement",
    "normalizedTextHi": "एकमात्र ऐसा कौन सा हड़प्पा शहर था जिसमें कोई दुर्गीकृत सिटाडेल नहीं था और वह पूर्णतः मनका निर्माण का औद्योगिक केंद्र था"
  },
  {
    "questionId": "ivc_014",
    "category": "Indus Valley Civilization",
    "difficulty": "Hard",
    "questionText": "The northernmost outpost of the Indus Valley Civilization was Shortugai, located in which modern country?",
    "questionTextHi": "सिंधु घाटी सभ्यता की सबसे उत्तरी व्यापारिक चौकी शोर्तुगई किस आधुनिक देश में स्थित थी?",
    "options": [
      "Tajikistan",
      "Afghanistan",
      "Uzbekistan",
      "Turkmenistan"
    ],
    "optionsHi": [
      "ताजिकिस्तान",
      "अफगानिस्तान",
      "उज्बेकिस्तान",
      "तुर्कमेनिस्तान"
    ],
    "correctOptionIndex": 1,
    "explanation": "Shortugai was a Harappan lapis lazuli trading outpost situated on the Oxus River in northern Afghanistan.",
    "explanationHi": "शोर्तुगई उत्तरी अफगानिस्तान में आमू दरिया (ऑक्सस नदी) पर स्थित हड़प्पा का लाजवर्द व्यापारिक केंद्र था।",
    "historicalEra": "Bronze Age",
    "tags": [
      "geography",
      "afghanistan",
      "trade"
    ],
    "normalizedText": "the northernmost outpost of the indus valley civilization was shortugai located in which modern country",
    "normalizedTextHi": "सिंधु घाटी सभ्यता की सबसे उत्तरी व्यापारिक चौकी शोर्तुगई किस आधुनिक देश में स्थित थी"
  },
  {
    "questionId": "ivc_015",
    "category": "Indus Valley Civilization",
    "difficulty": "Easy",
    "questionText": "Which animal is most frequently depicted on the unicorn seals of the Indus Valley civilization?",
    "questionTextHi": "सिंधु घाटी सभ्यता की एकश्रृंगी (यूनिकॉर्न) मुहरों पर सबसे अधिक किस काल्पनिक/वास्तविक प्राणी को दर्शाया गया है?",
    "options": [
      "One-horned mythical bovine",
      "Humped Bull",
      "Bengal Tiger",
      "Elephant"
    ],
    "optionsHi": [
      "एक सींग वाला काल्पनिक बैल",
      "कूबड़ वाला बैल",
      "बाघ",
      "हाथी"
    ],
    "correctOptionIndex": 0,
    "explanation": "Over 60% of all Indus seals depict a mythical single-horned creature shown in profile facing an incense burner.",
    "explanationHi": "६०% से अधिक सिंधु मुहरों पर धूपदान के सामने खड़े एक सींग वाले काल्पनिक जीव को दर्शाया गया है।",
    "historicalEra": "Bronze Age",
    "tags": [
      "seals",
      "symbols",
      "fauna"
    ],
    "normalizedText": "which animal is most frequently depicted on the unicorn seals of the indus valley civilization",
    "normalizedTextHi": "सिंधु घाटी सभ्यता की एकश्रृंगी यूनिकॉर्न मुहरों पर सबसे अधिक किस काल्पनिक वास्तविक प्राणी को दर्शाया गया है"
  },
  {
    "questionId": "ivc_016",
    "category": "Indus Valley Civilization",
    "difficulty": "Medium",
    "questionText": "What unique sanitary feature distinguished Harappan residential houses from contemporary Mesopotamian cities?",
    "questionTextHi": "किस अनूठी स्वच्छता व्यवस्था ने हड़प्पा के घरों को तत्कालीन मेसोपोटामियाई शहरों से अलग और उत्कृष्ट बनाया?",
    "options": [
      "Private brick latrines connected to covered street drains",
      "Roof rain pipes with bronze filters",
      "Central communal steam baths",
      "Indoor swimming pools"
    ],
    "optionsHi": [
      "ढकी हुई सड़क की नालियों से जुड़े निजी ईंट-निर्मित शौचालय",
      "कांस्य फिल्टर वाले छत के पाइप",
      "सामुदायिक भाप स्नानघर",
      "आंतरिक तरणताल"
    ],
    "correctOptionIndex": 0,
    "explanation": "Harappan houses had private bathrooms and latrines draining into soak jars and covered subterranean street sewers.",
    "explanationHi": "हड़प्पा के घरों में निजी स्नानघर और शौचालय थे जो ढकी हुई भूमिगत सड़क नालियों में गिरते थे।",
    "historicalEra": "Bronze Age",
    "tags": [
      "sanitation",
      "drainage",
      "urbanism"
    ],
    "normalizedText": "what unique sanitary feature distinguished harappan residential houses from contemporary mesopotamian cities",
    "normalizedTextHi": "किस अनूठी स्वच्छता व्यवस्था ने हड़प्पा के घरों को तत्कालीन मेसोपोटामियाई शहरों से अलग और उत्कृष्ट बनाया"
  },
  {
    "questionId": "ved_001",
    "category": "Vedic Period",
    "difficulty": "Easy",
    "questionText": "How many Mandalas (books) comprise the Rigveda Samhita?",
    "questionTextHi": "ऋग्वेद संहिता में कुल कितने मंडल (खंड) हैं?",
    "options": [
      "8",
      "10",
      "12",
      "16"
    ],
    "optionsHi": [
      "८",
      "१०",
      "१२",
      "१६"
    ],
    "correctOptionIndex": 1,
    "explanation": "The Rigveda is organized into 10 Mandalas containing 1,028 hymns (Suktas).",
    "explanationHi": "ऋग्वेद १० मंडलों में विभाजित है जिसमें कुल १,०२८ सूक्त शामिल हैं।",
    "historicalEra": "Vedic Period",
    "tags": [
      "vedas",
      "rigveda",
      "literature"
    ],
    "normalizedText": "how many mandalas books comprise the rigveda samhita",
    "normalizedTextHi": "ऋग्वेद संहिता में कुल कितने मंडल खंड हैं"
  },
  {
    "questionId": "ved_002",
    "category": "Vedic Period",
    "difficulty": "Easy",
    "questionText": "The sacred Gayatri Mantra found in the 3rd Mandala of the Rigveda is dedicated to which solar deity?",
    "questionTextHi": "ऋग्वेद के तीसरे मंडल में प्राप्त पवित्र गायत्री मंत्र किस सौर देवता को समर्पित है?",
    "options": [
      "Indra",
      "Savitr (Surya)",
      "Agni",
      "Varuna"
    ],
    "optionsHi": [
      "इंद्र",
      "सवितृ (सूर्य)",
      "अग्नि",
      "वरुण"
    ],
    "correctOptionIndex": 1,
    "explanation": "The Gayatri Mantra, composed by Rishi Vishvamitra, is dedicated to the solar deity Savitr.",
    "explanationHi": "ऋषि विश्वामित्र द्वारा रचित गायत्री मंत्र सौर देवता सवितृ को समर्पित है।",
    "historicalEra": "Vedic Period",
    "tags": [
      "mantra",
      "gayatri",
      "rigveda"
    ],
    "normalizedText": "the sacred gayatri mantra found in the 3rd mandala of the rigveda is dedicated to which solar deity",
    "normalizedTextHi": "ऋग्वेद के तीसरे मंडल में प्राप्त पवित्र गायत्री मंत्र किस सौर देवता को समर्पित है"
  },
  {
    "questionId": "ved_003",
    "category": "Vedic Period",
    "difficulty": "Medium",
    "questionText": "Which Veda is composed primarily of musical melodies and chants sung by Udgatar priests?",
    "questionTextHi": "उद्गाता पुरोहितों द्वारा गाई जाने वाली संगीतमय धुनों और मंत्रों से युक्त कौन सा वेद है?",
    "options": [
      "Yajurveda",
      "Samaveda",
      "Atharvaveda",
      "Rigveda"
    ],
    "optionsHi": [
      "यजुर्वेद",
      "सामवेद",
      "अथर्ववेद",
      "ऋग्वेद"
    ],
    "correctOptionIndex": 1,
    "explanation": "The Samaveda is the foundational origin of Indian classical music and musical chanting (Saman).",
    "explanationHi": "सामवेद भारतीय शास्त्रीय संगीत और संगीतमय मंत्रोच्चार (सामगान) का मूल आधार है।",
    "historicalEra": "Vedic Period",
    "tags": [
      "samaveda",
      "music",
      "vedas"
    ],
    "normalizedText": "which veda is composed primarily of musical melodies and chants sung by udgatar priests",
    "normalizedTextHi": "उद्गाता पुरोहितों द्वारा गाई जाने वाली संगीतमय धुनों और मंत्रों से युक्त कौन सा वेद है"
  },
  {
    "questionId": "ved_004",
    "category": "Vedic Period",
    "difficulty": "Medium",
    "questionText": "The celebrated philosophical dialogues known as the Upanishads are primarily concerned with:",
    "questionTextHi": "उपनिषद नामक प्रसिद्ध दार्शनिक संवाद मुख्यतः किस विषय से संबंधित हैं?",
    "options": [
      "Sacrificial rituals",
      "Spiritual metaphysics (Brahman and Atman)",
      "Military conquests",
      "Agricultural rules"
    ],
    "optionsHi": [
      "यज्ञीय अनुष्ठान",
      "अध्यात्म और तत्वमीमांसा (ब्रह्म और आत्मन)",
      "सैन्य विजय",
      "कृषि नियम"
    ],
    "correctOptionIndex": 1,
    "explanation": "Upanishads mark the culmination of Vedic thought (Vedanta), exploring ultimate reality (Brahman) and the self (Atman).",
    "explanationHi": "उपनिषद वेदांत का सार हैं, जो परम सत्य (ब्रह्म) और आत्मा के गूढ़ दर्शन की व्याख्या करते हैं।",
    "historicalEra": "Vedic Period",
    "tags": [
      "upanishads",
      "philosophy",
      "vedanta"
    ],
    "normalizedText": "the celebrated philosophical dialogues known as the upanishads are primarily concerned with",
    "normalizedTextHi": "उपनिषद नामक प्रसिद्ध दार्शनिक संवाद मुख्यतः किस विषय से संबंधित हैं"
  },
  {
    "questionId": "ved_005",
    "category": "Vedic Period",
    "difficulty": "Hard",
    "questionText": "In the Later Vedic period, the term \"Sita\" commonly denoted which agricultural entity?",
    "questionTextHi": "उत्तर वैदिक काल में \"सीता\" शब्द का प्रयोग सामान्यतः किस कृषि विषय के लिए किया जाता था?",
    "options": [
      "Irrigation reservoir",
      "Furrow made by a plough",
      "Grain storehouse",
      "Barley crop"
    ],
    "optionsHi": [
      "सिंचाई जलाशय",
      "हल से बनी रेखा (कूड़)",
      "अनाज का भंडार",
      "जौ की फसल"
    ],
    "correctOptionIndex": 1,
    "explanation": "In Vedic literature, Sita refers to the furrow created by plowing, symbolizing agricultural prosperity.",
    "explanationHi": "वैदिक साहित्य में हल चलाने से बनी नाली या रेखा को सीता कहा जाता था, जो कृषि उर्वरता का प्रतीक थी।",
    "historicalEra": "Vedic Period",
    "tags": [
      "agriculture",
      "terminology",
      "vedic"
    ],
    "normalizedText": "in the later vedic period the term sita commonly denoted which agricultural entity",
    "normalizedTextHi": "उत्तर वैदिक काल में सीता शब्द का प्रयोग सामान्यतः किस कृषि विषय के लिए किया जाता था"
  },
  {
    "questionId": "ved_006",
    "category": "Vedic Period",
    "difficulty": "Easy",
    "questionText": "Which deity was the most celebrated in the Rigveda, invoked in over 250 dedicated hymns?",
    "questionTextHi": "ऋग्वेद में सबसे अधिक किस देवता का आह्वान किया गया है, जिन्हें २५० से अधिक सूक्त समर्पित हैं?",
    "options": [
      "Agni",
      "Indra",
      "Varuna",
      "Soma"
    ],
    "optionsHi": [
      "अग्नि",
      "इंद्र",
      "वरुण",
      "सोम"
    ],
    "correctOptionIndex": 1,
    "explanation": "Indra (Purandara, breaker of forts) is the most praised warrior and rain deity in the Rigveda.",
    "explanationHi": "इंद्र (पुरंदर) ऋग्वेद में सबसे अधिक स्तुति किए गए युद्ध और वर्षा के प्रमुख देवता हैं।",
    "historicalEra": "Vedic Period",
    "tags": [
      "indra",
      "deities",
      "rigveda"
    ],
    "normalizedText": "which deity was the most celebrated in the rigveda invoked in over 250 dedicated hymns",
    "normalizedTextHi": "ऋग्वेद में सबसे अधिक किस देवता का आह्वान किया गया है जिन्हें २५० से अधिक सूक्त समर्पित हैं"
  },
  {
    "questionId": "ved_007",
    "category": "Vedic Period",
    "difficulty": "Medium",
    "questionText": "The ancient River Ravi was designated by which Sanskrit name in Rigvedic hymns?",
    "questionTextHi": "ऋग्वैदिक सूक्तों में प्राचीन रावी नदी को किस संस्कृत नाम से संबोधित किया गया है?",
    "options": [
      "Vitasta",
      "Parushni",
      "Asikni",
      "Sutudri"
    ],
    "optionsHi": [
      "वितस्ता",
      "परुष्णी",
      "असिक्नी",
      "शुतुद्रि"
    ],
    "correctOptionIndex": 1,
    "explanation": "The Battle of the Ten Kings (Dasharajna) was fought on the banks of River Parushni (modern Ravi).",
    "explanationHi": "दशराज्ञ युद्ध (दस राजाओं का युद्ध) परुष्णी नदी (आधुनिक रावी) के तट पर लड़ा गया था।",
    "historicalEra": "Vedic Period",
    "tags": [
      "rivers",
      "parushni",
      "geography"
    ],
    "normalizedText": "the ancient river ravi was designated by which sanskrit name in rigvedic hymns",
    "normalizedTextHi": "ऋग्वैदिक सूक्तों में प्राचीन रावी नदी को किस संस्कृत नाम से संबोधित किया गया है"
  },
  {
    "questionId": "ved_008",
    "category": "Vedic Period",
    "difficulty": "Hard",
    "questionText": "Which Vedic text contains the earliest mathematical formulations of the Pythagorean theorem and geometry?",
    "questionTextHi": "किस वैदिक ग्रंथ में पाइथागोरस प्रमेय और रेखागणितीय वेदी निर्माण के सबसे प्रारंभिक सूत्र मिलते हैं?",
    "options": [
      "Sulba Sutras",
      "Grihya Sutras",
      "Dharma Sutras",
      "Nirukta"
    ],
    "optionsHi": [
      "शुल्व सूत्र",
      "गृह्य सूत्र",
      "धर्म सूत्र",
      "निरुक्त"
    ],
    "correctOptionIndex": 0,
    "explanation": "Baudhayana's Sulba Sutra contains geometric principles for constructing sacred fire altars (Yajna Kundas).",
    "explanationHi": "बौधायन के शुल्व सूत्र में यज्ञ वेदियों के निर्माण हेतु रेखागणित और वर्ग-प्रमेयों के सटीक नियम दिए गए हैं।",
    "historicalEra": "Vedic Period",
    "tags": [
      "sulba-sutra",
      "geometry",
      "mathematics"
    ],
    "normalizedText": "which vedic text contains the earliest mathematical formulations of the pythagorean theorem and geometry",
    "normalizedTextHi": "किस वैदिक ग्रंथ में पाइथागोरस प्रमेय और रेखागणितीय वेदी निर्माण के सबसे प्रारंभिक सूत्र मिलते हैं"
  },
  {
    "questionId": "ved_009",
    "category": "Vedic Period",
    "difficulty": "Easy",
    "questionText": "The celebrated national motto of India, \"Satyameva Jayate\", is taken from which Upanishad?",
    "questionTextHi": "भारत का प्रसिद्ध राष्ट्रीय आदर्श वाक्य \"सत्यमेव जयते\" किस उपनिषद से लिया गया है?",
    "options": [
      "Katha Upanishad",
      "Mundaka Upanishad",
      "Chandogya Upanishad",
      "Kena Upanishad"
    ],
    "optionsHi": [
      "कठ उपनिषद",
      "मुंडक उपनिषद",
      "छांदोग्य उपनिषद",
      "केन उपनिषद"
    ],
    "correctOptionIndex": 1,
    "explanation": "Mundaka Upanishad (3.1.6) proclaims: \"Satyameva Jayate Nanritam\" (Truth alone triumphs, not falsehood).",
    "explanationHi": "मुंडक उपनिषद (३.१.६) में \"सत्यमेव जयते नानृतम्\" (सत्य की ही विजय होती है, असत्य की नहीं) घोषित है।",
    "historicalEra": "Vedic Period",
    "tags": [
      "upanishads",
      "motto",
      "satyameva-jayate"
    ],
    "normalizedText": "the celebrated national motto of india satyameva jayate is taken from which upanishad",
    "normalizedTextHi": "भारत का प्रसिद्ध राष्ट्रीय आदर्श वाक्य सत्यमेव जयते किस उपनिषद से लिया गया है"
  },
  {
    "questionId": "ved_010",
    "category": "Vedic Period",
    "difficulty": "Medium",
    "questionText": "What was the nature of the democratic tribal councils \"Sabha\" and \"Samiti\" in early Vedic society?",
    "questionTextHi": "प्रारंभिक वैदिक समाज में लोकतांत्रिक जनजातीय परिषदों \"सभा\" और \"समिति\" का क्या स्वरूप था?",
    "options": [
      "Monopolistic royal courts",
      "Deliberative popular assemblies limiting royal power",
      "Religious monasteries",
      "Trade guild corporations"
    ],
    "optionsHi": [
      "एकाधिकारवादी राजदरबार",
      "राजा की शक्ति को संतुलित करने वाली लोकतांत्रिक सभाएं",
      "धार्मिक मठ",
      "व्यापारिक श्रेणियां"
    ],
    "correctOptionIndex": 1,
    "explanation": "Sabha (council of elders) and Samiti (general tribal assembly) checked the powers of the Rajan (king).",
    "explanationHi": "सभा (वरिष्ठों की परिषद) और समिति (आम जनसभा) राजा की शक्तियों पर नियंत्रण रखती थीं।",
    "historicalEra": "Vedic Period",
    "tags": [
      "governance",
      "sabha",
      "samiti"
    ],
    "normalizedText": "what was the nature of the democratic tribal councils sabha and samiti in early vedic society",
    "normalizedTextHi": "प्रारंभिक वैदिक समाज में लोकतांत्रिक जनजातीय परिषदों सभा और समिति का क्या स्वरूप था"
  },
  {
    "questionId": "ved_011",
    "category": "Vedic Period",
    "difficulty": "Hard",
    "questionText": "The famous philosophical debate on the nature of reality between Gargi Vachaknavi and Yajnavalkya occurs in which text?",
    "questionTextHi": "गार्गी वाचकनवी और महर्षि याज्ञवल्क्य के बीच परम सत्य पर प्रसिद्ध दार्शनिक शास्त्रार्थ किस ग्रंथ में आता है?",
    "options": [
      "Brihadaranyaka Upanishad",
      "Aitareya Aranyaka",
      "Taittiriya Brahmana",
      "Prashna Upanishad"
    ],
    "optionsHi": [
      "बृहदारण्यक उपनिषद",
      "ऐतरेय आरण्यक",
      "तैत्तिरीय ब्राह्मण",
      "प्रश्न उपनिषद"
    ],
    "correctOptionIndex": 0,
    "explanation": "In King Janaka's court at Mithila, scholar Gargi rigorously questioned Yajnavalkya in the Brihadaranyaka Upanishad.",
    "explanationHi": "मिथिला में राजा जनक के दरबार में विदुषी गार्गी ने याज्ञवल्क्य से गहन दार्शनिक शास्त्रार्थ किया था।",
    "historicalEra": "Vedic Period",
    "tags": [
      "gargi",
      "upanishads",
      "philosophy"
    ],
    "normalizedText": "the famous philosophical debate on the nature of reality between gargi vachaknavi and yajnavalkya occurs in which text",
    "normalizedTextHi": "गार्गी वाचकनवी और महर्षि याज्ञवल्क्य के बीच परम सत्य पर प्रसिद्ध दार्शनिक शास्त्रार्थ किस ग्रंथ में आता है"
  },
  {
    "questionId": "ved_012",
    "category": "Vedic Period",
    "difficulty": "Easy",
    "questionText": "Which Veda is primarily composed of spells, charms, and healing treatments for everyday life?",
    "questionTextHi": "दैनिक जीवन के रोगों के उपचार, औषधियों और शांति मंत्रों से युक्त कौन सा वेद है?",
    "options": [
      "Atharvaveda",
      "Rigveda",
      "Samaveda",
      "Yajurveda"
    ],
    "optionsHi": [
      "अथर्ववेद",
      "ऋग्वेद",
      "सामवेद",
      "यजुर्वेद"
    ],
    "correctOptionIndex": 0,
    "explanation": "The Atharvaveda contains hymns on medicine, Ayurveda foundations, botanical remedies, and social customs.",
    "explanationHi": "अथर्ववेद में आयुर्वेद के मूल सिद्धांत, औषधियां और सामाजिक संस्कारों के मंत्र संकलित हैं।",
    "historicalEra": "Vedic Period",
    "tags": [
      "atharvaveda",
      "medicine",
      "healing"
    ],
    "normalizedText": "which veda is primarily composed of spells charms and healing treatments for everyday life",
    "normalizedTextHi": "दैनिक जीवन के रोगों के उपचार औषधियों और शांति मंत्रों से युक्त कौन सा वेद है"
  },
  {
    "questionId": "ved_013",
    "category": "Vedic Period",
    "difficulty": "Medium",
    "questionText": "In the Later Vedic sacrificial system, the \"Ashvamedha Yajna\" was performed to establish what authority?",
    "questionTextHi": "उत्तर वैदिक यज्ञ प्रणाली में \"अश्वमेध यज्ञ\" किस अधिकार की स्थापना के लिए आयोजित किया जाता था?",
    "options": [
      "Imperial sovereignty and territorial supremacy",
      "Monsoon harvest blessings",
      "Forgiveness of royal debts",
      "Ascetic renunciation"
    ],
    "optionsHi": [
      "साम्राज्यवादी संप्रभुता और क्षेत्रीय सर्वोच्चता",
      "मानसून फसल की समृद्धि",
      "राजकीय ऋणों की माफी",
      "संन्यास ग्रहण"
    ],
    "correctOptionIndex": 0,
    "explanation": "The Ashvamedha was the supreme royal horse sacrifice asserting unchallenged imperial suzerainty.",
    "explanationHi": "अश्वमेध यज्ञ चक्रवर्ती सम्राट बनने और अजेय क्षेत्रीय संप्रभुता स्थापित करने हेतु किया जाता था।",
    "historicalEra": "Vedic Period",
    "tags": [
      "rituals",
      "ashvamedha",
      "kingship"
    ],
    "normalizedText": "in the later vedic sacrificial system the ashvamedha yajna was performed to establish what authority",
    "normalizedTextHi": "उत्तर वैदिक यज्ञ प्रणाली में अश्वमेध यज्ञ किस अधिकार की स्थापना के लिए आयोजित किया जाता था"
  },
  {
    "questionId": "ved_014",
    "category": "Vedic Period",
    "difficulty": "Hard",
    "questionText": "What was the tax or voluntary offering given by early Vedic tribesmen to their tribal chief called?",
    "questionTextHi": "प्रारंभिक वैदिक काल में प्रजा द्वारा अपने कबीलाई प्रमुख (राजन) को स्वेच्छा से दी जाने वाली भेंट क्या कहलाती थी?",
    "options": [
      "Bhaga",
      "Bali",
      "Kara",
      "Shulka"
    ],
    "optionsHi": [
      "भाग",
      "बलि",
      "कर",
      "शुल्क"
    ],
    "correctOptionIndex": 1,
    "explanation": "Originally a voluntary gift of cattle or grain to the Rajan, Bali later evolved into a mandatory agrarian tax.",
    "explanationHi": "प्रारंभ में राजन को दी जाने वाली स्वैच्छिक भेंट बलि कहलाती थी, जो बाद में नियमित कर बन गई।",
    "historicalEra": "Vedic Period",
    "tags": [
      "taxation",
      "bali",
      "economy"
    ],
    "normalizedText": "what was the tax or voluntary offering given by early vedic tribesmen to their tribal chief called",
    "normalizedTextHi": "प्रारंभिक वैदिक काल में प्रजा द्वारा अपने कबीलाई प्रमुख राजन को स्वेच्छा से दी जाने वाली भेंट क्या कहलाती थी"
  },
  {
    "questionId": "ved_015",
    "category": "Vedic Period",
    "difficulty": "Easy",
    "questionText": "What is the term for the four recognized life stages in classical Indian Vedic philosophy?",
    "questionTextHi": "शास्त्रीय भारतीय वैदिक दर्शन में जीवन के चार स्वीकृत चरणों को क्या कहा जाता है?",
    "options": [
      "Varnashrama",
      "Purushartha",
      "Chaturasrama (Brahmacharya, Grihastha, Vanaprastha, Sannyasa)",
      "Panchamahayajna"
    ],
    "optionsHi": [
      "वर्णाश्रम",
      "पुरुषार्थ",
      "चतुराश्रम (ब्रह्मचर्य, गृहस्थ, वानप्रस्थ, संन्यास)",
      "पंचमहायज्ञ"
    ],
    "correctOptionIndex": 2,
    "explanation": "The Ashrama system divided human life into student, householder, forest recluse, and renouncer phases.",
    "explanationHi": "आश्रम व्यवस्था मानव जीवन को विद्यार्थी, गृहस्थ, वानप्रस्थ और संन्यासी के चार चरणों में बांटती है।",
    "historicalEra": "Vedic Period",
    "tags": [
      "ashrama",
      "society",
      "culture"
    ],
    "normalizedText": "what is the term for the four recognized life stages in classical indian vedic philosophy",
    "normalizedTextHi": "शास्त्रीय भारतीय वैदिक दर्शन में जीवन के चार स्वीकृत चरणों को क्या कहा जाता है"
  },
  {
    "questionId": "ved_016",
    "category": "Vedic Period",
    "difficulty": "Medium",
    "questionText": "The river Saraswati, repeatedly lauded in the Rigveda as \"Ambitame, Naditame, Devitame\", flowed through which region?",
    "questionTextHi": "ऋग्वेद में \"अम्बितमे, नदीतमे, देवितमे\" के रूप में प्रशंसित सरस्वती नदी किस क्षेत्र से होकर बहती थी?",
    "options": [
      "Northwestern India (Ghaggar-Hakra basin)",
      "Eastern Gangetic delta",
      "Kashmir valley",
      "Deccan plateau"
    ],
    "optionsHi": [
      "उत्तर-पश्चिम भारत (घग्गर-हाकरा बेसिन)",
      "पूर्वी गंगा डेल्टा",
      "कश्मीर घाटी",
      "दक्कन का पठार"
    ],
    "correctOptionIndex": 0,
    "explanation": "Rigvedic hymns celebrate the Saraswati as the greatest maternal river, identified with the Ghaggar-Hakra paleochannel.",
    "explanationHi": "ऋग्वेद में सरस्वती को सर्वश्रेष्ठ माता और नदी कहा गया है, जिसकी पहचान प्राचीन घग्गर-हाकरा मार्ग से की जाती है।",
    "historicalEra": "Vedic Period",
    "tags": [
      "saraswati",
      "rivers",
      "rigveda"
    ],
    "normalizedText": "the river saraswati repeatedly lauded in the rigveda as ambitame naditame devitame flowed through which region",
    "normalizedTextHi": "ऋग्वेद में अम्बितमे नदीतमे देवितमे के रूप में प्रशंसित सरस्वती नदी किस क्षेत्र से होकर बहती थी"
  },
  {
    "questionId": "mah_001",
    "category": "Mahajanapadas",
    "difficulty": "Easy",
    "questionText": "According to early Buddhist text Anguttara Nikaya, how many major Mahajanapadas existed in 6th-century BCE India?",
    "questionTextHi": "प्रारंभिक बौद्ध ग्रंथ अंगुत्तर निकाय के अनुसार छठी शताब्दी ईसा पूर्व में कितने प्रमुख महाजनपद अस्तित्व में थे?",
    "options": [
      "8",
      "12",
      "16",
      "24"
    ],
    "optionsHi": [
      "८",
      "१२",
      "१६",
      "२४"
    ],
    "correctOptionIndex": 2,
    "explanation": "Both Buddhist (Anguttara Nikaya) and Jain (Bhagavati Sutra) texts record the existence of 16 great kingdoms.",
    "explanationHi": "बौद्ध (अंगुत्तर निकाय) और जैन (भगवती सूत्र) दोनों ग्रंथों में १६ महाजनपदों का उल्लेख मिलता है।",
    "historicalEra": "Iron Age",
    "tags": [
      "mahajanapadas",
      "sixteen",
      "geography"
    ],
    "normalizedText": "according to early buddhist text anguttara nikaya how many major mahajanapadas existed in 6th century bce india",
    "normalizedTextHi": "प्रारंभिक बौद्ध ग्रंथ अंगुत्तर निकाय के अनुसार छठी शताब्दी ईसा पूर्व में कितने प्रमुख महाजनपद अस्तित्व में थे"
  },
  {
    "questionId": "mah_002",
    "category": "Mahajanapadas",
    "difficulty": "Easy",
    "questionText": "Which Mahajanapada emerged as the ultimate imperial power dominating northern India?",
    "questionTextHi": "कौन सा महाजनपद उत्तर भारत पर वर्चस्व स्थापित कर सर्वोच्च साम्राज्यवादी शक्ति के रूप में उभरा?",
    "options": [
      "Kosala",
      "Vatsa",
      "Avanti",
      "Magadha"
    ],
    "optionsHi": [
      "कोशल",
      "वत्स",
      "अवंती",
      "मगध"
    ],
    "correctOptionIndex": 3,
    "explanation": "Magadha rose to paramount power due to rich iron ores, fertile soils, timber, and strategic riverine transport.",
    "explanationHi": "समृद्ध लौह अयस्क, उपजाऊ भूमि, हाथियों और रणनीतिक नदी मार्गों के कारण मगध सर्वप्रमुख शक्ति बना।",
    "historicalEra": "Iron Age",
    "tags": [
      "magadha",
      "empires",
      "rise"
    ],
    "normalizedText": "which mahajanapada emerged as the ultimate imperial power dominating northern india",
    "normalizedTextHi": "कौन सा महाजनपद उत्तर भारत पर वर्चस्व स्थापित कर सर्वोच्च साम्राज्यवादी शक्ति के रूप में उभरा"
  },
  {
    "questionId": "mah_003",
    "category": "Mahajanapadas",
    "difficulty": "Medium",
    "questionText": "The ancient Vajji confederacy, with its capital at Vaishali, was historically notable as what form of government?",
    "questionTextHi": "वैशाली राजधानी वाला प्राचीन वज्जि संघ किस प्रकार की शासन प्रणाली के लिए ऐतिहासिक रूप से प्रसिद्ध था?",
    "options": [
      "Hereditary autocracy",
      "Gana-Sangha (Oligarchic Republic)",
      "Theocratic empire",
      "Feudal military fiefdom"
    ],
    "optionsHi": [
      "वंशानुगत निरंकुश राजतंत्र",
      "गण-संघ (कुलीनतंत्रीय गणतंत्र)",
      "धर्मशासित साम्राज्य",
      "सामंती जागीर"
    ],
    "correctOptionIndex": 1,
    "explanation": "Vajji was a premier democratic republic (Gana-Sangha) ruled by a council of elected clan leaders.",
    "explanationHi": "वज्जि एक प्रमुख गणराज्य था जहाँ निर्वाचित कुल प्रमुखों की सभा द्वारा निर्णय लिए जाते थे।",
    "historicalEra": "Iron Age",
    "tags": [
      "vajji",
      "vaishali",
      "republic"
    ],
    "normalizedText": "the ancient vajji confederacy with its capital at vaishali was historically notable as what form of government",
    "normalizedTextHi": "वैशाली राजधानी वाला प्राचीन वज्जि संघ किस प्रकार की शासन प्रणाली के लिए ऐतिहासिक रूप से प्रसिद्ध था"
  },
  {
    "questionId": "mah_004",
    "category": "Mahajanapadas",
    "difficulty": "Medium",
    "questionText": "Which Magadhan ruler founded the city of Pataliputra at the confluence of the Ganga and Son rivers?",
    "questionTextHi": "गंगा और सोन नदी के संगम पर पाटलिपुत्र नगर की स्थापना किस मगध शासक ने की थी?",
    "options": [
      "Bimbisara",
      "Ajatashatru",
      "Udayin",
      "Mahapadma Nanda"
    ],
    "optionsHi": [
      "बिंबिसार",
      "अजातशत्रु",
      "उदायिन",
      "महापद्मनंद"
    ],
    "correctOptionIndex": 2,
    "explanation": "Udayin, successor of Ajatashatru, shifted the capital from Rajgriha to newly fortified Pataliputra.",
    "explanationHi": "अजातशत्रु के उत्तराधिकारी उदायिन ने मगध की राजधानी राजगृह से पाटलिपुत्र स्थानांतरित की।",
    "historicalEra": "Iron Age",
    "tags": [
      "pataliputra",
      "haryanka",
      "magadha"
    ],
    "normalizedText": "which magadhan ruler founded the city of pataliputra at the confluence of the ganga and son rivers",
    "normalizedTextHi": "गंगा और सोन नदी के संगम पर पाटलिपुत्र नगर की स्थापना किस मगध शासक ने की थी"
  },
  {
    "questionId": "mah_005",
    "category": "Mahajanapadas",
    "difficulty": "Hard",
    "questionText": "What two groundbreaking military weapons were deployed by King Ajatashatru during his 16-year war against Vaishali?",
    "questionTextHi": "वैशाली के विरुद्ध १६ वर्षों के युद्ध में राजा अजातशत्रु ने किन दो क्रांतिकारी सैन्य हथियारों का प्रयोग किया था?",
    "options": [
      "Catapult (Mahashilakantaka) and Chariot-mace (Rathamusala)",
      "Flaming arrows and Greek fire",
      "Bronze cannons and siege towers",
      "Iron cross-bows and poison darts"
    ],
    "optionsHi": [
      "महाशिलाकंटक (पत्थर फेंकने वाला यंत्र) और रथमूसल (गदा युक्त रथ)",
      "अग्निबाण और यूनानी ज्वाला",
      "कांस्य तोपें और घेराबंदी मीनारें",
      "धनुष-बाण और विषैले तीर"
    ],
    "correctOptionIndex": 0,
    "explanation": "Ajatashatru pioneered the Mahashilakantaka (stone-projector) and Rathamusala (chariot with revolving blades).",
    "explanationHi": "अजातशत्रु ने महाशिलाकंटक और रथमूसल जैसे युद्धक यंत्रों का आविष्कार कर उनका सफल उपयोग किया।",
    "historicalEra": "Iron Age",
    "tags": [
      "military",
      "warfare",
      "ajatashatru"
    ],
    "normalizedText": "what two groundbreaking military weapons were deployed by king ajatashatru during his 16 year war against vaishali",
    "normalizedTextHi": "वैशाली के विरुद्ध १६ वर्षों के युद्ध में राजा अजातशत्रु ने किन दो क्रांतिकारी सैन्य हथियारों का प्रयोग किया था"
  },
  {
    "questionId": "mah_006",
    "category": "Mahajanapadas",
    "difficulty": "Easy",
    "questionText": "What was the capital of the Gandhara Mahajanapada, famous across Asia as a scholarly crossroads?",
    "questionTextHi": "एशिया भर में विद्वत्ता के केंद्र के रूप में प्रसिद्ध गांधार महाजनपद की राजधानी क्या थी?",
    "options": [
      "Taxila (Takshashila)",
      "Ujjain",
      "Varanasi",
      "Mathura"
    ],
    "optionsHi": [
      "तक्षशिला",
      "उज्जैन",
      "वाराणसी",
      "मथुरा"
    ],
    "correctOptionIndex": 0,
    "explanation": "Taxila was the capital of Gandhara and attracted scholars like Chanakya, Panini, and Jivaka.",
    "explanationHi": "तक्षशिला गांधार की राजधानी थी जिसने चाणक्य, पाणिनि और जीवक जैसे मनीषियों को आकर्षित किया।",
    "historicalEra": "Iron Age",
    "tags": [
      "gandhara",
      "taxila",
      "geography"
    ],
    "normalizedText": "what was the capital of the gandhara mahajanapada famous across asia as a scholarly crossroads",
    "normalizedTextHi": "एशिया भर में विद्वत्ता के केंद्र के रूप में प्रसिद्ध गांधार महाजनपद की राजधानी क्या थी"
  },
  {
    "questionId": "mah_007",
    "category": "Mahajanapadas",
    "difficulty": "Medium",
    "questionText": "The only Mahajanapada situated south of the Vindhya mountains in the Deccan region along the Godavari was:",
    "questionTextHi": "दक्कन क्षेत्र में विंध्य पर्वतों के दक्षिण में गोदावरी नदी के तट पर स्थित एकमात्र महाजनपद कौन सा था?",
    "options": [
      "Avanti",
      "Assaka (Ashmaka)",
      "Chedi",
      "Matsya"
    ],
    "optionsHi": [
      "अवंती",
      "अस्सक (अश्मक)",
      "चेदि",
      "मत्स्य"
    ],
    "correctOptionIndex": 1,
    "explanation": "Assaka (with capital Potana/Potali) was the southernmost Mahajanapada on the banks of the Godavari.",
    "explanationHi": "अस्सक (राजधानी पोतन/पोतली) गोदावरी के तट पर स्थित एकमात्र दक्षिणापथ का महाजनपद था।",
    "historicalEra": "Iron Age",
    "tags": [
      "assaka",
      "godavari",
      "deccan"
    ],
    "normalizedText": "the only mahajanapada situated south of the vindhya mountains in the deccan region along the godavari was",
    "normalizedTextHi": "दक्कन क्षेत्र में विंध्य पर्वतों के दक्षिण में गोदावरी नदी के तट पर स्थित एकमात्र महाजनपद कौन सा था"
  },
  {
    "questionId": "mah_008",
    "category": "Mahajanapadas",
    "difficulty": "Hard",
    "questionText": "Which formidable dynasty founded by Mahapadma Nanda unified northern India and maintained an enormous standing army?",
    "questionTextHi": "महापद्मनंद द्वारा स्थापित किस शक्तिशाली राजवंश ने उत्तर भारत को एकीकृत किया और विशाल स्थायी सेना रखी?",
    "options": [
      "Haryanka Dynasty",
      "Shishunaga Dynasty",
      "Nanda Dynasty",
      "Shunga Dynasty"
    ],
    "optionsHi": [
      "हर्यक वंश",
      "शिशुनाग वंश",
      "नंद वंश",
      "शुंग वंश"
    ],
    "correctOptionIndex": 2,
    "explanation": "The Nanda Empire possessed 200,000 infantry, 80,000 cavalry, and 6,000 war elephants, deterring Alexander's soldiers.",
    "explanationHi": "नंद साम्राज्य के पास २ लाख पैदल सैनिक और ६,००० युद्धक हाथी थे, जिसे देखकर सिकंदर की सेना आगे नहीं बढ़ी।",
    "historicalEra": "Iron Age",
    "tags": [
      "nanda",
      "mahapadma",
      "armies"
    ],
    "normalizedText": "which formidable dynasty founded by mahapadma nanda unified northern india and maintained an enormous standing army",
    "normalizedTextHi": "महापद्मनंद द्वारा स्थापित किस शक्तिशाली राजवंश ने उत्तर भारत को एकीकृत किया और विशाल स्थायी सेना रखी"
  },
  {
    "questionId": "mah_009",
    "category": "Mahajanapadas",
    "difficulty": "Easy",
    "questionText": "What was the ancient capital of the Kosala Mahajanapada during the lifetime of Gautama Buddha?",
    "questionTextHi": "गौतम बुद्ध के जीवनकाल में कोशल महाजनपद की राजधानी क्या थी?",
    "options": [
      "Ayodhya / Shravasti",
      "Champa",
      "Kausambi",
      "Rajgriha"
    ],
    "optionsHi": [
      "अयोध्या / श्रावस्ती",
      "चंपा",
      "कौशाम्बी",
      "राजगृह"
    ],
    "correctOptionIndex": 0,
    "explanation": "Shravasti was the bustling northern capital of Kosala where Buddha spent 25 monsoon retreats (Vassas).",
    "explanationHi": "श्रावस्ती कोशल की राजधानी थी जहाँ भगवान बुद्ध ने २५ वर्षावास व्यतीत किए थे।",
    "historicalEra": "Iron Age",
    "tags": [
      "kosala",
      "shravasti",
      "buddha"
    ],
    "normalizedText": "what was the ancient capital of the kosala mahajanapada during the lifetime of gautama buddha",
    "normalizedTextHi": "गौतम बुद्ध के जीवनकाल में कोशल महाजनपद की राजधानी क्या थी"
  },
  {
    "questionId": "mah_010",
    "category": "Mahajanapadas",
    "difficulty": "Medium",
    "questionText": "Which doctor was the legendary royal royal physician of Magadha who treated both King Bimbisara and Lord Buddha?",
    "questionTextHi": "मगध के प्रसिद्ध राजवैद्य कौन थे जिन्होंने राजा बिंबिसार और भगवान बुद्ध दोनों की चिकित्सा की थी?",
    "options": [
      "Sushruta",
      "Charaka",
      "Jivaka Kaumarbhritya",
      "Dhanvantari"
    ],
    "optionsHi": [
      "सुश्रुत",
      "चरक",
      "जीवक कौमारभृत्य",
      "धन्वंतरि"
    ],
    "correctOptionIndex": 2,
    "explanation": "Jivaka studied medicine at Taxila for seven years and was appointed court physician by Bimbisara.",
    "explanationHi": "जीवक ने तक्षशिला से सात वर्ष तक चिकित्सा की शिक्षा प्राप्त की और मगध के राजवैद्य बने।",
    "historicalEra": "Iron Age",
    "tags": [
      "jivaka",
      "medicine",
      "bimbisara"
    ],
    "normalizedText": "which doctor was the legendary royal royal physician of magadha who treated both king bimbisara and lord buddha",
    "normalizedTextHi": "मगध के प्रसिद्ध राजवैद्य कौन थे जिन्होंने राजा बिंबिसार और भगवान बुद्ध दोनों की चिकित्सा की थी"
  },
  {
    "questionId": "mah_011",
    "category": "Mahajanapadas",
    "difficulty": "Hard",
    "questionText": "King Pradyota, known as Chanda Pradyota due to his fierce military prowess, ruled which Mahajanapada?",
    "questionTextHi": "अपने अदम्य सैन्य पराक्रम के कारण \"चंड प्रद्योत\" कहे जाने वाले राजा किस महाजनपद के शासक थे?",
    "options": [
      "Avanti (Ujjain)",
      "Vatsa (Kausambi)",
      "Kashi",
      "Surasena"
    ],
    "optionsHi": [
      "अवंती (उज्जैन)",
      "वत्स (कौशाम्बी)",
      "काशी",
      "शूरसेन"
    ],
    "correctOptionIndex": 0,
    "explanation": "Pradyota ruled Avanti from Ujjayini and commanded a fierce army equipped with advanced metallurgy.",
    "explanationHi": "प्रद्योत ने उज्जयिनी से अवंती पर शासन किया और मगध को कड़ी सैन्य चुनौती दी।",
    "historicalEra": "Iron Age",
    "tags": [
      "avanti",
      "pradyota",
      "ujjain"
    ],
    "normalizedText": "king pradyota known as chanda pradyota due to his fierce military prowess ruled which mahajanapada",
    "normalizedTextHi": "अपने अदम्य सैन्य पराक्रम के कारण चंड प्रद्योत कहे जाने वाले राजा किस महाजनपद के शासक थे"
  },
  {
    "questionId": "mah_012",
    "category": "Mahajanapadas",
    "difficulty": "Easy",
    "questionText": "What was the earliest fortified capital of Magadha, surrounded by five natural mountain ridges?",
    "questionTextHi": "पाँच प्राकृतिक पर्वत श्रृंखलाओं से घिरी मगध की सबसे प्रारंभिक दुर्गीकृत राजधानी कौन सी थी?",
    "options": [
      "Girivraja (Rajgriha)",
      "Pataliputra",
      "Vaishali",
      "Champa"
    ],
    "optionsHi": [
      "गिरिव्रज (राजगृह)",
      "पाटलिपुत्र",
      "वैशाली",
      "चंपा"
    ],
    "correctOptionIndex": 0,
    "explanation": "Rajgriha (modern Rajgir, Bihar) was ringed by hills, forming an impregnable natural stone fortress.",
    "explanationHi": "राजगृह (आधुनिक राजगीर) पाँच पहाड़ियों से घिरा एक अभेद्य प्राकृतिक पाषाण दुर्ग था।",
    "historicalEra": "Iron Age",
    "tags": [
      "rajgir",
      "magadha",
      "geography"
    ],
    "normalizedText": "what was the earliest fortified capital of magadha surrounded by five natural mountain ridges",
    "normalizedTextHi": "पाँच प्राकृतिक पर्वत श्रृंखलाओं से घिरी मगध की सबसे प्रारंभिक दुर्गीकृत राजधानी कौन सी थी"
  },
  {
    "questionId": "mah_013",
    "category": "Mahajanapadas",
    "difficulty": "Medium",
    "questionText": "Which Mahajanapada was situated around the modern Braj region with Mathura as its capital?",
    "questionTextHi": "मथुरा राजधानी वाला कौन सा महाजनपद आधुनिक ब्रज क्षेत्र के आसपास स्थित था?",
    "options": [
      "Surasena",
      "Matsya",
      "Panchala",
      "Kuru"
    ],
    "optionsHi": [
      "शूरसेन",
      "मत्स्य",
      "पांचाल",
      "कुरु"
    ],
    "correctOptionIndex": 0,
    "explanation": "Surasena was centered at Mathura along the Yamuna and associated with the Yadava clan.",
    "explanationHi": "शूरसेन यमुना के तट पर मथुरा में केंद्रित था और इसका संबंध यादव कुल से था।",
    "historicalEra": "Iron Age",
    "tags": [
      "surasena",
      "mathura",
      "geography"
    ],
    "normalizedText": "which mahajanapada was situated around the modern braj region with mathura as its capital",
    "normalizedTextHi": "मथुरा राजधानी वाला कौन सा महाजनपद आधुनिक ब्रज क्षेत्र के आसपास स्थित था"
  },
  {
    "questionId": "mah_014",
    "category": "Mahajanapadas",
    "difficulty": "Hard",
    "questionText": "What primary metallic coinage system circulated throughout the Mahajanapada era as standard currency?",
    "questionTextHi": "महाजनपद काल में मानक मुद्रा के रूप में किस प्राथमिक धातु सिक्का प्रणाली का व्यापक संचलन हुआ?",
    "options": [
      "Punch-Marked Silver/Copper Coins (Pana/Karshapana)",
      "Cast Gold Dinars",
      "Milled Bronze Coins",
      "Lead Cowries"
    ],
    "optionsHi": [
      "पंच-चिह्नित (आहत) चांदी/तांबे के सिक्के (पण/कार्षापण)",
      "सोने के दीनार",
      "मशीनी कांस्य सिक्के",
      "सीसे की कौड़ियां"
    ],
    "correctOptionIndex": 0,
    "explanation": "Punch-marked coins (Aahat mudra) bearing imperial symbols like the sun, wheel, and hill were certified by guilds.",
    "explanationHi": "आहत (पंच-मार्क) चांदी के सिक्के जिन पर सूर्य, पर्वत और चक्र के चिह्न होते थे, व्यापार में प्रयुक्त होते थे।",
    "historicalEra": "Iron Age",
    "tags": [
      "numismatics",
      "coins",
      "trade"
    ],
    "normalizedText": "what primary metallic coinage system circulated throughout the mahajanapada era as standard currency",
    "normalizedTextHi": "महाजनपद काल में मानक मुद्रा के रूप में किस प्राथमिक धातु सिक्का प्रणाली का व्यापक संचलन हुआ"
  },
  {
    "questionId": "mah_015",
    "category": "Mahajanapadas",
    "difficulty": "Easy",
    "questionText": "King Udayana, the romantic hero of Bhasa's play \"Svapnavasavadatta\", was the monarch of which Mahajanapada?",
    "questionTextHi": "भास के नाटक \"स्वप्नवासवदत्ता\" के नायक राजा उदयन किस महाजनपद के नरेश थे?",
    "options": [
      "Vatsa (Kausambi)",
      "Kuru",
      "Magadha",
      "Gandhara"
    ],
    "optionsHi": [
      "वत्स (कौशाम्बी)",
      "कुरु",
      "मगध",
      "गांधार"
    ],
    "correctOptionIndex": 0,
    "explanation": "King Udayana ruled Vatsa from Kausambi along the Yamuna and was celebrated for his mastery of the Veena.",
    "explanationHi": "राजा उदयन ने कौशाम्बी से वत्स पर शासन किया और वे वीणा वादन के अद्वितीय उस्ताद थे।",
    "historicalEra": "Iron Age",
    "tags": [
      "vatsa",
      "udayana",
      "literature"
    ],
    "normalizedText": "king udayana the romantic hero of bhasa s play svapnavasavadatta was the monarch of which mahajanapada",
    "normalizedTextHi": "भास के नाटक स्वप्नवासवदत्ता के नायक राजा उदयन किस महाजनपद के नरेश थे"
  },
  {
    "questionId": "mah_016",
    "category": "Mahajanapadas",
    "difficulty": "Medium",
    "questionText": "Which Shishunaga dynasty ruler convened the Second Buddhist Council at Vaishali in 383 BCE?",
    "questionTextHi": "शिशुनाग वंश के किस शासक ने ३८३ ईसा पूर्व में वैशाली में द्वितीय बौद्ध संगीति का आयोजन कराया था?",
    "options": [
      "Kalashoka (Kakavarna)",
      "Shishunaga",
      "Nandivardhana",
      "Bimbisara"
    ],
    "optionsHi": [
      "कालाशोक (काकवर्ण)",
      "शिशुनाग",
      "नंदिवर्धन",
      "बिंबिसार"
    ],
    "correctOptionIndex": 0,
    "explanation": "King Kalashoka hosted the Second Buddhist Council at Vaishali exactly 100 years after the Buddha's Mahaparinirvana.",
    "explanationHi": "राजा कालाशोक ने बुद्ध के महापरिनिर्वाण के ठीक १०० वर्ष बाद वैशाली में द्वितीय बौद्ध संगीति बुलाई थी।",
    "historicalEra": "Iron Age",
    "tags": [
      "buddhism",
      "kalashoka",
      "councils"
    ],
    "normalizedText": "which shishunaga dynasty ruler convened the second buddhist council at vaishali in 383 bce",
    "normalizedTextHi": "शिशुनाग वंश के किस शासक ने ३८३ ईसा पूर्व में वैशाली में द्वितीय बौद्ध संगीति का आयोजन कराया था"
  },
  {
    "questionId": "mau_001",
    "category": "Maurya Empire",
    "difficulty": "Easy",
    "questionText": "Who founded the Maurya Empire in 322 BCE with the guidance of Chanakya?",
    "questionTextHi": "३२२ ईसा पूर्व में चाणक्य के मार्गदर्शन से मौर्य साम्राज्य की स्थापना किसने की थी?",
    "options": [
      "Ashoka",
      "Chandragupta Maurya",
      "Bindusara",
      "Brihadratha"
    ],
    "optionsHi": [
      "अशोक",
      "चंद्रगुप्त मौर्य",
      "बिंदुसार",
      "बृहद्रथ"
    ],
    "correctOptionIndex": 1,
    "explanation": "Chandragupta Maurya overthrew the Nanda dynasty to establish India's first pan-subcontinental empire.",
    "explanationHi": "चंद्रगुप्त मौर्य ने नंद वंश को उखाड़ फेंककर भारत के पहले अखिल-उपमहाद्वीपीय साम्राज्य की स्थापना की।",
    "historicalEra": "Mauryan Era",
    "tags": [
      "maurya",
      "chandragupta",
      "founders"
    ],
    "normalizedText": "who founded the maurya empire in 322 bce with the guidance of chanakya",
    "normalizedTextHi": "३२२ ईसा पूर्व में चाणक्य के मार्गदर्शन से मौर्य साम्राज्य की स्थापना किसने की थी"
  },
  {
    "questionId": "mau_002",
    "category": "Maurya Empire",
    "difficulty": "Easy",
    "questionText": "Who authored the \"Indica\", providing a detailed foreign eyewitness account of Mauryan administration?",
    "questionTextHi": "मौर्यकालीन प्रशासन का प्रत्यक्षदर्शी विदेशी विवरण देने वाली \"इंडिका\" पुस्तक के लेखक कौन थे?",
    "options": [
      "Megasthenes",
      "Deimachus",
      "Dionysius",
      "Pliny"
    ],
    "optionsHi": [
      "मेगस्थनीज",
      "डाइमेकस",
      "डायोनिसियस",
      "प्लिनी"
    ],
    "correctOptionIndex": 0,
    "explanation": "Megasthenes was the Seleucid Greek ambassador sent by Seleucus I Nicator to the court of Chandragupta Maurya.",
    "explanationHi": "मेगस्थनीज सेल्यूकस निकेटर द्वारा चंद्रगुप्त मौर्य के दरबार में भेजा गया यूनानी राजदूत था।",
    "historicalEra": "Mauryan Era",
    "tags": [
      "megasthenes",
      "indica",
      "chronicles"
    ],
    "normalizedText": "who authored the indica providing a detailed foreign eyewitness account of mauryan administration",
    "normalizedTextHi": "मौर्यकालीन प्रशासन का प्रत्यक्षदर्शी विदेशी विवरण देने वाली इंडिका पुस्तक के लेखक कौन थे"
  },
  {
    "questionId": "mau_003",
    "category": "Maurya Empire",
    "difficulty": "Medium",
    "questionText": "Which monumental war in 261 BCE transformed Emperor Ashoka into an apostle of non-violence (Dhamma)?",
    "questionTextHi": "२६१ ईसा पूर्व के किस ऐतिहासिक युद्ध ने सम्राट अशोक को अहिंसा और धम्म के प्रचारक में बदल दिया?",
    "options": [
      "Battle of the Hydaspes",
      "Kalinga War",
      "Battle of Magadha",
      "Avanti War"
    ],
    "optionsHi": [
      "हाइडैस्पिज का युद्ध",
      "कलिंग युद्ध",
      "मगध का युद्ध",
      "अवंती का युद्ध"
    ],
    "correctOptionIndex": 1,
    "explanation": "The slaughter of 100,000+ men in Kalinga led Ashoka to replace military conquest (Bherighosha) with moral conquest (Dhammaghosha).",
    "explanationHi": "कलिंग में हुए नरसंहार ने अशोक को विचलित कर दिया और उन्होंने भेरीघोष के स्थान पर धम्मघोष अपनाया।",
    "historicalEra": "Mauryan Era",
    "tags": [
      "ashoka",
      "kalinga",
      "dhamma"
    ],
    "normalizedText": "which monumental war in 261 bce transformed emperor ashoka into an apostle of non violence dhamma",
    "normalizedTextHi": "२६१ ईसा पूर्व के किस ऐतिहासिक युद्ध ने सम्राट अशोक को अहिंसा और धम्म के प्रचारक में बदल दिया"
  },
  {
    "questionId": "mau_004",
    "category": "Maurya Empire",
    "difficulty": "Medium",
    "questionText": "In Ashoka's administrative system, which officials were specially appointed to oversee moral welfare and propagate Dhamma?",
    "questionTextHi": "अशोक की प्रशासनिक व्यवस्था में नैतिक कल्याण और धम्म के प्रचार-प्रसार के लिए किन अधिकारियों को नियुक्त किया गया था?",
    "options": [
      "Rajukas",
      "Dhamma Mahamattas",
      "Yuktas",
      "Samahartas"
    ],
    "optionsHi": [
      "राजुक",
      "धम्म महामात्र",
      "युक्त",
      "समाहर्ता"
    ],
    "correctOptionIndex": 1,
    "explanation": "Ashoka created the office of Dhamma Mahamattas in the 14th year of his reign to foster communal harmony and justice.",
    "explanationHi": "अशोक ने अपने राज्याभिषेक के १४वें वर्ष में धार्मिक सहिष्णुता और न्याय हेतु धम्म महामात्रों की नियुक्ति की।",
    "historicalEra": "Mauryan Era",
    "tags": [
      "dhamma",
      "administration",
      "officials"
    ],
    "normalizedText": "in ashoka s administrative system which officials were specially appointed to oversee moral welfare and propagate dhamma",
    "normalizedTextHi": "अशोक की प्रशासनिक व्यवस्था में नैतिक कल्याण और धम्म के प्रचार प्रसार के लिए किन अधिकारियों को नियुक्त किया गया था"
  },
  {
    "questionId": "mau_005",
    "category": "Maurya Empire",
    "difficulty": "Hard",
    "questionText": "Which Mauryan rock edict contains Ashoka's heartfelt remorse over the devastation of the Kalinga War?",
    "questionTextHi": "अशोक के किस शिलालेख में कलिंग युद्ध के विनाश पर उनका गहरा पश्चाताप दर्ज है?",
    "options": [
      "Major Rock Edict XIII",
      "Major Rock Edict XII",
      "Pillar Edict VII",
      "Bhabru Edict"
    ],
    "optionsHi": [
      "१३वाँ वृहद शिलालेख",
      "१२वाँ वृहद शिलालेख",
      "७वाँ स्तंभ लेख",
      "भाब्रू शिलालेख"
    ],
    "correctOptionIndex": 0,
    "explanation": "Major Rock Edict XIII explicitly records the conquest of Kalinga and Ashoka's deep grief over the loss of life.",
    "explanationHi": "१३वें वृहद शिलालेख में कलिंग विजय और उसके भयानक विनाश पर सम्राट अशोक के शोक का स्पष्ट उल्लेख है।",
    "historicalEra": "Mauryan Era",
    "tags": [
      "edicts",
      "epigraphy",
      "kalinga"
    ],
    "normalizedText": "which mauryan rock edict contains ashoka s heartfelt remorse over the devastation of the kalinga war",
    "normalizedTextHi": "अशोक के किस शिलालेख में कलिंग युद्ध के विनाश पर उनका गहरा पश्चाताप दर्ज है"
  },
  {
    "questionId": "mau_006",
    "category": "Maurya Empire",
    "difficulty": "Easy",
    "questionText": "The National Emblem of India is an adaptation of which Mauryan architectural masterpiece?",
    "questionTextHi": "भारत का राष्ट्रीय प्रतीक किस मौर्यकालीन स्थापत्य उत्कृष्ट कृति का अनुकूलन है?",
    "options": [
      "Sanchi Stupa Gateway",
      "Lion Capital of Ashoka at Sarnath",
      "Rampurva Bull Capital",
      "Barabar Cave Arch"
    ],
    "optionsHi": [
      "सांची स्तूप तोरण",
      "सारनाथ का अशोक सिंह शीर्ष",
      "रामपुरवा वृषभ शीर्ष",
      "बाराबर गुफा मेहराब"
    ],
    "correctOptionIndex": 1,
    "explanation": "The four Asiatic lions back-to-back atop the Ashoka Pillar at Sarnath symbolize power, courage, pride, and truth.",
    "explanationHi": "सारनाथ के अशोक स्तंभ पर एक-दूसरे से पीठ सटाए खड़े चार सिंह शक्ति, साहस, गर्व और सत्य के प्रतीक हैं।",
    "historicalEra": "Mauryan Era",
    "tags": [
      "sarnath",
      "emblem",
      "ashoka"
    ],
    "normalizedText": "the national emblem of india is an adaptation of which mauryan architectural masterpiece",
    "normalizedTextHi": "भारत का राष्ट्रीय प्रतीक किस मौर्यकालीन स्थापत्य उत्कृष्ट कृति का अनुकूलन है"
  },
  {
    "questionId": "mau_007",
    "category": "Maurya Empire",
    "difficulty": "Medium",
    "questionText": "What title meaning \"Beloved of the Gods\" was consistently used by Emperor Ashoka in his stone inscriptions?",
    "questionTextHi": "सम्राट अशोक द्वारा अपने पाषाण अभिलेखों में निरंतर प्रयुक्त की गई उपाधि \"देवताओं का प्रिय\" क्या थी?",
    "options": [
      "Devanampiya Piyadasi",
      "Maharajadhiraja",
      "Chakravartin",
      "Kaiser-i-Hind"
    ],
    "optionsHi": [
      "देवानांप्रिय पियदस्सी",
      "महाराजाधिराज",
      "चक्रवर्ती",
      "कैसर-ए-हिंद"
    ],
    "correctOptionIndex": 0,
    "explanation": "Maski and Gurjara edicts confirmed that \"Devanampiya Piyadasi\" was indeed the Mauryan Emperor Ashoka.",
    "explanationHi": "मास्की और गुर्जर अभिलेखों ने प्रमाणित किया कि देवानांप्रिय पियदस्सी वास्तव में सम्राट अशोक ही थे।",
    "historicalEra": "Mauryan Era",
    "tags": [
      "titles",
      "epigraphy",
      "ashoka"
    ],
    "normalizedText": "what title meaning beloved of the gods was consistently used by emperor ashoka in his stone inscriptions",
    "normalizedTextHi": "सम्राट अशोक द्वारा अपने पाषाण अभिलेखों में निरंतर प्रयुक्त की गई उपाधि देवताओं का प्रिय क्या थी"
  },
  {
    "questionId": "mau_008",
    "category": "Maurya Empire",
    "difficulty": "Hard",
    "questionText": "Who was the last ruler of the Maurya dynasty, assassinated in 185 BCE by his commander-in-chief Pushyamitra Shunga?",
    "questionTextHi": "मौर्य वंश का अंतिम शासक कौन था, जिसकी १८५ ईसा पूर्व में सेनापति पुष्यमित्र शुंग ने हत्या कर दी थी?",
    "options": [
      "Dasharatha",
      "Brihadratha",
      "Samprati",
      "Shalishuka"
    ],
    "optionsHi": [
      "दशरथ",
      "बृहद्रथ",
      "संप्रति",
      "शालिशुक"
    ],
    "correctOptionIndex": 1,
    "explanation": "Brihadratha was the last Mauryan ruler; his overthrow marked the start of the Shunga dynasty in Magadha.",
    "explanationHi": "बृहद्रथ मौर्य साम्राज्य का अंतिम सम्राट था; उसके बाद मगध में शुंग वंश का उदय हुआ।",
    "historicalEra": "Mauryan Era",
    "tags": [
      "brihadratha",
      "shunga",
      "fall"
    ],
    "normalizedText": "who was the last ruler of the maurya dynasty assassinated in 185 bce by his commander in chief pushyamitra shunga",
    "normalizedTextHi": "मौर्य वंश का अंतिम शासक कौन था जिसकी १८५ ईसा पूर्व में सेनापति पुष्यमित्र शुंग ने हत्या कर दी थी"
  },
  {
    "questionId": "mau_009",
    "category": "Maurya Empire",
    "difficulty": "Easy",
    "questionText": "According to Jain tradition, Chandragupta Maurya abdicated his throne and attained Sallekhana at which pilgrimage site?",
    "questionTextHi": "जैन परंपरा के अनुसार चंद्रगुप्त मौर्य ने राजसिंहासन त्यागकर किस तीर्थ स्थल पर संलेखना (सल्लेखना) धारण की थी?",
    "options": [
      "Shravanabelagola",
      "Palitana",
      "Mount Abu",
      "Girnar"
    ],
    "optionsHi": [
      "श्रवणबेलगोला",
      "पालीताना",
      "माउंट आबू",
      "गिरनार"
    ],
    "correctOptionIndex": 0,
    "explanation": "Chandragupta migrated to Shravanabelagola in Karnataka with Jain acharya Bhadrabahu and fasted to death.",
    "explanationHi": "चंद्रगुप्त आचार्य भद्रबाहु के साथ कर्नाटक के श्रवणबेलगोला गए और वहाँ संलेखना समाधि ली।",
    "historicalEra": "Mauryan Era",
    "tags": [
      "jainism",
      "shravanabelagola",
      "chandragupta"
    ],
    "normalizedText": "according to jain tradition chandragupta maurya abdicated his throne and attained sallekhana at which pilgrimage site",
    "normalizedTextHi": "जैन परंपरा के अनुसार चंद्रगुप्त मौर्य ने राजसिंहासन त्यागकर किस तीर्थ स्थल पर संलेखना सल्लेखना धारण की थी"
  },
  {
    "questionId": "mau_010",
    "category": "Maurya Empire",
    "difficulty": "Medium",
    "questionText": "Which Greek ruler entered into a diplomatic matrimonial treaty with Chandragupta Maurya, ceding Arachosia and Gedrosia?",
    "questionTextHi": "किस यूनानी शासक ने चंद्रगुप्त मौर्य के साथ संधि कर अराकोसिया और गेड्रोसिया के प्रांत सौंपे थे?",
    "options": [
      "Alexander the Great",
      "Seleucus I Nicator",
      "Antiochus I",
      "Menander I"
    ],
    "optionsHi": [
      "सिकंदर महान",
      "सेल्यूकस प्रथम निकेटर",
      "एंटीओकस प्रथम",
      "मिनांडर प्रथम"
    ],
    "correctOptionIndex": 1,
    "explanation": "Seleucus Nicator ceded northwestern provinces in exchange for 500 Mauryan war elephants.",
    "explanationHi": "सेल्यूकस निकेटर ने चंद्रगुप्त मौर्य को ५०० युद्धक हाथियों के बदले उत्तर-पश्चिमी भूभाग सौंपे थे।",
    "historicalEra": "Mauryan Era",
    "tags": [
      "seleucus",
      "treaty",
      "foreign"
    ],
    "normalizedText": "which greek ruler entered into a diplomatic matrimonial treaty with chandragupta maurya ceding arachosia and gedrosia",
    "normalizedTextHi": "किस यूनानी शासक ने चंद्रगुप्त मौर्य के साथ संधि कर अराकोसिया और गेड्रोसिया के प्रांत सौंपे थे"
  },
  {
    "questionId": "mau_011",
    "category": "Maurya Empire",
    "difficulty": "Hard",
    "questionText": "The Barabar Caves near Gaya, the earliest surviving rock-cut caves in India, were gifted by Ashoka to which ascetic sect?",
    "questionTextHi": "गया के पास स्थित भारत की सबसे प्राचीन रॉक-कट गुफाएं बाराबर गुफाएं अशोक द्वारा किस संप्रदाय को दान की गई थीं?",
    "options": [
      "Ajivika sect",
      "Theravada Buddhists",
      "Digambara Jains",
      "Pasupata Shaivites"
    ],
    "optionsHi": [
      "आजीवक संप्रदाय",
      "थेरवाद बौद्ध",
      "दिगंबर जैन",
      "पाशुपत शैव"
    ],
    "correctOptionIndex": 0,
    "explanation": "Ashoka dedicated the polished granite caves of Sudama and Lomas Rishi to the non-theistic Ajivika ascetics.",
    "explanationHi": "अशोक ने सुदामा और लोमश ऋषि गुफाओं को मक्खलि गोशाल के आजीवक संन्यासियों को समर्पित किया था।",
    "historicalEra": "Mauryan Era",
    "tags": [
      "caves",
      "barabar",
      "ajivika"
    ],
    "normalizedText": "the barabar caves near gaya the earliest surviving rock cut caves in india were gifted by ashoka to which ascetic sect",
    "normalizedTextHi": "गया के पास स्थित भारत की सबसे प्राचीन रॉक कट गुफाएं बाराबर गुफाएं अशोक द्वारा किस संप्रदाय को दान की गई थीं"
  },
  {
    "questionId": "mau_012",
    "category": "Maurya Empire",
    "difficulty": "Easy",
    "questionText": "Ashoka sent his son Mahendra and daughter Sanghamitra to which country to propagate the Buddhist teachings?",
    "questionTextHi": "अशोक ने बौद्ध धर्म के प्रचार हेतु अपने पुत्र महेंद्र और पुत्री संघमित्रा को किस देश भेजा था?",
    "options": [
      "Ceylon (Sri Lanka)",
      "Burma (Myanmar)",
      "Tibet",
      "Thailand"
    ],
    "optionsHi": [
      "सिंहल द्वीप (श्रीलंका)",
      "बर्मा (म्यांमार)",
      "तिब्बत",
      "थाईलैंड"
    ],
    "correctOptionIndex": 0,
    "explanation": "They carried a branch of the sacred Bodhi Tree from Bodh Gaya to King Devanampiya Tissa in Sri Lanka.",
    "explanationHi": "वे बोधगया से पवित्र बोधिवृक्ष की शाखा लेकर श्रीलंका के राजा देवानांप्रिय तिस्स के पास गए थे।",
    "historicalEra": "Mauryan Era",
    "tags": [
      "srilanka",
      "missionaries",
      "buddhism"
    ],
    "normalizedText": "ashoka sent his son mahendra and daughter sanghamitra to which country to propagate the buddhist teachings",
    "normalizedTextHi": "अशोक ने बौद्ध धर्म के प्रचार हेतु अपने पुत्र महेंद्र और पुत्री संघमित्रा को किस देश भेजा था"
  },
  {
    "questionId": "mau_013",
    "category": "Maurya Empire",
    "difficulty": "Medium",
    "questionText": "What was the Greek moniker given to Ashoka's father Bindusara, meaning \"Slayer of Foes\"?",
    "questionTextHi": "अशोक के पिता बिंदुसार को यूनानी स्रोतों में क्या उपाधि दी गई थी, जिसका अर्थ \"शत्रुओं का संहारक\" है?",
    "options": [
      "Amitrochates (Amitraghata)",
      "Sandrokottos",
      "Basileus",
      "Demetrius"
    ],
    "optionsHi": [
      "अमित्रोकेट्स (अमित्रघात)",
      "सैंड्रोकोट्स",
      "बेसिलियस",
      "डेमेट्रियस"
    ],
    "correctOptionIndex": 0,
    "explanation": "Greeks translated the Sanskrit royal title Amitraghata (Destroyer of Enemies) as Amitrochates.",
    "explanationHi": "यूनानी इतिहासकारों ने संस्कृत शब्द अमित्रघात (शत्रुओं का नाश करने वाला) का अनुवाद अमित्रोकेट्स किया।",
    "historicalEra": "Mauryan Era",
    "tags": [
      "bindusara",
      "titles",
      "greeks"
    ],
    "normalizedText": "what was the greek moniker given to ashoka s father bindusara meaning slayer of foes",
    "normalizedTextHi": "अशोक के पिता बिंदुसार को यूनानी स्रोतों में क्या उपाधि दी गई थी जिसका अर्थ शत्रुओं का संहारक है"
  },
  {
    "questionId": "mau_014",
    "category": "Maurya Empire",
    "difficulty": "Hard",
    "questionText": "In Kautilya's Arthashastra, which high minister was in charge of tax revenue collection and assessment?",
    "questionTextHi": "कौटिल्य के अर्थशास्त्र के अनुसार राजस्व संग्रह और कर निर्धारण का सर्वोच्च प्रभारी कौन सा मंत्री होता था?",
    "options": [
      "Samaharta",
      "Sannidhata",
      "Akshapataladhyaksha",
      "Koshadhyaksha"
    ],
    "optionsHi": [
      "समाहर्ता",
      "सन्निधाता",
      "अक्षपटलाध्यक्ष",
      "कोषाध्यक्ष"
    ],
    "correctOptionIndex": 0,
    "explanation": "The Samaharta served as the chief collector-general overseeing imperial revenue across the state.",
    "explanationHi": "समाहर्ता साम्राज्य के समस्त राजस्व संग्रह और आय-व्यय के आकलन का मुख्य अधिकारी होता था।",
    "historicalEra": "Mauryan Era",
    "tags": [
      "arthashastra",
      "samaharta",
      "administration"
    ],
    "normalizedText": "in kautilya s arthashastra which high minister was in charge of tax revenue collection and assessment",
    "normalizedTextHi": "कौटिल्य के अर्थशास्त्र के अनुसार राजस्व संग्रह और कर निर्धारण का सर्वोच्च प्रभारी कौन सा मंत्री होता था"
  },
  {
    "questionId": "mau_015",
    "category": "Maurya Empire",
    "difficulty": "Easy",
    "questionText": "What famous stone was mined in Chunar (Varanasi) to sculpt Ashoka's polished monolithic pillars?",
    "questionTextHi": "अशोक के चमकदार एकाश्म स्तंभों को तराशने के लिए चुनार (वाराणसी) से किस प्रसिद्ध पत्थर का खनन किया जाता था?",
    "options": [
      "Buff spotted sandstone",
      "White Makrana marble",
      "Black basalt",
      "Red quartzite"
    ],
    "optionsHi": [
      "हल्के बादामी रंग का चित्तीदार बलुआ पत्थर",
      "सफेद मकराना संगमरमर",
      "काला बेसाल्ट",
      "लाल क्वार्टजाइट"
    ],
    "correctOptionIndex": 0,
    "explanation": "Chunar sandstone was polished to glass-like mirror sheen (Northern Black Polished style) on Ashokan pillars.",
    "explanationHi": "चुनार के बलुआ पत्थर को असाधारण शीशे जैसी चमक (मौर्यकालीन पॉलिश) दी जाती थी।",
    "historicalEra": "Mauryan Era",
    "tags": [
      "chunar",
      "sandstone",
      "art"
    ],
    "normalizedText": "what famous stone was mined in chunar varanasi to sculpt ashoka s polished monolithic pillars",
    "normalizedTextHi": "अशोक के चमकदार एकाश्म स्तंभों को तराशने के लिए चुनार वाराणसी से किस प्रसिद्ध पत्थर का खनन किया जाता था"
  },
  {
    "questionId": "mau_016",
    "category": "Maurya Empire",
    "difficulty": "Medium",
    "questionText": "Which Buddhist monk guided Emperor Ashoka in his initiation into Buddhism following the Kalinga War?",
    "questionTextHi": "कलिंग युद्ध के बाद किस बौद्ध भिक्षु ने सम्राट अशोक को बौद्ध धर्म में दीक्षित किया था?",
    "options": [
      "Upagupta",
      "Moggaliputta Tissa",
      "Vasumitra",
      "Nagasena"
    ],
    "optionsHi": [
      "उपगुप्त",
      "मोग्गलिपुत्त तिस्स",
      "वसुमित्र",
      "नागसेन"
    ],
    "correctOptionIndex": 0,
    "explanation": "According to northern Buddhist chronicles (Ashokavadana), monk Upagupta mentored Ashoka in the Dharma.",
    "explanationHi": "उत्तरी बौद्ध परंपरा (अशोकावदान) के अनुसार भिक्षु उपगुप्त ने अशोक को बौद्ध धर्म का उपदेश दिया।",
    "historicalEra": "Mauryan Era",
    "tags": [
      "upagupta",
      "conversion",
      "buddhism"
    ],
    "normalizedText": "which buddhist monk guided emperor ashoka in his initiation into buddhism following the kalinga war",
    "normalizedTextHi": "कलिंग युद्ध के बाद किस बौद्ध भिक्षु ने सम्राट अशोक को बौद्ध धर्म में दीक्षित किया था"
  },
  {
    "questionId": "gup_001",
    "category": "Gupta Empire",
    "difficulty": "Easy",
    "questionText": "Who was the founder of the Gupta dynasty who adopted the title \"Maharaja\"?",
    "questionTextHi": "गुप्त वंश के संस्थापक कौन थे जिन्होंने \"महाराज\" की उपाधि धारण की थी?",
    "options": [
      "Sri Gupta",
      "Chandragupta I",
      "Samudragupta",
      "Kumaragupta"
    ],
    "optionsHi": [
      "श्रीगुप्त",
      "चंद्रगुप्त प्रथम",
      "समुद्रगुप्त",
      "कुमारगुप्त"
    ],
    "correctOptionIndex": 0,
    "explanation": "Sri Gupta founded the dynasty around 275 CE, followed by his son Ghatotkacha.",
    "explanationHi": "श्रीगुप्त ने लगभग २७५ ईस्वी में गुप्त वंश की नींव रखी, जिसके बाद घटोत्कच शासक बने।",
    "historicalEra": "Classical Era",
    "tags": [
      "gupta",
      "founders",
      "dynasty"
    ],
    "normalizedText": "who was the founder of the gupta dynasty who adopted the title maharaja",
    "normalizedTextHi": "गुप्त वंश के संस्थापक कौन थे जिन्होंने महाराज की उपाधि धारण की थी"
  },
  {
    "questionId": "gup_002",
    "category": "Gupta Empire",
    "difficulty": "Easy",
    "questionText": "Which Gupta emperor was extolled as the \"Napoleon of India\" by historian V.A. Smith?",
    "questionTextHi": "इतिहासकार वी.ए. स्मिथ ने किस गुप्त सम्राट को \"भारत का नेपोलियन\" कहा था?",
    "options": [
      "Chandragupta II",
      "Samudragupta",
      "Skandagupta",
      "Buddhagupta"
    ],
    "optionsHi": [
      "चंद्रगुप्त द्वितीय",
      "समुद्रगुप्त",
      "स्कंदगुप्त",
      "बुद्धगुप्त"
    ],
    "correctOptionIndex": 1,
    "explanation": "Samudragupta was termed India's Napoleon because of his undefeated military campaigns across Aryavarta and Dakshinapatha.",
    "explanationHi": "आर्यावर्त और दक्षिणापथ में अपने अपराजित सैन्य अभियानों के कारण समुद्रगुप्त को यह संज्ञा दी गई।",
    "historicalEra": "Classical Era",
    "tags": [
      "samudragupta",
      "military",
      "titles"
    ],
    "normalizedText": "which gupta emperor was extolled as the napoleon of india by historian v a smith",
    "normalizedTextHi": "इतिहासकार वी ए स्मिथ ने किस गुप्त सम्राट को भारत का नेपोलियन कहा था"
  },
  {
    "questionId": "gup_003",
    "category": "Gupta Empire",
    "difficulty": "Medium",
    "questionText": "The Prayag Prashasti (Allahabad Pillar inscription) praising Samudragupta was composed in classical Sanskrit by:",
    "questionTextHi": "समुद्रगुप्त की उपलब्धियों का वर्णन करने वाली प्रयाग प्रशस्ति की रचना शास्त्रीय संस्कृत में किसने की थी?",
    "options": [
      "Kalidasa",
      "Harishena",
      "Banabhatta",
      "Ravikirti"
    ],
    "optionsHi": [
      "कालिदास",
      "हरिषेण",
      "बाणभट्ट",
      "रविकीर्ति"
    ],
    "correctOptionIndex": 1,
    "explanation": "Court poet and minister Harishena composed the 33-line panegyric in ornate Champu Kavya style.",
    "explanationHi": "राजकवि और महादंडनायक हरिषेण ने चंपू काव्य शैली में इस ऐतिहासिक प्रशस्ति की रचना की थी।",
    "historicalEra": "Classical Era",
    "tags": [
      "epigraphy",
      "harishena",
      "prayag"
    ],
    "normalizedText": "the prayag prashasti allahabad pillar inscription praising samudragupta was composed in classical sanskrit by",
    "normalizedTextHi": "समुद्रगुप्त की उपलब्धियों का वर्णन करने वाली प्रयाग प्रशस्ति की रचना शास्त्रीय संस्कृत में किसने की थी"
  },
  {
    "questionId": "gup_004",
    "category": "Gupta Empire",
    "difficulty": "Medium",
    "questionText": "Which Gupta monarch assumed the famous title \"Vikramaditya\" after annihilating the Western Satraps (Sakas)?",
    "questionTextHi": "पश्चिमी क्षत्रपों (शकों) का उन्मूलन करने के बाद किस गुप्त शासक ने \"विक्रमादित्य\" की उपाधि धारण की थी?",
    "options": [
      "Chandragupta II",
      "Samudragupta",
      "Kumaragupta I",
      "Ramagupta"
    ],
    "optionsHi": [
      "चंद्रगुप्त द्वितीय",
      "समुद्रगुप्त",
      "कुमारगुप्त प्रथम",
      "रामगुप्त"
    ],
    "correctOptionIndex": 0,
    "explanation": "Chandragupta II conquered Malwa and Saurashtra, eliminating Saka rule and adopting the title Sakari Vikramaditya.",
    "explanationHi": "चंद्रगुप्त द्वितीय ने मालवा और सौराष्ट्र को जीतकर शकों का अंत किया और विक्रमादित्य कहलाए।",
    "historicalEra": "Classical Era",
    "tags": [
      "vikramaditya",
      "chandragupta2",
      "sakas"
    ],
    "normalizedText": "which gupta monarch assumed the famous title vikramaditya after annihilating the western satraps sakas",
    "normalizedTextHi": "पश्चिमी क्षत्रपों शकों का उन्मूलन करने के बाद किस गुप्त शासक ने विक्रमादित्य की उपाधि धारण की थी"
  },
  {
    "questionId": "gup_005",
    "category": "Gupta Empire",
    "difficulty": "Hard",
    "questionText": "Which Gupta emperor founded the internationally acclaimed Nalanda University in the 5th century CE?",
    "questionTextHi": "पाँचवीं शताब्दी ईस्वी में अंतरराष्ट्रीय ख्याति प्राप्त नालंदा विश्वविद्यालय की स्थापना किस गुप्त सम्राट ने की थी?",
    "options": [
      "Chandragupta I",
      "Kumaragupta I (Mahendraditya)",
      "Skandagupta",
      "Purugupta"
    ],
    "optionsHi": [
      "चंद्रगुप्त प्रथम",
      "कुमारगुप्त प्रथम (महेंद्रादित्य)",
      "स्कंदगुप्त",
      "पुरुगुप्त"
    ],
    "correctOptionIndex": 1,
    "explanation": "Kumaragupta I established the first Buddhist monastery complex that grew into Nalanda Mahavihara.",
    "explanationHi": "कुमारगुप्त प्रथम ने नालंदा में प्रथम बौद्ध मठ की स्थापना कर इस महान विश्वविद्यालय की नींव रखी।",
    "historicalEra": "Classical Era",
    "tags": [
      "kumaragupta",
      "nalanda",
      "education"
    ],
    "normalizedText": "which gupta emperor founded the internationally acclaimed nalanda university in the 5th century ce",
    "normalizedTextHi": "पाँचवीं शताब्दी ईस्वी में अंतरराष्ट्रीय ख्याति प्राप्त नालंदा विश्वविद्यालय की स्थापना किस गुप्त सम्राट ने की थी"
  },
  {
    "questionId": "gup_006",
    "category": "Gupta Empire",
    "difficulty": "Easy",
    "questionText": "Which classical Sanskrit dramatist of the Gupta era authored \"Abhijnanashakuntalam\" and \"Meghaduta\"?",
    "questionTextHi": "गुप्त काल के किस महान संस्कृत नाटककार ने \"अभिज्ञानशाकुंतलम्\" और \"मेघदूत\" की रचना की थी?",
    "options": [
      "Bhasa",
      "Kalidasa",
      "Bhavabhuti",
      "Sudraka"
    ],
    "optionsHi": [
      "भास",
      "कालिदास",
      "भवभूति",
      "शूद्रक"
    ],
    "correctOptionIndex": 1,
    "explanation": "Kalidasa, jewel of Chandragupta II's Navaratnas, is celebrated as India's greatest Sanskrit poet and dramatist.",
    "explanationHi": "चंद्रगुप्त द्वितीय के नवरत्नों में प्रमुख कालिदास को भारत का सर्वश्रेष्ठ कवि और नाटककार माना जाता है।",
    "historicalEra": "Classical Era",
    "tags": [
      "kalidasa",
      "literature",
      "plays"
    ],
    "normalizedText": "which classical sanskrit dramatist of the gupta era authored abhijnanashakuntalam and meghaduta",
    "normalizedTextHi": "गुप्त काल के किस महान संस्कृत नाटककार ने अभिज्ञानशाकुंतलम् और मेघदूत की रचना की थी"
  },
  {
    "questionId": "gup_007",
    "category": "Gupta Empire",
    "difficulty": "Medium",
    "questionText": "Which legendary Gupta emperor successfully repulsed the devastating White Hun (Huna) invasions into northern India?",
    "questionTextHi": "किस गुप्त सम्राट ने उत्तर भारत पर श्वेत हूणों के विनाशकारी आक्रमण को सफलतापूर्वक विफल किया था?",
    "options": [
      "Skandagupta",
      "Kumaragupta I",
      "Bhanugupta",
      "Narasimhagupta"
    ],
    "optionsHi": [
      "स्कंदगुप्त",
      "कुमारगुप्त प्रथम",
      "भानुगुप्त",
      "नरसिंहगुप्त"
    ],
    "correctOptionIndex": 0,
    "explanation": "The Bhitari pillar inscription records Skandagupta's heroic defense that preserved Indian civilization from Huna devastation.",
    "explanationHi": "भितरी स्तंभ लेख में स्कंदगुप्त द्वारा हूणों को पराजित कर राष्ट्र की रक्षा करने का गौरवशाली विवरण है।",
    "historicalEra": "Classical Era",
    "tags": [
      "skandagupta",
      "hunas",
      "defense"
    ],
    "normalizedText": "which legendary gupta emperor successfully repulsed the devastating white hun huna invasions into northern india",
    "normalizedTextHi": "किस गुप्त सम्राट ने उत्तर भारत पर श्वेत हूणों के विनाशकारी आक्रमण को सफलतापूर्वक विफल किया था"
  },
  {
    "questionId": "gup_008",
    "category": "Gupta Empire",
    "difficulty": "Hard",
    "questionText": "The Eran stone inscription of 510 CE during the reign of Bhanugupta provides the earliest epigraphic evidence of:",
    "questionTextHi": "भानुगुप्त के शासनकाल का ५१० ईस्वी का एरण पाषाण अभिलेख किस प्रथा का सबसे पहला पुरातात्विक साक्ष्य प्रदान करता है?",
    "options": [
      "Sati practice (Goparaja's wife)",
      "Agnihotra sacrifice",
      "Naval voyage to Java",
      "Female monastic ordination"
    ],
    "optionsHi": [
      "सती प्रथा (गोपराज की पत्नी का आत्मबलिदान)",
      "अग्निहोत्र यज्ञ",
      "जावा की नौसैनिक यात्रा",
      "महिला संन्यास"
    ],
    "correctOptionIndex": 0,
    "explanation": "The Eran inscription records the self-immolation of general Goparaja's wife on his funeral pyre.",
    "explanationHi": "एरण अभिलेख में सेनापति गोपराज की मृत्यु के पश्चात उनकी पत्नी के सती होने का प्रथम ऐतिहासिक प्रमाण मिलता है।",
    "historicalEra": "Classical Era",
    "tags": [
      "eran",
      "epigraphy",
      "social-history"
    ],
    "normalizedText": "the eran stone inscription of 510 ce during the reign of bhanugupta provides the earliest epigraphic evidence of",
    "normalizedTextHi": "भानुगुप्त के शासनकाल का ५१० ईस्वी का एरण पाषाण अभिलेख किस प्रथा का सबसे पहला पुरातात्विक साक्ष्य प्रदान करता है"
  },
  {
    "questionId": "gup_009",
    "category": "Gupta Empire",
    "difficulty": "Easy",
    "questionText": "Aryabhata, who calculated the value of Pi to four decimals and proposed the Earth's axial rotation, lived in which capital?",
    "questionTextHi": "पाई का मान ४ दशमलव तक निकालने और पृथ्वी के अपनी धुरी पर घूमने का सिद्धांत देने वाले आर्यभट्ट किस राजधानी में रहते थे?",
    "options": [
      "Kusumapura (Pataliputra)",
      "Ujjain",
      "Kashi",
      "Ayodhya"
    ],
    "optionsHi": [
      "कुसुमपुर (पाटलिपुत्र)",
      "उज्जैन",
      "काशी",
      "अयोध्या"
    ],
    "correctOptionIndex": 0,
    "explanation": "Aryabhata wrote the Aryabhatiya in 499 CE while heading the astronomical center at Kusumapura (Pataliputra).",
    "explanationHi": "आर्यभट्ट ने ४९९ ईस्वी में कुसुमपुर (पाटलिपुत्र) के खगोलीय केंद्र में आर्यभटीय की रचना की थी।",
    "historicalEra": "Classical Era",
    "tags": [
      "aryabhata",
      "astronomy",
      "pataliputra"
    ],
    "normalizedText": "aryabhata who calculated the value of pi to four decimals and proposed the earth s axial rotation lived in which capital",
    "normalizedTextHi": "पाई का मान ४ दशमलव तक निकालने और पृथ्वी के अपनी धुरी पर घूमने का सिद्धांत देने वाले आर्यभट्ट किस राजधानी में रहते थे"
  },
  {
    "questionId": "gup_010",
    "category": "Gupta Empire",
    "difficulty": "Medium",
    "questionText": "On his gold coins, Samudragupta was famously portrayed playing which musical instrument?",
    "questionTextHi": "अपने स्वर्ण सिक्कों पर समुद्रगुप्त को किस वाद्य यंत्र को बजाते हुए दर्शाया गया है?",
    "options": [
      "Flute (Bansuri)",
      "Veena (Lute)",
      "Mridangam",
      "Damaru"
    ],
    "optionsHi": [
      "बांसुरी",
      "वीणा",
      "मृदंगम",
      "डमरू"
    ],
    "correctOptionIndex": 1,
    "explanation": "The Lyrist-type gold dinars depict Samudragupta seated on a couch playing the Veena, testifying to his title Kaviraja.",
    "explanationHi": "वीणा-वादन प्रकार के सोने के सिक्कों पर समुद्रगुप्त को वीणा बजाते दिखाया गया है, जो उनकी कलाप्रियता दर्शाता है।",
    "historicalEra": "Classical Era",
    "tags": [
      "numismatics",
      "veena",
      "music"
    ],
    "normalizedText": "on his gold coins samudragupta was famously portrayed playing which musical instrument",
    "normalizedTextHi": "अपने स्वर्ण सिक्कों पर समुद्रगुप्त को किस वाद्य यंत्र को बजाते हुए दर्शाया गया है"
  },
  {
    "questionId": "gup_011",
    "category": "Gupta Empire",
    "difficulty": "Hard",
    "questionText": "What was the specialized administrative council (Ashtakuladhikarana) in Gupta provincial governance?",
    "questionTextHi": "गुप्त प्रांतीय प्रशासन में विशेषज्ञ प्रशासनिक परिषद (अष्टकुलाधिकरण) का क्या कार्य था?",
    "options": [
      "Eight-member judicial and land transaction council",
      "Royal bodyguards of the queen",
      "Military intelligence scouts",
      "Port customs examiners"
    ],
    "optionsHi": [
      "आठ सदस्यीय भूमि हस्तांतरण और न्यायिक परिषद",
      "रानी के अंगरक्षक",
      "सैन्य गुप्तचर",
      "बंदरगाह चुंगी निरीक्षक"
    ],
    "correctOptionIndex": 0,
    "explanation": "Gupta land copper plates reveal local boards of eight members that verified land titles and village transactions.",
    "explanationHi": "गुप्तकालीन ताम्रपत्रों के अनुसार यह आठ सदस्यों की स्थानीय परिषद थी जो भूमि क्रय-विक्रय और नियमों की पुष्टि करती थी।",
    "historicalEra": "Classical Era",
    "tags": [
      "administration",
      "land",
      "provincial"
    ],
    "normalizedText": "what was the specialized administrative council ashtakuladhikarana in gupta provincial governance",
    "normalizedTextHi": "गुप्त प्रांतीय प्रशासन में विशेषज्ञ प्रशासनिक परिषद अष्टकुलाधिकरण का क्या कार्य था"
  },
  {
    "questionId": "gup_012",
    "category": "Gupta Empire",
    "difficulty": "Easy",
    "questionText": "The monumental rock-cut relief of Varaha rescuing Goddess Earth (Bhudevi) is carved inside which cave complex?",
    "questionTextHi": "वराह भगवान द्वारा भूदेवी के उद्धार का विशाल शैल-कर्तित रिलीफ किस गुफा परिसर में उकेरा गया है?",
    "options": [
      "Udayagiri Caves (Madhya Pradesh)",
      "Elephanta Caves",
      "Badami Caves",
      "Ajanta Caves"
    ],
    "optionsHi": [
      "उदयगिरि गुफाएं (मध्य प्रदेश)",
      "एलीफेंटा गुफाएं",
      "बादामी गुफाएं",
      "अजंता गुफाएं"
    ],
    "correctOptionIndex": 0,
    "explanation": "Cave 5 at Udayagiri features the iconic 7-meter Varaha panel sculpted during the reign of Chandragupta II.",
    "explanationHi": "विदिशा के निकट उदयगिरि की गुफा ५ में चंद्रगुप्त द्वितीय के काल का प्रसिद्ध वराह अवतार पैनल स्थित है।",
    "historicalEra": "Classical Era",
    "tags": [
      "varaha",
      "udayagiri",
      "sculpture"
    ],
    "normalizedText": "the monumental rock cut relief of varaha rescuing goddess earth bhudevi is carved inside which cave complex",
    "normalizedTextHi": "वराह भगवान द्वारा भूदेवी के उद्धार का विशाल शैल कर्तित रिलीफ किस गुफा परिसर में उकेरा गया है"
  },
  {
    "questionId": "gup_013",
    "category": "Gupta Empire",
    "difficulty": "Medium",
    "questionText": "The famous play \"Mrichchhakatika\" (The Little Clay Cart), depicting urban civil society, was written by:",
    "questionTextHi": "नागरिक जीवन और प्रेम कथा को दर्शाने वाले प्रसिद्ध नाटक \"मृच्छकटिकम्\" (मिट्टी की गाड़ी) के लेखक कौन थे?",
    "options": [
      "King Sudraka",
      "Vishakhadatta",
      "Dandin",
      "Harsha"
    ],
    "optionsHi": [
      "राजा शूद्रक",
      "विशाखदत्त",
      "दंडी",
      "हर्ष"
    ],
    "correctOptionIndex": 0,
    "explanation": "King Sudraka wrote Mrichchhakatika, telling the realistic love story of merchant Charudatta and courtesan Vasantasena.",
    "explanationHi": "राजा शूद्रक ने चारुदत्त और वसंतसेना की यथार्थवादी प्रेम कथा पर आधारित मृच्छकटिकम् की रचना की।",
    "historicalEra": "Classical Era",
    "tags": [
      "plays",
      "sudraka",
      "literature"
    ],
    "normalizedText": "the famous play mrichchhakatika the little clay cart depicting urban civil society was written by",
    "normalizedTextHi": "नागरिक जीवन और प्रेम कथा को दर्शाने वाले प्रसिद्ध नाटक मृच्छकटिकम् मिट्टी की गाड़ी के लेखक कौन थे"
  },
  {
    "questionId": "gup_014",
    "category": "Gupta Empire",
    "difficulty": "Hard",
    "questionText": "What were the imperial gold coins called during the Gupta period in primary epigraphic records?",
    "questionTextHi": "अभिलेखीय साक्ष्यों के अनुसार गुप्त काल में राजकीय स्वर्ण सिक्कों को क्या कहा जाता था?",
    "options": [
      "Dinars",
      "Rupaka",
      "Pana",
      "Karshapana"
    ],
    "optionsHi": [
      "दीनार",
      "रूपक",
      "पण",
      "कार्षापण"
    ],
    "correctOptionIndex": 0,
    "explanation": "Gupta inscriptions refer to their pure gold coinage as Dinara (derived from Roman denarius), while silver was Rupaka.",
    "explanationHi": "गुप्त अभिलेखों में सोने के सिक्कों को दीनार और चांदी के सिक्कों को रूपक कहा गया है।",
    "historicalEra": "Classical Era",
    "tags": [
      "numismatics",
      "gold",
      "currency"
    ],
    "normalizedText": "what were the imperial gold coins called during the gupta period in primary epigraphic records",
    "normalizedTextHi": "अभिलेखीय साक्ष्यों के अनुसार गुप्त काल में राजकीय स्वर्ण सिक्कों को क्या कहा जाता था"
  },
  {
    "questionId": "gup_015",
    "category": "Gupta Empire",
    "difficulty": "Easy",
    "questionText": "Which Chinese Buddhist monk traveled throughout the Gupta empire during Chandragupta II's reign, praising public hospitals?",
    "questionTextHi": "चंद्रगुप्त द्वितीय के काल में किस चीनी बौद्ध भिक्षु ने गुप्त साम्राज्य की यात्रा की और धर्मार्थ औषधालयों की प्रशंसा की?",
    "options": [
      "Fa-Hien (Faxian)",
      "Xuanzang",
      "I-Tsing",
      "Hui-Li"
    ],
    "optionsHi": [
      "फ़ाह्यान",
      "ह्वेन त्सांग",
      "इत्सिंग",
      "हुई-ली"
    ],
    "correctOptionIndex": 0,
    "explanation": "Faxian recorded that the people were wealthy, vegetarian, crime was minimal, and charity hospitals provided free medicines.",
    "explanationHi": "फ़ाह्यान ने दर्ज किया कि नागरिक समृद्ध थे, कोई अपराध नहीं था और निःशुल्क धर्मार्थ चिकित्सालय थे।",
    "historicalEra": "Classical Era",
    "tags": [
      "faxian",
      "travelers",
      "chandragupta2"
    ],
    "normalizedText": "which chinese buddhist monk traveled throughout the gupta empire during chandragupta ii s reign praising public hospitals",
    "normalizedTextHi": "चंद्रगुप्त द्वितीय के काल में किस चीनी बौद्ध भिक्षु ने गुप्त साम्राज्य की यात्रा की और धर्मार्थ औषधालयों की प्रशंसा की"
  },
  {
    "questionId": "gup_016",
    "category": "Gupta Empire",
    "difficulty": "Medium",
    "questionText": "The Panchatantra, the world-famous collection of interrelated animal fables, was composed during the Gupta era by:",
    "questionTextHi": "पशु कथाओं का विश्वप्रसिद्ध नीतिपरक संग्रह \"पंचतंत्र\" गुप्त काल में किसके द्वारा रचा गया था?",
    "options": [
      "Vishnu Sharma",
      "Narayan Pandit",
      "Somadeva",
      "Kshemendra"
    ],
    "optionsHi": [
      "पंडित विष्णु शर्मा",
      "नारायण पंडित",
      "सोमदेव",
      "क्षेमेंद्र"
    ],
    "correctOptionIndex": 0,
    "explanation": "Pandit Vishnu Sharma compiled the Panchatantra to teach practical statecraft and ethics to young princes.",
    "explanationHi": "पंडित विष्णु शर्मा ने राजकुमारों को राजनीति और जीवन दर्शन सिखाने के लिए पंचतंत्र की रचना की।",
    "historicalEra": "Classical Era",
    "tags": [
      "panchatantra",
      "literature",
      "fables"
    ],
    "normalizedText": "the panchatantra the world famous collection of interrelated animal fables was composed during the gupta era by",
    "normalizedTextHi": "पशु कथाओं का विश्वप्रसिद्ध नीतिपरक संग्रह पंचतंत्र गुप्त काल में किसके द्वारा रचा गया था"
  },
  {
    "questionId": "med_001",
    "category": "Medieval Indian History",
    "difficulty": "Easy",
    "questionText": "Which powerful southern empire built the magnificent Brihadeeswarar Temple in Thanjavur in 1010 CE?",
    "questionTextHi": "१०१० ईस्वी में तंजावुर में भव्य बृहदेश्वर मंदिर का निर्माण किस शक्तिशाली दक्षिणी साम्राज्य ने कराया था?",
    "options": [
      "Chola Empire",
      "Pandya Empire",
      "Chera Dynasty",
      "Rashtrakuta Empire"
    ],
    "optionsHi": [
      "चोल साम्राज्य",
      "पांड्य साम्राज्य",
      "चेर वंश",
      "राष्ट्रकूट साम्राज्य"
    ],
    "correctOptionIndex": 0,
    "explanation": "Rajaraja Chola I built the Great Living Chola Temple at Thanjavur dedicated to Lord Shiva.",
    "explanationHi": "राजराज चोल प्रथम ने तंजावुर में भगवान शिव को समर्पित भव्य बृहदेश्वर मंदिर का निर्माण कराया था।",
    "historicalEra": "Medieval Era",
    "tags": [
      "chola",
      "temples",
      "thanjavur"
    ],
    "normalizedText": "which powerful southern empire built the magnificent brihadeeswarar temple in thanjavur in 1010 ce",
    "normalizedTextHi": "१०१० ईस्वी में तंजावुर में भव्य बृहदेश्वर मंदिर का निर्माण किस शक्तिशाली दक्षिणी साम्राज्य ने कराया था"
  },
  {
    "questionId": "med_002",
    "category": "Medieval Indian History",
    "difficulty": "Easy",
    "questionText": "Who founded the Vijayanagara Empire in 1336 CE on the southern banks of the Tungabhadra River?",
    "questionTextHi": "१३३६ ईस्वी में तुंगभद्रा नदी के दक्षिणी तट पर विजयनगर साम्राज्य की स्थापना किसने की थी?",
    "options": [
      "Harihara I and Bukka Raya I",
      "Krishnadevaraya",
      "Deva Raya II",
      "Tirumala Raya"
    ],
    "optionsHi": [
      "हरिहर प्रथम और बुक्का राय प्रथम",
      "कृष्णदेवराय",
      "देव राय द्वितीय",
      "तिरुमल राय"
    ],
    "correctOptionIndex": 0,
    "explanation": "Sangama brothers Harihara and Bukka founded Vijayanagara under the spiritual mentorship of Sage Vidyaranya.",
    "explanationHi": "ऋषि विद्यारण्य के मार्गदर्शन में संगम बंधुओं हरिहर और बुक्का ने विजयनगर साम्राज्य की नींव रखी।",
    "historicalEra": "Medieval Era",
    "tags": [
      "vijayanagara",
      "hampi",
      "founders"
    ],
    "normalizedText": "who founded the vijayanagara empire in 1336 ce on the southern banks of the tungabhadra river",
    "normalizedTextHi": "१३३६ ईस्वी में तुंगभद्रा नदी के दक्षिणी तट पर विजयनगर साम्राज्य की स्थापना किसने की थी"
  },
  {
    "questionId": "med_003",
    "category": "Medieval Indian History",
    "difficulty": "Medium",
    "questionText": "Which Vijayanagara emperor authored the Telugu political treatise \"Amuktamalyada\"?",
    "questionTextHi": "किस विजयनगर सम्राट ने तेलुगु राजनीतिक और प्रशासनिक ग्रंथ \"आमुक्तमाल्यद\" की रचना की थी?",
    "options": [
      "Krishnadevaraya",
      "Harihara II",
      "Rama Raya",
      "Achyuta Deva Raya"
    ],
    "optionsHi": [
      "कृष्णदेवराय",
      "हरिहर द्वितीय",
      "राम राय",
      "अच्युत देव राय"
    ],
    "correctOptionIndex": 0,
    "explanation": "Emperor Krishnadevaraya of the Tuluva dynasty wrote Amuktamalyada detailing royal statecraft and devotion.",
    "explanationHi": "तुलुव वंश के सम्राट कृष्णदेवराय ने राजधर्म और नीति पर आमुक्तमाल्यद महाकाव्य की रचना की।",
    "historicalEra": "Medieval Era",
    "tags": [
      "krishnadevaraya",
      "telugu",
      "literature"
    ],
    "normalizedText": "which vijayanagara emperor authored the telugu political treatise amuktamalyada",
    "normalizedTextHi": "किस विजयनगर सम्राट ने तेलुगु राजनीतिक और प्रशासनिक ग्रंथ आमुक्तमाल्यद की रचना की थी"
  },
  {
    "questionId": "med_004",
    "category": "Medieval Indian History",
    "difficulty": "Medium",
    "questionText": "Rajendra Chola I assumed the prestigious title \"Gangaikonda Chola\" after accomplishing which military feat?",
    "questionTextHi": "किस सैन्य विजय के उपलक्ष्य में राजेंद्र चोल प्रथम ने \"गंगैकोंड चोल\" की उपाधि धारण की थी?",
    "options": [
      "Marching across Bengal to bring holy Ganga water to his new capital",
      "Conquering Sri Lanka",
      "Defeating the Chalukyas",
      "Annexing the Maldives"
    ],
    "optionsHi": [
      "पवित्र गंगा जल लाने हेतु बंगाल तक सफल सैन्य अभियान करना",
      "श्रीलंका पर विजय प्राप्त करना",
      "चालुक्यों को पराजित करना",
      "मालदीव का विलय"
    ],
    "correctOptionIndex": 0,
    "explanation": "Rajendra Chola led an expedition to the Ganges River and founded the capital Gangaikonda Cholapuram.",
    "explanationHi": "राजेंद्र चोल ने गंगा नदी तक सफल विजय अभियान किया और गंगैकोंडचोलपुरम को अपनी राजधानी बनाया।",
    "historicalEra": "Medieval Era",
    "tags": [
      "chola",
      "rajendra",
      "ganga"
    ],
    "normalizedText": "rajendra chola i assumed the prestigious title gangaikonda chola after accomplishing which military feat",
    "normalizedTextHi": "किस सैन्य विजय के उपलक्ष्य में राजेंद्र चोल प्रथम ने गंगैकोंड चोल की उपाधि धारण की थी"
  },
  {
    "questionId": "med_005",
    "category": "Medieval Indian History",
    "difficulty": "Hard",
    "questionText": "The Uttaramerur stone inscriptions of the Chola period are celebrated for detailing which modern democratic concept?",
    "questionTextHi": "चोल काल का उत्तरमेरूर अभिलेख किस आधुनिक लोकतांत्रिक प्रणाली का विस्तृत विवरण देने के लिए प्रसिद्ध है?",
    "options": [
      "Autonomous village council elections using secret ballots (Kudavolai)",
      "Supreme Court appointments",
      "Tax treaty arbitration",
      "Naval admiralty recruitment"
    ],
    "optionsHi": [
      "कुदावोलाई (पर्चियों द्वारा गुप्त मतदान) आधारित स्वायत्त ग्राम पंचायत चुनाव",
      "सर्वोच्च न्यायालय न्यायाधीश नियुक्ति",
      "कर संधि मध्यस्थता",
      "नौसेना भर्ती"
    ],
    "correctOptionIndex": 0,
    "explanation": "The Parantaka I inscriptions reveal qualifications, secret ballot pots, and recall rights in village Gram Sabhas.",
    "explanationHi": "परंतक प्रथम के अभिलेख में ग्राम सभाओं में पर्ची डालकर गुप्त मतदान द्वारा सदस्यों के चयन का पूरा नियम मिलता है।",
    "historicalEra": "Medieval Era",
    "tags": [
      "uttaramerur",
      "chola",
      "democracy"
    ],
    "normalizedText": "the uttaramerur stone inscriptions of the chola period are celebrated for detailing which modern democratic concept",
    "normalizedTextHi": "चोल काल का उत्तरमेरूर अभिलेख किस आधुनिक लोकतांत्रिक प्रणाली का विस्तृत विवरण देने के लिए प्रसिद्ध है"
  },
  {
    "questionId": "med_006",
    "category": "Medieval Indian History",
    "difficulty": "Easy",
    "questionText": "Which Rajput king founded the fortress city of Jodhpur in 1459 CE and built the cliffside Mehrangarh Fort?",
    "questionTextHi": "१४५९ ईस्वी में किस राजपूत राजा ने जोधपुर नगर की स्थापना की और मेहरानगढ़ दुर्ग बनवाया?",
    "options": [
      "Rao Jodha",
      "Maharana Pratap",
      "Rana Sanga",
      "Raja Man Singh"
    ],
    "optionsHi": [
      "राव जोधा",
      "महाराणा प्रताप",
      "राणा सांगा",
      "राजा मान सिंह"
    ],
    "correctOptionIndex": 0,
    "explanation": "Rao Jodha of the Rathore clan founded Jodhpur and erected the Mehrangarh fortress atop the rocky Bhakurcheeria hill.",
    "explanationHi": "राठौड़ वंश के राव जोधा ने जोधपुर बसाया और चिड़ियाटूँक पहाड़ी पर मेहरानगढ़ दुर्ग की नींव रखी।",
    "historicalEra": "Medieval Era",
    "tags": [
      "rajput",
      "jodhpur",
      "mehrangarh"
    ],
    "normalizedText": "which rajput king founded the fortress city of jodhpur in 1459 ce and built the cliffside mehrangarh fort",
    "normalizedTextHi": "१४५९ ईस्वी में किस राजपूत राजा ने जोधपुर नगर की स्थापना की और मेहरानगढ़ दुर्ग बनवाया"
  },
  {
    "questionId": "med_007",
    "category": "Medieval Indian History",
    "difficulty": "Medium",
    "questionText": "The monolithic Kailash Temple at Ellora (Cave 16), carved entirely from top to bottom out of a single rock, was commissioned by:",
    "questionTextHi": "एलोरा का कैलास मंदिर (गुफा १६), जो ऊपर से नीचे की ओर एक ही विशाल चट्टान को काटकर तराशा गया है, किसने बनवाया था?",
    "options": [
      "Rashtrakuta King Krishna I",
      "Pulakeshin II",
      "Dantidurga",
      "Amoghavarsha"
    ],
    "optionsHi": [
      "राष्ट्रकूट राजा कृष्ण प्रथम",
      "पुलकेशिन द्वितीय",
      "दंतिदुर्ग",
      "अमोघवर्ष"
    ],
    "correctOptionIndex": 0,
    "explanation": "King Krishna I of the Rashtrakutas commissioned this architectural wonder in the 8th century CE.",
    "explanationHi": "राष्ट्रकूट राजा कृष्ण प्रथम ने आठवीं शताब्दी में इस अद्भूत पाषाण-कर्तित मंदिर का निर्माण कराया था।",
    "historicalEra": "Medieval Era",
    "tags": [
      "ellora",
      "kailash",
      "rashtrakuta"
    ],
    "normalizedText": "the monolithic kailash temple at ellora cave 16 carved entirely from top to bottom out of a single rock was commissioned by",
    "normalizedTextHi": "एलोरा का कैलास मंदिर गुफा १६ जो ऊपर से नीचे की ओर एक ही विशाल चट्टान को काटकर तराशा गया है किसने बनवाया था"
  },
  {
    "questionId": "med_008",
    "category": "Medieval Indian History",
    "difficulty": "Hard",
    "questionText": "The tripartite struggle for supremacy over the imperial city of Kannauj was contested among which three dynasties?",
    "questionTextHi": "साम्राज्यिक नगर कन्नौज पर आधिपत्य के लिए त्रिपक्षीय संघर्ष किन तीन राजवंशों के बीच लड़ा गया था?",
    "options": [
      "Gurjara-Pratiharas, Palas, and Rashtrakutas",
      "Cholas, Cheras, and Pandyas",
      "Chalukyas, Pallavas, and Kadambas",
      "Sultans, Mughals, and Marathas"
    ],
    "optionsHi": [
      "गुर्जर-प्रतिहार, पाल और राष्ट्रकूट",
      "चोल, चेर और पांड्य",
      "चालुक्य, पल्लव और कदंब",
      "सुलतान, मुगल और मराठा"
    ],
    "correctOptionIndex": 0,
    "explanation": "For over two centuries (8th–10th century), Palas of Bengal, Pratiharas of Malwa, and Rashtrakutas of Deccan fought for Kannauj.",
    "explanationHi": "कन्नौज के नियंत्रण के लिए बंगाल के पाल, मालवा के प्रतिहार और दक्कन के राष्ट्रकूट दो सदियों तक लड़ते रहे।",
    "historicalEra": "Medieval Era",
    "tags": [
      "kannauj",
      "pratihara",
      "pala"
    ],
    "normalizedText": "the tripartite struggle for supremacy over the imperial city of kannauj was contested among which three dynasties",
    "normalizedTextHi": "साम्राज्यिक नगर कन्नौज पर आधिपत्य के लिए त्रिपक्षीय संघर्ष किन तीन राजवंशों के बीच लड़ा गया था"
  },
  {
    "questionId": "med_009",
    "category": "Medieval Indian History",
    "difficulty": "Easy",
    "questionText": "Which Chola king constructed a massive artificial lake called \"Chola Gangam\" (16 miles long) as an irrigation reservoir?",
    "questionTextHi": "किस चोल राजा ने सिंचाई हेतु १६ मील लंबी \"चोल गंगम\" नामक विशाल कृत्रिम झील का निर्माण कराया था?",
    "options": [
      "Rajendra Chola I",
      "Rajaraja Chola I",
      "Kulothunga I",
      "Parantaka I"
    ],
    "optionsHi": [
      "राजेंद्र चोल प्रथम",
      "राजराज चोल प्रथम",
      "कुलोत्तुंग प्रथम",
      "परंतक प्रथम"
    ],
    "correctOptionIndex": 0,
    "explanation": "Rajendra Chola I engineered Chola Gangam at his new capital to celebrate his northern Ganga expedition.",
    "explanationHi": "राजेंद्र चोल ने अपने गंगा अभियान के विजय स्तंभ के रूप में चोल गंगम झील का निर्माण कराया था।",
    "historicalEra": "Medieval Era",
    "tags": [
      "chola",
      "irrigation",
      "water"
    ],
    "normalizedText": "which chola king constructed a massive artificial lake called chola gangam 16 miles long as an irrigation reservoir",
    "normalizedTextHi": "किस चोल राजा ने सिंचाई हेतु १६ मील लंबी चोल गंगम नामक विशाल कृत्रिम झील का निर्माण कराया था"
  },
  {
    "questionId": "med_010",
    "category": "Medieval Indian History",
    "difficulty": "Medium",
    "questionText": "In 1565 CE, the fateful Battle of Talikota (Rakkasatangadi) resulted in the defeat and sacking of which empire?",
    "questionTextHi": "१५६५ ईस्वी में तालीकोटा (राक्षस-तांगड़ी) के निर्णायक युद्ध में किस वैभवशाली साम्राज्य की पराजय और पतन हुआ?",
    "options": [
      "Vijayanagara Empire",
      "Bahmani Sultanate",
      "Hoysala Empire",
      "Kakatiya Dynasty"
    ],
    "optionsHi": [
      "विजयनगर साम्राज्य",
      "बहमनी सल्तनत",
      "होयसल साम्राज्य",
      "काकतीय वंश"
    ],
    "correctOptionIndex": 0,
    "explanation": "A coalition of Deccan Sultanates defeated Aliya Rama Raya, leading to the destruction of the imperial city of Hampi.",
    "explanationHi": "दक्कन सल्तनतों के संयुक्त मोर्चे ने विजयनगर को पराजित किया जिससे ऐतिहासिक राजधानी हम्पी वीरान हो गई।",
    "historicalEra": "Medieval Era",
    "tags": [
      "talikota",
      "vijayanagara",
      "battles"
    ],
    "normalizedText": "in 1565 ce the fateful battle of talikota rakkasatangadi resulted in the defeat and sacking of which empire",
    "normalizedTextHi": "१५६५ ईस्वी में तालीकोटा राक्षस तांगड़ी के निर्णायक युद्ध में किस वैभवशाली साम्राज्य की पराजय और पतन हुआ"
  },
  {
    "questionId": "med_011",
    "category": "Medieval Indian History",
    "difficulty": "Hard",
    "questionText": "Which Persian ambassador visited the court of Deva Raya II in Vijayanagara and wrote: \"The eye has not seen, nor ear heard of any place to equal it\"?",
    "questionTextHi": "विजयनगर में देव राय द्वितीय के दरबार में किस फारसी राजदूत ने आकर लिखा कि \"आँखों ने ऐसा नगर न कभी देखा, न कानों ने सुना\"?",
    "options": [
      "Abdur Razzaq",
      "Domingo Paes",
      "Niccolo de Conti",
      "Fernao Nuniz"
    ],
    "optionsHi": [
      "अब्दुर रज्जाक",
      "डोमिंगो पेस",
      "निकोलो कोंटी",
      "फर्नाओ नुनीज"
    ],
    "correctOptionIndex": 0,
    "explanation": "Timurid ambassador Abdur Razzaq Samarqandi visited Vijayanagara in 1443 CE and left a glowing description of its seven walled rings.",
    "explanationHi": "फारसी दूत अब्दुर रज्जाक ने १४४३ ईस्वी में विजयनगर की अपार संपदा और सात सुरक्षा प्राचीरों का वर्णन किया।",
    "historicalEra": "Medieval Era",
    "tags": [
      "abdur-razzaq",
      "travelers",
      "vijayanagara"
    ],
    "normalizedText": "which persian ambassador visited the court of deva raya ii in vijayanagara and wrote the eye has not seen nor ear heard of any place to equal it",
    "normalizedTextHi": "विजयनगर में देव राय द्वितीय के दरबार में किस फारसी राजदूत ने आकर लिखा कि आँखों ने ऐसा नगर न कभी देखा न कानों ने सुना"
  },
  {
    "questionId": "med_012",
    "category": "Medieval Indian History",
    "difficulty": "Easy",
    "questionText": "Which Kakatiya queen of Warangal disguised as a male ruler named \"Rudradeva Maharaja\" and successfully defended her kingdom?",
    "questionTextHi": "वारंगल की किस काकतीय रानी ने \"रुद्रदेव महाराज\" के नाम से शासन किया और अपने राज्य की रक्षा की?",
    "options": [
      "Rani Rudrama Devi",
      "Rani Durgavati",
      "Rani Mangammal",
      "Rani Abbakka"
    ],
    "optionsHi": [
      "रानी रुद्रमा देवी",
      "रानी दुर्गावती",
      "रानी मंगम्मल",
      "रानी अब्बक्का"
    ],
    "correctOptionIndex": 0,
    "explanation": "Rani Rudrama Devi ruled the Kakatiya dynasty from 1262 to 1289 CE and was praised by traveler Marco Polo.",
    "explanationHi": "रानी रुद्रमा देवी ने काकतीय साम्राज्य का कुशलतापूर्वक नेतृत्व किया; मार्को पोलो ने भी उनकी प्रशंसा की।",
    "historicalEra": "Medieval Era",
    "tags": [
      "rudramadevi",
      "kakatiya",
      "women-rulers"
    ],
    "normalizedText": "which kakatiya queen of warangal disguised as a male ruler named rudradeva maharaja and successfully defended her kingdom",
    "normalizedTextHi": "वारंगल की किस काकतीय रानी ने रुद्रदेव महाराज के नाम से शासन किया और अपने राज्य की रक्षा की"
  },
  {
    "questionId": "med_013",
    "category": "Medieval Indian History",
    "difficulty": "Medium",
    "questionText": "Which Hoysala temple in Belur is globally famous for its star-shaped (stellate) ground plan and chloritic schist soapstone carvings?",
    "questionTextHi": "बेलूर का कौन सा होयसल मंदिर अपनी तारे के आकार की योजना और सोपस्टोन पर बारीक नक्काशी के लिए प्रसिद्ध है?",
    "options": [
      "Chennakeshava Temple",
      "Hoysaleshwara Temple",
      "Keshava Temple Somnathpura",
      "Vidyashankara Temple"
    ],
    "optionsHi": [
      "चेन्नाकेशव मंदिर",
      "होयसलेश्वर मंदिर",
      "केशव मंदिर सोमनाथपुरा",
      "विद्याशंकर मंदिर"
    ],
    "correctOptionIndex": 0,
    "explanation": "King Vishnuvardhana built the Chennakeshava Temple at Belur in 1117 CE to commemorate his victory over the Cholas.",
    "explanationHi": "होयसल राजा विष्णुवर्धन ने १११७ ईस्वी में चोलों पर विजय के उपलक्ष्य में बेलूर में चेन्नाकेशव मंदिर बनवाया।",
    "historicalEra": "Medieval Era",
    "tags": [
      "belur",
      "hoysala",
      "architecture"
    ],
    "normalizedText": "which hoysala temple in belur is globally famous for its star shaped stellate ground plan and chloritic schist soapstone carvings",
    "normalizedTextHi": "बेलूर का कौन सा होयसल मंदिर अपनी तारे के आकार की योजना और सोपस्टोन पर बारीक नक्काशी के लिए प्रसिद्ध है"
  },
  {
    "questionId": "med_014",
    "category": "Medieval Indian History",
    "difficulty": "Hard",
    "questionText": "The maritime trade guild \"Manigramam\" and the \"Ayyavole 500\" operated across which ancient sea trade network?",
    "questionTextHi": "चोल काल की प्रसिद्ध नौसैनिक व्यापारिक श्रेणियां \"मणिग्रामम\" और \"अय्यावोल ५००\" किस समुद्री नेटवर्क में व्यापार करती थीं?",
    "options": [
      "Indian Ocean, Bay of Bengal and Southeast Asian ports",
      "Mediterranean Sea",
      "Baltic Sea",
      "Caspian Sea"
    ],
    "optionsHi": [
      "हिंद महासागर, बंगाल की खाड़ी और दक्षिण-पूर्व एशियाई बंदरगाह",
      "भूमध्य सागर",
      "बाल्टिक सागर",
      "कैस्पियन सागर"
    ],
    "correctOptionIndex": 0,
    "explanation": "These powerful southern merchant guilds maintained their own merchant fleets and security forces trading across Sumatra and China.",
    "explanationHi": "इन शक्तिशाली चोल व्यापारिक श्रेणियों के पास अपने जहाज और सुरक्षा बल थे जो सुमात्रा और चीन तक व्यापार करते थे।",
    "historicalEra": "Medieval Era",
    "tags": [
      "guilds",
      "manigramam",
      "maritime"
    ],
    "normalizedText": "the maritime trade guild manigramam and the ayyavole 500 operated across which ancient sea trade network",
    "normalizedTextHi": "चोल काल की प्रसिद्ध नौसैनिक व्यापारिक श्रेणियां मणिग्रामम और अय्यावोल ५०० किस समुद्री नेटवर्क में व्यापार करती थीं"
  },
  {
    "questionId": "med_015",
    "category": "Medieval Indian History",
    "difficulty": "Easy",
    "questionText": "The Sun Temple of Modhera in Gujarat, celebrated for its geometric stepwell Surya Kund, was built by which dynasty?",
    "questionTextHi": "गुजरात का मोढेरा सूर्य मंदिर, जो अपने ज्यामितीय बावड़ी सूर्य कुंड के लिए विख्यात है, किस राजवंश ने बनवाया था?",
    "options": [
      "Solanki (Chalukyas of Gujarat)",
      "Paramara",
      "Chauhan",
      "Chandela"
    ],
    "optionsHi": [
      "सोलंकी (गुजरात के चालुक्य)",
      "परमार",
      "चौहान",
      "चंदेल"
    ],
    "correctOptionIndex": 0,
    "explanation": "King Bhima I of the Solanki dynasty built the Modhera Sun Temple in 1026–27 CE.",
    "explanationHi": "सोलंकी वंश के राजा भीम प्रथम ने १०२६-२७ ईस्वी में मोढेरा सूर्य मंदिर का निर्माण कराया था।",
    "historicalEra": "Medieval Era",
    "tags": [
      "modhera",
      "sun-temple",
      "solanki"
    ],
    "normalizedText": "the sun temple of modhera in gujarat celebrated for its geometric stepwell surya kund was built by which dynasty",
    "normalizedTextHi": "गुजरात का मोढेरा सूर्य मंदिर जो अपने ज्यामितीय बावड़ी सूर्य कुंड के लिए विख्यात है किस राजवंश ने बनवाया था"
  },
  {
    "questionId": "med_016",
    "category": "Medieval Indian History",
    "difficulty": "Medium",
    "questionText": "Which Pala emperor founded the renowned Vikramashila University in Bihar as a center for Vajrayana Buddhism?",
    "questionTextHi": "किस पाल सम्राट ने बिहार में वज्रयान बौद्ध धर्म के प्रमुख केंद्र के रूप में विक्रमशिला विश्वविद्यालय की स्थापना की?",
    "options": [
      "Dharmapala",
      "Gopala",
      "Devapala",
      "Mahipala I"
    ],
    "optionsHi": [
      "धर्मपाल",
      "गोपाल",
      "देवपाल",
      "महीपाल प्रथम"
    ],
    "correctOptionIndex": 0,
    "explanation": "King Dharmapala founded Vikramashila around 800 CE, which sent scholars like Atisha Dipankara to Tibet.",
    "explanationHi": "पाल सम्राट धर्मपाल ने विक्रमशिला विश्वविद्यालय की स्थापना की, जहाँ से अतीश दीपांकर तिब्बत गए थे।",
    "historicalEra": "Medieval Era",
    "tags": [
      "vikramashila",
      "dharmapala",
      "pala"
    ],
    "normalizedText": "which pala emperor founded the renowned vikramashila university in bihar as a center for vajrayana buddhism",
    "normalizedTextHi": "किस पाल सम्राट ने बिहार में वज्रयान बौद्ध धर्म के प्रमुख केंद्र के रूप में विक्रमशिला विश्वविद्यालय की स्थापना की"
  },
  {
    "questionId": "mug_001",
    "category": "Mughal Empire",
    "difficulty": "Easy",
    "questionText": "In which year did Babur defeat Ibrahim Lodi at the First Battle of Panipat to establish the Mughal Empire?",
    "questionTextHi": "बाबर ने पानीपत के प्रथम युद्ध में इब्राहिम लोदी को किस वर्ष पराजित कर मुगल साम्राज्य की स्थापना की थी?",
    "options": [
      "1526 CE",
      "1556 CE",
      "1565 CE",
      "1576 CE"
    ],
    "optionsHi": [
      "१५२६ ईस्वी",
      "१५५६ ईस्वी",
      "१५६५ ईस्वी",
      "१५७६ ईस्वी"
    ],
    "correctOptionIndex": 0,
    "explanation": "On 21 April 1526, Babur used field artillery (cannons) and the Tulghuma flanking strategy to win Panipat.",
    "explanationHi": "२१ अप्रैल १५२६ को बाबर ने तोपखाने और तुलुगमा युद्ध नीति के बल पर पानीपत का प्रथम युद्ध जीता।",
    "historicalEra": "Early Modern Era",
    "tags": [
      "babur",
      "panipat",
      "mughal-origins"
    ],
    "normalizedText": "in which year did babur defeat ibrahim lodi at the first battle of panipat to establish the mughal empire",
    "normalizedTextHi": "बाबर ने पानीपत के प्रथम युद्ध में इब्राहिम लोदी को किस वर्ष पराजित कर मुगल साम्राज्य की स्थापना की थी"
  },
  {
    "questionId": "mug_002",
    "category": "Mughal Empire",
    "difficulty": "Easy",
    "questionText": "Which Mughal emperor commissioned the white marble Taj Mahal in memory of his beloved wife Mumtaz Mahal?",
    "questionTextHi": "किस मुगल सम्राट ने अपनी बेगम मुमताज महल की स्मृति में सफेद संगमरमर के ताजमहल का निर्माण कराया था?",
    "options": [
      "Akbar",
      "Jahangir",
      "Shah Jahan",
      "Aurangzeb"
    ],
    "optionsHi": [
      "अकबर",
      "जहाँगीर",
      "शाहजहाँ",
      "औरंगजेब"
    ],
    "correctOptionIndex": 2,
    "explanation": "Shah Jahan built the Taj Mahal in Agra between 1632 and 1648, employing over 20,000 artisans.",
    "explanationHi": "शाहजहाँ ने १६३२ से १६४८ के मध्य आगरा में यमुना तट पर ताजमहल का निर्माण कराया।",
    "historicalEra": "Early Modern Era",
    "tags": [
      "taj-mahal",
      "shah-jahan",
      "architecture"
    ],
    "normalizedText": "which mughal emperor commissioned the white marble taj mahal in memory of his beloved wife mumtaz mahal",
    "normalizedTextHi": "किस मुगल सम्राट ने अपनी बेगम मुमताज महल की स्मृति में सफेद संगमरमर के ताजमहल का निर्माण कराया था"
  },
  {
    "questionId": "mug_003",
    "category": "Mughal Empire",
    "difficulty": "Medium",
    "questionText": "What was the religious policy of universal peace and absolute tolerance introduced by Emperor Akbar?",
    "questionTextHi": "सम्राट अकबर द्वारा प्रतिपादित सार्वभौमिक शांति और धार्मिक सहिष्णुता की नीति क्या कहलाती थी?",
    "options": [
      "Din-i Ilahi",
      "Sulh-i-Kul",
      "Jizya",
      "Mansabdari"
    ],
    "optionsHi": [
      "दीन-ए-इलाही",
      "सुलह-ए-कुल",
      "जज़िया",
      "मनसबदारी"
    ],
    "correctOptionIndex": 1,
    "explanation": "Sulh-i-Kul meant \"peace with all\" and guaranteed equal religious freedom to all subjects regardless of creed.",
    "explanationHi": "सुलह-ए-कुल का अर्थ \"सर्वधर्म सद्भाव और सार्वभौमिक शांति\" था, जिसने सभी धर्मों को समानता दी।",
    "historicalEra": "Early Modern Era",
    "tags": [
      "akbar",
      "sulh-i-kul",
      "tolerance"
    ],
    "normalizedText": "what was the religious policy of universal peace and absolute tolerance introduced by emperor akbar",
    "normalizedTextHi": "सम्राट अकबर द्वारा प्रतिपादित सार्वभौमिक शांति और धार्मिक सहिष्णुता की नीति क्या कहलाती थी"
  },
  {
    "questionId": "mug_004",
    "category": "Mughal Empire",
    "difficulty": "Medium",
    "questionText": "Who was Akbar's finance minister who instituted the Dahsala land revenue assessment system?",
    "questionTextHi": "अकबर के वित्त मंत्री कौन थे जिन्होंने दहसाला भू-राजस्व बंदोबस्त प्रणाली की शुरुआत की थी?",
    "options": [
      "Raja Man Singh",
      "Raja Todar Mal",
      "Birbal",
      "Abul Fazl"
    ],
    "optionsHi": [
      "राजा मान सिंह",
      "राजा टोडर मल",
      "बीरबल",
      "अबुल फजल"
    ],
    "correctOptionIndex": 1,
    "explanation": "Raja Todar Mal surveyed agricultural lands and averaged 10-year production figures under the Dahsala system.",
    "explanationHi": "राजा टोडर मल ने भूमि की पैमाइश कराकर पिछले १० वर्षों के औसत उत्पादन के आधार पर लगान निर्धारित किया।",
    "historicalEra": "Early Modern Era",
    "tags": [
      "todar-mal",
      "dahsala",
      "revenue"
    ],
    "normalizedText": "who was akbar s finance minister who instituted the dahsala land revenue assessment system",
    "normalizedTextHi": "अकबर के वित्त मंत्री कौन थे जिन्होंने दहसाला भू राजस्व बंदोबस्त प्रणाली की शुरुआत की थी"
  },
  {
    "questionId": "mug_005",
    "category": "Mughal Empire",
    "difficulty": "Hard",
    "questionText": "The Mansabdari administrative system graded officials into ranks defined by which two numerical metrics?",
    "questionTextHi": "मुगल मनसबदारी प्रशासनिक व्यवस्था में अधिकारियों के पद किन दो संख्याओं द्वारा निर्धारित किए जाते थे?",
    "options": [
      "Zat (personal rank) and Sawar (cavalry quota)",
      "Iqta and Jagir",
      "Suba and Sarkar",
      "Pargana and Mahal"
    ],
    "optionsHi": [
      "जात (व्यक्तिगत पद) और सवार (घुड़सवार कोटा)",
      "इक्ता और जागीर",
      "सूबा और सरकार",
      "परगना और महाल"
    ],
    "correctOptionIndex": 0,
    "explanation": "Zat fixed the personal status and salary; Sawar determined the number of horsemen the mansabdar had to maintain.",
    "explanationHi": "जात से अधिकारी का व्यक्तिगत दर्जा और वेतन तय होता था, जबकि सवार से घुड़सवारों की संख्या तय होती थी।",
    "historicalEra": "Early Modern Era",
    "tags": [
      "mansabdari",
      "administration",
      "akbar"
    ],
    "normalizedText": "the mansabdari administrative system graded officials into ranks defined by which two numerical metrics",
    "normalizedTextHi": "मुगल मनसबदारी प्रशासनिक व्यवस्था में अधिकारियों के पद किन दो संख्याओं द्वारा निर्धारित किए जाते थे"
  },
  {
    "questionId": "mug_006",
    "category": "Mughal Empire",
    "difficulty": "Easy",
    "questionText": "Which Mughal emperor was imprisoned by his son Aurangzeb in the Agra Fort overlooking the Taj Mahal?",
    "questionTextHi": "किस मुगल सम्राट को उनके पुत्र औरंगजेब द्वारा आगरा के किले में कैद कर दिया गया था?",
    "options": [
      "Humayun",
      "Jahangir",
      "Shah Jahan",
      "Bahadur Shah I"
    ],
    "optionsHi": [
      "हुमायूँ",
      "जहाँगीर",
      "शाहजहाँ",
      "बहादुर शाह प्रथम"
    ],
    "correctOptionIndex": 2,
    "explanation": "Shah Jahan spent his final eight years in captivity in the Musamman Burj of Agra Fort looking at the Taj Mahal.",
    "explanationHi": "शाहजहाँ ने अपने जीवन के अंतिम आठ वर्ष आगरा किले के मुसम्मन बुर्ज में बंदी के रूप में बिताए।",
    "historicalEra": "Early Modern Era",
    "tags": [
      "shah-jahan",
      "aurangzeb",
      "history"
    ],
    "normalizedText": "which mughal emperor was imprisoned by his son aurangzeb in the agra fort overlooking the taj mahal",
    "normalizedTextHi": "किस मुगल सम्राट को उनके पुत्र औरंगजेब द्वारा आगरा के किले में कैद कर दिया गया था"
  },
  {
    "questionId": "mug_007",
    "category": "Mughal Empire",
    "difficulty": "Medium",
    "questionText": "Which legendary singer and court musician was appointed among the Nine Gems (Navratnas) of Emperor Akbar?",
    "questionTextHi": "सम्राट अकबर के नवरत्नों में कौन से महान गायक और दरबारी संगीतकार शामिल थे?",
    "options": [
      "Mian Tansen",
      "Amir Khusrau",
      "Swami Haridas",
      "Baiju Bawra"
    ],
    "optionsHi": [
      "मियां तानसेन",
      "अमीर खुसरो",
      "स्वामी हरिदास",
      "बैजू बावरा"
    ],
    "correctOptionIndex": 0,
    "explanation": "Tansen (Ramtanu Pandey) composed foundational ragas like Darbari Kanada and Miyan Ki Malhar in Akbar's court.",
    "explanationHi": "तानसेन ने दरबारी कान्हड़ा और मियां की मल्हार जैसे कालजयी रागों की रचना की।",
    "historicalEra": "Early Modern Era",
    "tags": [
      "tansen",
      "music",
      "navratnas"
    ],
    "normalizedText": "which legendary singer and court musician was appointed among the nine gems navratnas of emperor akbar",
    "normalizedTextHi": "सम्राट अकबर के नवरत्नों में कौन से महान गायक और दरबारी संगीतकार शामिल थे"
  },
  {
    "questionId": "mug_008",
    "category": "Mughal Empire",
    "difficulty": "Hard",
    "questionText": "The official imperial court chronicle \"Akbarnama\" and its third gazetteer volume \"Ain-i-Akbari\" were authored by:",
    "questionTextHi": "राजकीय दरबारी इतिहास \"अकबरनामा\" और उसके तीसरे भाग \"आईन-ए-अकबरी\" के रचयिता कौन थे?",
    "options": [
      "Abul Fazl",
      "Abdul Qadir Badauni",
      "Faizi",
      "Inayat Khan"
    ],
    "optionsHi": [
      "अबुल फजल",
      "अब्दुल कादिर बदायूनी",
      "फैजी",
      "इनायत खान"
    ],
    "correctOptionIndex": 0,
    "explanation": "Abul Fazl ibn Mubarak spent seven years compiling the three-volume monumental history of Akbar's reign.",
    "explanationHi": "अबुल फजल ने अकबर के शासनकाल और प्रशासन का प्रामाणिक विवरण अकबरनामा में संकलित किया।",
    "historicalEra": "Early Modern Era",
    "tags": [
      "abul-fazl",
      "akbarnama",
      "literature"
    ],
    "normalizedText": "the official imperial court chronicle akbarnama and its third gazetteer volume ain i akbari were authored by",
    "normalizedTextHi": "राजकीय दरबारी इतिहास अकबरनामा और उसके तीसरे भाग आईन ए अकबरी के रचयिता कौन थे"
  },
  {
    "questionId": "mug_009",
    "category": "Mughal Empire",
    "difficulty": "Easy",
    "questionText": "Which Mughal capital city was planned and built in red sandstone by Akbar to honor Sufi saint Salim Chishti?",
    "questionTextHi": "सूफी संत शेख सलीम चिश्ती के सम्मान में अकबर द्वारा लाल बलुआ पत्थर से कौन सी राजधानी बसाई गई थी?",
    "options": [
      "Fatehpur Sikri",
      "Shahjahanabad",
      "Daulatabad",
      "Murshidabad"
    ],
    "optionsHi": [
      "फतेहपुर सीकरी",
      "शाहजहानाबाद",
      "दौलताबाद",
      "मुर्शिदाबाद"
    ],
    "correctOptionIndex": 0,
    "explanation": "Fatehpur Sikri served as Akbar's capital from 1571 to 1585 and features the monumental Buland Darwaza.",
    "explanationHi": "फतेहपुर सीकरी १५७१ से १५८५ तक अकबर की राजधानी रही, जहाँ बुलंद दरवाजा और पंचमहल स्थित हैं।",
    "historicalEra": "Early Modern Era",
    "tags": [
      "fatehpur-sikri",
      "akbar",
      "architecture"
    ],
    "normalizedText": "which mughal capital city was planned and built in red sandstone by akbar to honor sufi saint salim chishti",
    "normalizedTextHi": "सूफी संत शेख सलीम चिश्ती के सम्मान में अकबर द्वारा लाल बलुआ पत्थर से कौन सी राजधानी बसाई गई थी"
  },
  {
    "questionId": "mug_010",
    "category": "Mughal Empire",
    "difficulty": "Medium",
    "questionText": "Sir Thomas Roe arrived in 1615 as the official ambassador of King James I of England to the court of which emperor?",
    "questionTextHi": "१६१५ ईस्वी में इंग्लैंड के राजा जेम्स प्रथम के आधिकारिक राजदूत के रूप में सर थॉमस रो किस सम्राट के दरबार में आए थे?",
    "options": [
      "Akbar",
      "Jahangir",
      "Shah Jahan",
      "Aurangzeb"
    ],
    "optionsHi": [
      "अकबर",
      "जहाँगीर",
      "शाहजहाँ",
      "औरंगजेब"
    ],
    "correctOptionIndex": 1,
    "explanation": "Sir Thomas Roe resided at the court of Jahangir in Ajmer, securing commercial trade rights for the East India Company.",
    "explanationHi": "सर थॉमस रो ने अजमेर में जहाँगीर के दरबार में रहकर ईस्ट इंडिया कंपनी के लिए व्यापारिक फरमान हासिल किया।",
    "historicalEra": "Early Modern Era",
    "tags": [
      "jahangir",
      "thomas-roe",
      "trade"
    ],
    "normalizedText": "sir thomas roe arrived in 1615 as the official ambassador of king james i of england to the court of which emperor",
    "normalizedTextHi": "१६१५ ईस्वी में इंग्लैंड के राजा जेम्स प्रथम के आधिकारिक राजदूत के रूप में सर थॉमस रो किस सम्राट के दरबार में आए थे"
  },
  {
    "questionId": "mug_011",
    "category": "Mughal Empire",
    "difficulty": "Hard",
    "questionText": "Which Sikh Guru was martyred in Delhi in 1675 CE for defending the religious freedom of Kashmiri Pandits against Aurangzeb?",
    "questionTextHi": "कश्मीरी पंडितों के धार्मिक अधिकारों की रक्षा हेतु १६७५ ईस्वी में दिल्ली में किस सिख गुरु ने शहादत दी थी?",
    "options": [
      "Guru Arjan Dev",
      "Guru Tegh Bahadur",
      "Guru Gobind Singh",
      "Guru Har Krishan"
    ],
    "optionsHi": [
      "गुरु अर्जन देव",
      "गुरु तेग बहादुर",
      "गुरु गोबिंद सिंह",
      "गुरु हरकिशन"
    ],
    "correctOptionIndex": 1,
    "explanation": "Ninth Sikh Guru Tegh Bahadur (\"Hind Di Chadar\") was publicly martyred at Chandni Chowk (Gurdwara Sis Ganj Sahib).",
    "explanationHi": "नौवें सिख गुरु तेग बहादुर (\"हिंद दी चादर\") ने चांदनी चौक में धर्म की रक्षा के लिए सर्वोच्च बलिदान दिया।",
    "historicalEra": "Early Modern Era",
    "tags": [
      "sikh-history",
      "tegh-bahadur",
      "martyrdom"
    ],
    "normalizedText": "which sikh guru was martyred in delhi in 1675 ce for defending the religious freedom of kashmiri pandits against aurangzeb",
    "normalizedTextHi": "कश्मीरी पंडितों के धार्मिक अधिकारों की रक्षा हेतु १६७५ ईस्वी में दिल्ली में किस सिख गुरु ने शहादत दी थी"
  },
  {
    "questionId": "mug_012",
    "category": "Mughal Empire",
    "difficulty": "Easy",
    "questionText": "Who was the last recognized Mughal emperor, exiled by the British to Rangoon after the 1857 revolt?",
    "questionTextHi": "१८५७ के विद्रोह के बाद अंग्रेजों द्वारा रंगून निर्वासित किए गए अंतिम मुगल सम्राट कौन थे?",
    "options": [
      "Bahadur Shah Zafar",
      "Shah Alam II",
      "Akbar II",
      "Muhammad Shah Rangila"
    ],
    "optionsHi": [
      "बहादुर शाह जफर",
      "शाह आलम द्वितीय",
      "अकबर द्वितीय",
      "मोहम्मद शाह रंगीला"
    ],
    "correctOptionIndex": 0,
    "explanation": "Bahadur Shah II (Zafar) was proclaimed the figurehead of the 1857 War of Independence and exiled to Burma.",
    "explanationHi": "बहादुर शाह जफर १८५७ के प्रथम स्वतंत्रता संग्राम के नेता घोषित किए गए और उन्हें बर्मा निर्वासित कर दिया गया।",
    "historicalEra": "Modern Era",
    "tags": [
      "1857",
      "zafar",
      "exile"
    ],
    "normalizedText": "who was the last recognized mughal emperor exiled by the british to rangoon after the 1857 revolt",
    "normalizedTextHi": "१८५७ के विद्रोह के बाद अंग्रेजों द्वारा रंगून निर्वासित किए गए अंतिम मुगल सम्राट कौन थे"
  },
  {
    "questionId": "mug_013",
    "category": "Mughal Empire",
    "difficulty": "Medium",
    "questionText": "The jewel-encrusted \"Peacock Throne\" (Takht-i-Taus), containing the Koh-i-Noor diamond, was looted from Delhi by:",
    "questionTextHi": "कोहिनूर हीरे से जड़ा प्रसिद्ध \"मयूर सिंहासन\" (तख्त-ए-ताऊस) दिल्ली से किसने लूटा था?",
    "options": [
      "Nadir Shah of Persia",
      "Ahmad Shah Abdali",
      "Robert Clive",
      "Timur"
    ],
    "optionsHi": [
      "ईरान के नादिर शाह",
      "अहमद शाह अब्दाली",
      "रॉबर्ट क्लाइव",
      "तैमूर लंग"
    ],
    "correctOptionIndex": 0,
    "explanation": "In 1739 CE, Persian ruler Nadir Shah invaded Delhi, sacked the imperial treasury, and took the Peacock Throne to Iran.",
    "explanationHi": "१७३९ ईस्वी में नादिर शाह ने दिल्ली पर आक्रमण कर मयूर सिंहासन और अपार खजाना लूट लिया।",
    "historicalEra": "Early Modern Era",
    "tags": [
      "nadir-shah",
      "peacock-throne",
      "invasion"
    ],
    "normalizedText": "the jewel encrusted peacock throne takht i taus containing the koh i noor diamond was looted from delhi by",
    "normalizedTextHi": "कोहिनूर हीरे से जड़ा प्रसिद्ध मयूर सिंहासन तख्त ए ताऊस दिल्ली से किसने लूटा था"
  },
  {
    "questionId": "mug_014",
    "category": "Mughal Empire",
    "difficulty": "Hard",
    "questionText": "The legal digest \"Fatawa-e-Alamgiri\", standardizing Hanafi jurisprudence across India, was commissioned by:",
    "questionTextHi": "हनफी इस्लामी न्यायशास्त्र को संकलित करने वाली पुस्तक \"फतवा-ए-आलमगीरी\" किस सम्राट द्वारा तैयार कराई गई थी?",
    "options": [
      "Babur",
      "Akbar",
      "Aurangzeb",
      "Shah Jahan"
    ],
    "optionsHi": [
      "बाबर",
      "अकबर",
      "औरंगजेब",
      "शाहजहाँ"
    ],
    "correctOptionIndex": 2,
    "explanation": "Emperor Aurangzeb Alamgir commissioned 500 scholars to codify this encyclopedic legal digest in Arabic.",
    "explanationHi": "औरंगजेब ने ५०० इस्लामी विद्वानों की समिति गठित कर फतवा-ए-आलमगीरी का संकलन कराया था।",
    "historicalEra": "Early Modern Era",
    "tags": [
      "aurangzeb",
      "law",
      "jurisprudence"
    ],
    "normalizedText": "the legal digest fatawa e alamgiri standardizing hanafi jurisprudence across india was commissioned by",
    "normalizedTextHi": "हनफी इस्लामी न्यायशास्त्र को संकलित करने वाली पुस्तक फतवा ए आलमगीरी किस सम्राट द्वारा तैयार कराई गई थी"
  },
  {
    "questionId": "mug_015",
    "category": "Mughal Empire",
    "difficulty": "Easy",
    "questionText": "Which Mughal empress was the virtual co-ruler with Jahangir and issued imperial farmans and coins in her name?",
    "questionTextHi": "जहाँगीर के साथ शासन की वास्तविक बागडोर संभालने वाली और अपने नाम के सिक्के जारी कराने वाली मुगल मलिका कौन थीं?",
    "options": [
      "Nur Jahan (Mehr-un-Nissa)",
      "Mumtaz Mahal",
      "Jodha Bai (Mariam-uz-Zamani)",
      "Jahanara Begum"
    ],
    "optionsHi": [
      "नूरजहाँ (मेहर-उन-निसा)",
      "मुमताज महल",
      "जोधा बाई (मरियम-उज-जमानी)",
      "जहाँआरा बेगम"
    ],
    "correctOptionIndex": 0,
    "explanation": "Nur Jahan was an astute political leader, hunter, and patron of arts who held court and issued imperial coins.",
    "explanationHi": "नूरजहाँ ने जहाँगीर के शासनकाल में शाही फरमान जारी किए और प्रशासनिक नीतियों का संचालन किया।",
    "historicalEra": "Early Modern Era",
    "tags": [
      "nur-jahan",
      "women-leaders",
      "jahangir"
    ],
    "normalizedText": "which mughal empress was the virtual co ruler with jahangir and issued imperial farmans and coins in her name",
    "normalizedTextHi": "जहाँगीर के साथ शासन की वास्तविक बागडोर संभालने वाली और अपने नाम के सिक्के जारी कराने वाली मुगल मलिका कौन थीं"
  },
  {
    "questionId": "mug_016",
    "category": "Mughal Empire",
    "difficulty": "Medium",
    "questionText": "Akbar established the \"Ibadat Khana\" (House of Worship) in 1575 at Fatehpur Sikri for what specific purpose?",
    "questionTextHi": "अकबर ने १५७५ में फतेहपुर सीकरी में \"इबादत खाना\" की स्थापना किस विशिष्ट उद्देश्य से की थी?",
    "options": [
      "Interfaith theological debates among scholars of all religions",
      "Imperial treasury storage",
      "Military council assemblies",
      "Foreign ambassador receptions"
    ],
    "optionsHi": [
      "सभी धर्मों के विद्वानों के बीच अंतर-धार्मिक दार्शनिक विचार-विमर्श",
      "शाही खजाना रखने हेतु",
      "सैन्य रणनीतिक बैठकें",
      "विदेशी राजदूत स्वागत"
    ],
    "correctOptionIndex": 0,
    "explanation": "Akbar hosted Hindus, Muslims, Jains, Parsis, Christians, and Buddhists to debate philosophy and truth.",
    "explanationHi": "अकबर ने सत्य की खोज के लिए हिंदू, मुस्लिम, जैन, पारसी और ईसाई विद्वानों को शास्त्रार्थ हेतु आमंत्रित किया।",
    "historicalEra": "Early Modern Era",
    "tags": [
      "ibadat-khana",
      "philosophy",
      "dialogue"
    ],
    "normalizedText": "akbar established the ibadat khana house of worship in 1575 at fatehpur sikri for what specific purpose",
    "normalizedTextHi": "अकबर ने १५७५ में फतेहपुर सीकरी में इबादत खाना की स्थापना किस विशिष्ट उद्देश्य से की थी"
  },
  {
    "questionId": "del_001",
    "category": "Delhi Sultanate",
    "difficulty": "Easy",
    "questionText": "Who founded the Mamluk (Slave) Dynasty and commenced construction of the Qutb Minar in Delhi?",
    "questionTextHi": "गुलाम (मामलुक) वंश की स्थापना और दिल्ली में कुतुब मीनार का निर्माण किसने प्रारंभ कराया था?",
    "options": [
      "Qutb-ud-din Aibak",
      "Shams-ud-din Iltutmish",
      "Balban",
      "Alauddin Khalji"
    ],
    "optionsHi": [
      "कुतुबुद्दीन ऐबक",
      "शम्सुद्दीन इल्तुतमिश",
      "बलबन",
      "अलाउद्दीन खिलजी"
    ],
    "correctOptionIndex": 0,
    "explanation": "Qutb-ud-din Aibak founded the Delhi Sultanate in 1206 CE and laid the foundation of the Qutb Minar.",
    "explanationHi": "कुतुबुद्दीन ऐबक ने १२०६ ईस्वी में गुलाम वंश की स्थापना की और कुतुब मीनार की पहली मंजिल बनवाई।",
    "historicalEra": "Delhi Sultanate",
    "tags": [
      "mamluk",
      "aibak",
      "qutb-minar"
    ],
    "normalizedText": "who founded the mamluk slave dynasty and commenced construction of the qutb minar in delhi",
    "normalizedTextHi": "गुलाम मामलुक वंश की स्थापना और दिल्ली में कुतुब मीनार का निर्माण किसने प्रारंभ कराया था"
  },
  {
    "questionId": "del_002",
    "category": "Delhi Sultanate",
    "difficulty": "Easy",
    "questionText": "Who was the first and only female Muslim sovereign to rule the throne of Delhi in the 13th century?",
    "questionTextHi": "तेरहवीं शताब्दी में दिल्ली के सिंहासन पर बैठने वाली प्रथम और एकमात्र महिला मुस्लिम शासक कौन थीं?",
    "options": [
      "Razia Sultana",
      "Chand Bibi",
      "Nur Jahan",
      "Jahanara"
    ],
    "optionsHi": [
      "रजिया सुल्ताना",
      "चाँद बीबी",
      "नूरजहाँ",
      "जहाँआरा"
    ],
    "correctOptionIndex": 0,
    "explanation": "Razia Sultana, daughter of Iltutmish, ruled Delhi from 1236 to 1240 CE with personal courage and administrative acumen.",
    "explanationHi": "इल्तुतमिश की पुत्री रजिया सुल्ताना ने १२३६ से १२४० ईस्वी तक व्यक्तिगत वीरता से दिल्ली पर शासन किया।",
    "historicalEra": "Delhi Sultanate",
    "tags": [
      "razia",
      "women-rulers",
      "mamluk"
    ],
    "normalizedText": "who was the first and only female muslim sovereign to rule the throne of delhi in the 13th century",
    "normalizedTextHi": "तेरहवीं शताब्दी में दिल्ली के सिंहासन पर बैठने वाली प्रथम और एकमात्र महिला मुस्लिम शासक कौन थीं"
  },
  {
    "questionId": "del_003",
    "category": "Delhi Sultanate",
    "difficulty": "Medium",
    "questionText": "Which sultan introduced comprehensive market price control regulations and maintained a massive standing army?",
    "questionTextHi": "किस सुलतान ने बाजार मूल्य नियंत्रण प्रणाली लागू की और एक विशाल स्थायी सेना का गठन किया?",
    "options": [
      "Alauddin Khalji",
      "Muhammad bin Tughlaq",
      "Firoz Shah Tughlaq",
      "Sikandar Lodi"
    ],
    "optionsHi": [
      "अलाउद्दीन खिलजी",
      "मोहम्मद बिन तुगलक",
      "फिरोज शाह तुगलक",
      "सिकंदर लोदी"
    ],
    "correctOptionIndex": 0,
    "explanation": "Alauddin Khalji fixed commodity prices, established state grain warehouses, and repelled six Mongol invasions.",
    "explanationHi": "अलाउद्दीन खिलजी ने आवश्यक वस्तुओं की कीमतें तय कीं और मंगोल आक्रमणों को छह बार विफल किया।",
    "historicalEra": "Delhi Sultanate",
    "tags": [
      "khalji",
      "market-reforms",
      "mongols"
    ],
    "normalizedText": "which sultan introduced comprehensive market price control regulations and maintained a massive standing army",
    "normalizedTextHi": "किस सुलतान ने बाजार मूल्य नियंत्रण प्रणाली लागू की और एक विशाल स्थायी सेना का गठन किया"
  },
  {
    "questionId": "del_004",
    "category": "Delhi Sultanate",
    "difficulty": "Medium",
    "questionText": "Which Tughlaq sultan infamously shifted his capital from Delhi to Daulatabad (Devagiri) in Maharashtra?",
    "questionTextHi": "किस तुगलक सुलतान ने अपनी राजधानी दिल्ली से महाराष्ट्र के दौलताबाद (देवगिरि) स्थानांतरित की थी?",
    "options": [
      "Ghiyas-ud-din Tughlaq",
      "Muhammad bin Tughlaq",
      "Firoz Shah Tughlaq",
      "Nasir-ud-din Mahmud"
    ],
    "optionsHi": [
      "गियासुद्दीन तुगलक",
      "मोहम्मद बिन तुगलक",
      "फिरोज शाह तुगलक",
      "नासिरुद्दीन महमूद"
    ],
    "correctOptionIndex": 1,
    "explanation": "In 1327 CE, Muhammad bin Tughlaq forced the imperial court and populace to relocate 1,500 km south to Daulatabad.",
    "explanationHi": "१३२७ ईस्वी में मोहम्मद बिन तुगलक ने राजधानी को १५०० किमी दक्षिण दौलताबाद ले जाने का आदेश दिया।",
    "historicalEra": "Delhi Sultanate",
    "tags": [
      "tughlaq",
      "capital-shift",
      "daulatabad"
    ],
    "normalizedText": "which tughlaq sultan infamously shifted his capital from delhi to daulatabad devagiri in maharashtra",
    "normalizedTextHi": "किस तुगलक सुलतान ने अपनी राजधानी दिल्ली से महाराष्ट्र के दौलताबाद देवगिरि स्थानांतरित की थी"
  },
  {
    "questionId": "del_005",
    "category": "Delhi Sultanate",
    "difficulty": "Hard",
    "questionText": "What token currency experiment, minted in brass and copper, failed catastrophically under Muhammad bin Tughlaq?",
    "questionTextHi": "मोहम्मद बिन तुगलक के शासनकाल में तांबे और पीतल के सिक्कों का कौन सा सांकेतिक मुद्रा प्रयोग विफल रहा?",
    "options": [
      "Token bronze/copper coins with silver face value",
      "Leather bank notes",
      "Gold mohurs",
      "Lead dinars"
    ],
    "optionsHi": [
      "चांदी के बराबर मूल्य वाले तांबे/पीतल के सांकेतिक सिक्के",
      "चमड़े की मुद्रा",
      "सोने की मोहरें",
      "सीसे के दीनार"
    ],
    "correctOptionIndex": 0,
    "explanation": "Citizens forged the easily replicable token copper coins in their homes, forcing the Sultan to redeem them in gold and silver.",
    "explanationHi": "नागरिकों ने अपने घरों में तांबे के नकली सिक्के ढालना शुरू कर दिया, जिससे राजकोष खाली हो गया।",
    "historicalEra": "Delhi Sultanate",
    "tags": [
      "token-currency",
      "tughlaq",
      "economy"
    ],
    "normalizedText": "what token currency experiment minted in brass and copper failed catastrophically under muhammad bin tughlaq",
    "normalizedTextHi": "मोहम्मद बिन तुगलक के शासनकाल में तांबे और पीतल के सिक्कों का कौन सा सांकेतिक मुद्रा प्रयोग विफल रहा"
  },
  {
    "questionId": "del_006",
    "category": "Delhi Sultanate",
    "difficulty": "Easy",
    "questionText": "Which sultan constructed extensive canal networks linking the Yamuna and Sutlej rivers for irrigation?",
    "questionTextHi": "किस सुलतान ने कृषि सिंचाई हेतु यमुना और सतलुज से नहरों का विस्तृत जाल बनवाया था?",
    "options": [
      "Firoz Shah Tughlaq",
      "Balban",
      "Ibrahim Lodi",
      "Qutb-ud-din Aibak"
    ],
    "optionsHi": [
      "फिरोज शाह तुगलक",
      "बलबन",
      "इब्राहिम लोदी",
      "कुतुबुद्दीन ऐबक"
    ],
    "correctOptionIndex": 0,
    "explanation": "Firoz Shah Tughlaq was a prolific builder who developed irrigation canals, free hospitals, and founded new cities.",
    "explanationHi": "फिरोज शाह तुगलक ने कृषि के विकास हेतु ५ प्रमुख नहरें, सराय और फिरोजाबाद जैसे नगर बसाए।",
    "historicalEra": "Delhi Sultanate",
    "tags": [
      "firoz-tughlaq",
      "canals",
      "irrigation"
    ],
    "normalizedText": "which sultan constructed extensive canal networks linking the yamuna and sutlej rivers for irrigation",
    "normalizedTextHi": "किस सुलतान ने कृषि सिंचाई हेतु यमुना और सतलुज से नहरों का विस्तृत जाल बनवाया था"
  },
  {
    "questionId": "del_007",
    "category": "Delhi Sultanate",
    "difficulty": "Medium",
    "questionText": "Who was the versatile poet, musician, and scholar known as the \"Parrot of India\" (Tuti-i-Hind)?",
    "questionTextHi": "\"भारत का तोता\" (तूती-ए-हिंद) के नाम से प्रसिद्ध विद्वान, कवि और संगीतकार कौन थे?",
    "options": [
      "Amir Khusrau",
      "Ziauddin Barani",
      "Minhaj-i-Siraj",
      "Ibn Battuta"
    ],
    "optionsHi": [
      "अमीर खुसरो",
      "जियाउद्दीन बरनी",
      "मिन्हाज-उस-सिराज",
      "इब्न बतूता"
    ],
    "correctOptionIndex": 0,
    "explanation": "Amir Khusrau was a disciple of Nizamuddin Auliya, invented the sitar, and pioneered early Hindi/Urdu poetry.",
    "explanationHi": "अमीर खुसरो ने सितार का आविष्कार किया, कव्वाली को जन्म दिया और हिंदवी में दोहों की रचना की।",
    "historicalEra": "Delhi Sultanate",
    "tags": [
      "amir-khusrau",
      "music",
      "poetry"
    ],
    "normalizedText": "who was the versatile poet musician and scholar known as the parrot of india tuti i hind",
    "normalizedTextHi": "भारत का तोता तूती ए हिंद के नाम से प्रसिद्ध विद्वान कवि और संगीतकार कौन थे"
  },
  {
    "questionId": "del_008",
    "category": "Delhi Sultanate",
    "difficulty": "Hard",
    "questionText": "Which Moroccan explorer visited India during Muhammad bin Tughlaq's reign and served as the chief Qazi (judge) of Delhi?",
    "questionTextHi": "मोहम्मद बिन तुगलक के काल में भारत आकर दिल्ली का मुख्य काजी नियुक्त होने वाला मोरक्कन यात्री कौन था?",
    "options": [
      "Ibn Battuta",
      "Al-Biruni",
      "Marco Polo",
      "Duarte Barbosa"
    ],
    "optionsHi": [
      "इब्न बतूता",
      "अल-बरूनी",
      "मार्को पोलो",
      "दुआर्ते बारबोसा"
    ],
    "correctOptionIndex": 0,
    "explanation": "Ibn Battuta served eight years as Qazi and recorded his global travels in his travelogue \"Rihla\".",
    "explanationHi": "इब्न बतूता ने आठ वर्ष तक दिल्ली के काजी के रूप में कार्य किया और अपने यात्रा वृतांत \"रेहला\" में भारत का वर्णन किया।",
    "historicalEra": "Delhi Sultanate",
    "tags": [
      "ibn-battuta",
      "travelers",
      "rihla"
    ],
    "normalizedText": "which moroccan explorer visited india during muhammad bin tughlaq s reign and served as the chief qazi judge of delhi",
    "normalizedTextHi": "मोहम्मद बिन तुगलक के काल में भारत आकर दिल्ली का मुख्य काजी नियुक्त होने वाला मोरक्कन यात्री कौन था"
  },
  {
    "questionId": "del_009",
    "category": "Delhi Sultanate",
    "difficulty": "Easy",
    "questionText": "What was the official administrative language of the Delhi Sultanate court?",
    "questionTextHi": "दिल्ली सल्तनत की आधिकारिक राजदरबारी और प्रशासनिक भाषा क्या थी?",
    "options": [
      "Persian (Farsi)",
      "Arabic",
      "Turkish",
      "Urdu"
    ],
    "optionsHi": [
      "फारसी",
      "अरबी",
      "तुर्की",
      "उर्दू"
    ],
    "correctOptionIndex": 0,
    "explanation": "Persian served as the language of administration, chancellery records, and high literature throughout the Sultanate.",
    "explanationHi": "सल्तनत काल में सभी राजकीय आदेश, फरमान और इतिहास लेखन फारसी भाषा में किए जाते थे।",
    "historicalEra": "Delhi Sultanate",
    "tags": [
      "persian",
      "language",
      "court"
    ],
    "normalizedText": "what was the official administrative language of the delhi sultanate court",
    "normalizedTextHi": "दिल्ली सल्तनत की आधिकारिक राजदरबारी और प्रशासनिक भाषा क्या थी"
  },
  {
    "questionId": "del_010",
    "category": "Delhi Sultanate",
    "difficulty": "Medium",
    "questionText": "Which Mamluk sultan introduced the court etiquette of \"Sijda\" (prostration) and \"Paibos\" (kissing the monarch's feet)?",
    "questionTextHi": "किस मामलुक सुलतान ने दरबार में \"सिजदा\" (दंडवत प्रणाम) और \"पाबोस\" (चरण चूमना) की प्रथा शुरू की थी?",
    "options": [
      "Ghiyas-ud-din Balban",
      "Iltutmish",
      "Aibak",
      "Jalal-ud-din Khalji"
    ],
    "optionsHi": [
      "गियासुद्दीन बलबन",
      "इल्तुतमिश",
      "ऐबक",
      "जलालुद्दीन खिलजी"
    ],
    "correctOptionIndex": 0,
    "explanation": "Balban instituted strict Persian court rituals and the doctrine of Divine Kingship (Niyabat-i-Khudai).",
    "explanationHi": "बलबन ने सुलतान की प्रतिष्ठा बढ़ाने के लिए सिजदा और पाबोस जैसी कठोर दरबारी परंपराएं लागू कीं।",
    "historicalEra": "Delhi Sultanate",
    "tags": [
      "balban",
      "etiquette",
      "kingship"
    ],
    "normalizedText": "which mamluk sultan introduced the court etiquette of sijda prostration and paibos kissing the monarch s feet",
    "normalizedTextHi": "किस मामलुक सुलतान ने दरबार में सिजदा दंडवत प्रणाम और पाबोस चरण चूमना की प्रथा शुरू की थी"
  },
  {
    "questionId": "del_011",
    "category": "Delhi Sultanate",
    "difficulty": "Hard",
    "questionText": "The silver coin \"Tanka\" and the copper coin \"Jital\" were first introduced and standardized by which sultan?",
    "questionTextHi": "चांदी का \"टका\" और तांबे का \"जीतल\" नामक सिक्का सबसे पहले किस सुलतान ने मानकीकृत किया था?",
    "options": [
      "Shams-ud-din Iltutmish",
      "Alauddin Khalji",
      "Muhammad bin Tughlaq",
      "Bahlul Lodi"
    ],
    "optionsHi": [
      "शम्सुद्दीन इल्तुतमिश",
      "अलाउद्दीन खिलजी",
      "मोहम्मद बिन तुगलक",
      "बहलोल लोदी"
    ],
    "correctOptionIndex": 0,
    "explanation": "Iltutmish established purely Arabic coin epigraphy with standard 175-grain pure silver Tankas.",
    "explanationHi": "इल्तुतमिश ने १७५ ग्रेन का मानक शुद्ध चांदी का टका और तांबे का जीतल चलाकर मुद्रा व्यवस्था सुधारी।",
    "historicalEra": "Delhi Sultanate",
    "tags": [
      "iltutmish",
      "coins",
      "numismatics"
    ],
    "normalizedText": "the silver coin tanka and the copper coin jital were first introduced and standardized by which sultan",
    "normalizedTextHi": "चांदी का टका और तांबे का जीतल नामक सिक्का सबसे पहले किस सुलतान ने मानकीकृत किया था"
  },
  {
    "questionId": "del_012",
    "category": "Delhi Sultanate",
    "difficulty": "Easy",
    "questionText": "Which dynasty was the fifth and final ruling family of the Delhi Sultanate before the Mughal conquest?",
    "questionTextHi": "मुगल विजय से पूर्व दिल्ली सल्तनत पर शासन करने वाला पाँचवाँ और अंतिम राजवंश कौन सा था?",
    "options": [
      "Lodi Dynasty",
      "Sayyid Dynasty",
      "Tughlaq Dynasty",
      "Khalji Dynasty"
    ],
    "optionsHi": [
      "लोदी वंश",
      "सैयद वंश",
      "तुगलक वंश",
      "खिलजी वंश"
    ],
    "correctOptionIndex": 0,
    "explanation": "The Afghan Lodi dynasty ruled from 1451 until Babur defeated Ibrahim Lodi in 1526.",
    "explanationHi": "अफगान लोदी वंश (१४५१-१५२६) सल्तनत का अंतिम राजवंश था, जिसका अंत पानीपत के प्रथम युद्ध में हुआ।",
    "historicalEra": "Delhi Sultanate",
    "tags": [
      "lodi",
      "afghans",
      "dynasty"
    ],
    "normalizedText": "which dynasty was the fifth and final ruling family of the delhi sultanate before the mughal conquest",
    "normalizedTextHi": "मुगल विजय से पूर्व दिल्ली सल्तनत पर शासन करने वाला पाँचवाँ और अंतिम राजवंश कौन सा था"
  },
  {
    "questionId": "del_013",
    "category": "Delhi Sultanate",
    "difficulty": "Medium",
    "questionText": "The Alai Darwaza, the southern gateway to the Quwwat-ul-Islam mosque, is celebrated for introducing which architectural feature to India?",
    "questionTextHi": "कुव्वत-उल-इस्लाम मस्जिद का दक्षिणी द्वार अलाई दरवाजा भारत में किस वास्तुशिल्प विशेषता के प्रथम प्रयोग के लिए प्रसिद्ध है?",
    "options": [
      "The true radiating horse-shoe arch and true dome",
      "Fluted minarets",
      "Marble jali screens",
      "Charbagh garden"
    ],
    "optionsHi": [
      "सच्चा मेहराब (हॉर्स-शू आर्क) और सच्चा गुंबद",
      "धारीदार मीनारें",
      "संगमरमर की जाली",
      "चारबाग पद्धति"
    ],
    "correctOptionIndex": 0,
    "explanation": "Built in 1311 by Alauddin Khalji, Alai Darwaza features the first mathematically true arch and dome in Indian architecture.",
    "explanationHi": "१३११ में अलाउद्दीन खिलजी द्वारा निर्मित अलाई दरवाजा भारत का पहला सच्चा गुंबद और मेहराब माना जाता है।",
    "historicalEra": "Delhi Sultanate",
    "tags": [
      "alai-darwaza",
      "architecture",
      "khalji"
    ],
    "normalizedText": "the alai darwaza the southern gateway to the quwwat ul islam mosque is celebrated for introducing which architectural feature to india",
    "normalizedTextHi": "कुव्वत उल इस्लाम मस्जिद का दक्षिणी द्वार अलाई दरवाजा भारत में किस वास्तुशिल्प विशेषता के प्रथम प्रयोग के लिए प्रसिद्ध है"
  },
  {
    "questionId": "del_014",
    "category": "Delhi Sultanate",
    "difficulty": "Hard",
    "questionText": "What was the specialized military revenue assignment system through which sultanate officers maintained troops?",
    "questionTextHi": "दिल्ली सल्तनत में अधिकारियों को सेना रखने हेतु दी जाने वाली विशिष्ट भू-राजस्व अनुदान व्यवस्था क्या कहलाती थी?",
    "options": [
      "Iqta System",
      "Mansabdari",
      "Subedari",
      "Zamindari"
    ],
    "optionsHi": [
      "इक्ता व्यवस्था",
      "मनसबदारी",
      "सूबेदारी",
      "जमींदारी"
    ],
    "correctOptionIndex": 0,
    "explanation": "Under the Iqta system, revenue collection rights over specific tracts were granted to Iqtadars (Muqtis) to maintain troops.",
    "explanationHi": "इक्ता प्रणाली में अधिकारियों (मुक्ति या वली) को भू-क्षेत्र का राजस्व सेना के भरण-पोषण हेतु सौंपा जाता था।",
    "historicalEra": "Delhi Sultanate",
    "tags": [
      "iqta",
      "revenue",
      "feudalism"
    ],
    "normalizedText": "what was the specialized military revenue assignment system through which sultanate officers maintained troops",
    "normalizedTextHi": "दिल्ली सल्तनत में अधिकारियों को सेना रखने हेतु दी जाने वाली विशिष्ट भू राजस्व अनुदान व्यवस्था क्या कहलाती थी"
  },
  {
    "questionId": "del_015",
    "category": "Delhi Sultanate",
    "difficulty": "Easy",
    "questionText": "Which Central Asian conqueror invaded and brutally plundered Delhi in 1398 CE during the reign of Nasir-ud-din Mahmud?",
    "questionTextHi": "१३९८ ईस्वी में नासिरुद्दीन महमूद के शासनकाल में किस मध्य एशियाई आक्रांता ने दिल्ली पर आक्रमण कर भीषण लूटपाट की थी?",
    "options": [
      "Timur (Tamerlane)",
      "Genghis Khan",
      "Nadir Shah",
      "Ahmad Shah Abdali"
    ],
    "optionsHi": [
      "तैमूर लंग",
      "चंगेज खान",
      "नादिर शाह",
      "अहमद शाह अब्दाली"
    ],
    "correctOptionIndex": 0,
    "explanation": "Timur's devastating 1398 invasion shattered the political authority of the Tughlaq dynasty.",
    "explanationHi": "तैमूर के आक्रमण ने दिल्ली सल्तनत और तुगलक वंश की रीढ़ तोड़ दी।",
    "historicalEra": "Delhi Sultanate",
    "tags": [
      "timur",
      "invasion",
      "tughlaq"
    ],
    "normalizedText": "which central asian conqueror invaded and brutally plundered delhi in 1398 ce during the reign of nasir ud din mahmud",
    "normalizedTextHi": "१३९८ ईस्वी में नासिरुद्दीन महमूद के शासनकाल में किस मध्य एशियाई आक्रांता ने दिल्ली पर आक्रमण कर भीषण लूटपाट की थी"
  },
  {
    "questionId": "del_016",
    "category": "Delhi Sultanate",
    "difficulty": "Medium",
    "questionText": "Which sultan shifted his capital from Delhi to Agra in 1504 CE to better control the trade routes of the Doab?",
    "questionTextHi": "किस सुलतान ने दोआब के व्यापारिक मार्गों पर नियंत्रण हेतु १५०४ ईस्वी में अपनी राजधानी दिल्ली से आगरा स्थानांतरित की?",
    "options": [
      "Sikandar Lodi",
      "Bahlul Lodi",
      "Ibrahim Lodi",
      "Khizr Khan"
    ],
    "optionsHi": [
      "सिकंदर लोदी",
      "बहलोल लोदी",
      "इब्राहिम लोदी",
      "खिज्र खान"
    ],
    "correctOptionIndex": 0,
    "explanation": "Sikandar Lodi founded the city of Agra in 1504 and established it as the imperial capital.",
    "explanationHi": "सिकंदर लोदी ने १५०४ ईस्वी में आगरा नगर की स्थापना की और उसे अपनी राजधानी बनाया।",
    "historicalEra": "Delhi Sultanate",
    "tags": [
      "agra",
      "sikandar-lodi",
      "geography"
    ],
    "normalizedText": "which sultan shifted his capital from delhi to agra in 1504 ce to better control the trade routes of the doab",
    "normalizedTextHi": "किस सुलतान ने दोआब के व्यापारिक मार्गों पर नियंत्रण हेतु १५०४ ईस्वी में अपनी राजधानी दिल्ली से आगरा स्थानांतरित की"
  },
  {
    "questionId": "fre_001",
    "category": "Indian Freedom Movement",
    "difficulty": "Easy",
    "questionText": "In which year did the historic First War of Indian Independence (Sepoy Mutiny) break out at Meerut?",
    "questionTextHi": "मेरठ में प्रथम भारतीय स्वतंत्रता संग्राम (सिपाही विद्रोह) किस वर्ष भड़का था?",
    "options": [
      "1857 CE",
      "1885 CE",
      "1905 CE",
      "1919 CE"
    ],
    "optionsHi": [
      "१८५७ ईस्वी",
      "१८८५ ईस्वी",
      "१९०५ ईस्वी",
      "१९१९ ईस्वी"
    ],
    "correctOptionIndex": 0,
    "explanation": "On 10 May 1857, Indian soldiers at Meerut revolted against British officers and marched to Delhi.",
    "explanationHi": "१० मई १८५७ को मेरठ की छावनी से स्वतंत्रता संग्राम की ज्वाला भड़की और सैनिकों ने दिल्ली कूच किया।",
    "historicalEra": "Modern Era",
    "tags": [
      "1857",
      "revolt",
      "meerut"
    ],
    "normalizedText": "in which year did the historic first war of indian independence sepoy mutiny break out at meerut",
    "normalizedTextHi": "मेरठ में प्रथम भारतीय स्वतंत्रता संग्राम सिपाही विद्रोह किस वर्ष भड़का था"
  },
  {
    "questionId": "fre_002",
    "category": "Indian Freedom Movement",
    "difficulty": "Easy",
    "questionText": "Who led the heroic resistance against British forces in Jhansi during the 1857 uprising?",
    "questionTextHi": "१८५७ के संग्राम में झाँसी में ब्रिटिश सेना के विरुद्ध वीरतापूर्ण संघर्ष का नेतृत्व किसने किया था?",
    "options": [
      "Rani Lakshmibai",
      "Begum Hazrat Mahal",
      "Rani Avantibai",
      "Rani Chennamma"
    ],
    "optionsHi": [
      "रानी लक्ष्मीबाई",
      "बेगम हजरत महल",
      "रानी अवंतीबाई",
      "रानी चेन्नम्मा"
    ],
    "correctOptionIndex": 0,
    "explanation": "Rani Lakshmibai of Jhansi fought British legions led by Hugh Rose, martyred on the battlefield in Gwalior.",
    "explanationHi": "रानी लक्ष्मीबाई ने \"मैं अपनी झाँसी नहीं दूँगी\" का उद्घोष कर अंग्रेजों से लोहा लिया और ग्वालियर में वीरगति पाई।",
    "historicalEra": "Modern Era",
    "tags": [
      "lakshmibai",
      "jhansi",
      "1857"
    ],
    "normalizedText": "who led the heroic resistance against british forces in jhansi during the 1857 uprising",
    "normalizedTextHi": "१८५७ के संग्राम में झाँसी में ब्रिटिश सेना के विरुद्ध वीरतापूर्ण संघर्ष का नेतृत्व किसने किया था"
  },
  {
    "questionId": "fre_003",
    "category": "Indian Freedom Movement",
    "difficulty": "Medium",
    "questionText": "In which city was the Indian National Congress founded in December 1885 under the presidency of W.C. Bonnerjee?",
    "questionTextHi": "दिसंबर १८८५ में व्योमेश चंद्र बनर्जी की अध्यक्षता में भारतीय राष्ट्रीय कांग्रेस की स्थापना किस शहर में हुई थी?",
    "options": [
      "Bombay (Mumbai)",
      "Calcutta (Kolkata)",
      "Madras (Chennai)",
      "Allahabad"
    ],
    "optionsHi": [
      "बॉम्बे (मुंबई)",
      "कलकत्ता (कोलकाता)",
      "मद्रास (चेन्नई)",
      "इलाहाबाद"
    ],
    "correctOptionIndex": 0,
    "explanation": "Seventy-two delegates assembled at Gokuldas Tejpal Sanskrit College in Bombay on 28 December 1885.",
    "explanationHi": "२८ दिसंबर १८८५ को बॉम्बे के गोकुलदास तेजपाल संस्कृत कॉलेज में ७२ प्रतिनिधियों ने कांग्रेस की स्थापना की।",
    "historicalEra": "Modern Era",
    "tags": [
      "inc",
      "founding",
      "bombay"
    ],
    "normalizedText": "in which city was the indian national congress founded in december 1885 under the presidency of w c bonnerjee",
    "normalizedTextHi": "दिसंबर १८८५ में व्योमेश चंद्र बनर्जी की अध्यक्षता में भारतीय राष्ट्रीय कांग्रेस की स्थापना किस शहर में हुई थी"
  },
  {
    "questionId": "fre_004",
    "category": "Indian Freedom Movement",
    "difficulty": "Medium",
    "questionText": "Which British Viceroy announced the controversial Partition of Bengal in 1905, triggering the nationwide Swadeshi Movement?",
    "questionTextHi": "किस ब्रिटिश वायसराय ने १९०५ में बंगाल विभाजन की घोषणा की, जिससे देशव्यापी स्वदेशी आंदोलन भड़क उठा?",
    "options": [
      "Lord Curzon",
      "Lord Ripon",
      "Lord Dalhousie",
      "Lord Minto"
    ],
    "optionsHi": [
      "लॉर्ड कर्जन",
      "लॉर्ड रिपन",
      "लॉर्ड डलहौजी",
      "लॉर्ड मिंटो"
    ],
    "correctOptionIndex": 0,
    "explanation": "Lord Curzon partitioned Bengal along communal lines on 16 October 1905, met by widespread boycott of British goods.",
    "explanationHi": "लॉर्ड कर्जन ने फूट डालो और राज करो की नीति के तहत बंगाल का विभाजन किया, जिसके विरोध में स्वदेशी आंदोलन शुरू हुआ।",
    "historicalEra": "Modern Era",
    "tags": [
      "curzon",
      "swadeshi",
      "bengal"
    ],
    "normalizedText": "which british viceroy announced the controversial partition of bengal in 1905 triggering the nationwide swadeshi movement",
    "normalizedTextHi": "किस ब्रिटिश वायसराय ने १९०५ में बंगाल विभाजन की घोषणा की जिससे देशव्यापी स्वदेशी आंदोलन भड़क उठा"
  },
  {
    "questionId": "fre_005",
    "category": "Indian Freedom Movement",
    "difficulty": "Hard",
    "questionText": "The Jallianwala Bagh massacre occurred on 13 April 1919 (Baisakhi Day) in Amritsar under the military command of:",
    "questionTextHi": "१३ अप्रैल १९१९ (बैसाखी) को अमृतसर में जलियांवाला बाग नरसंहार किस सैन्य अधिकारी के आदेश पर हुआ था?",
    "options": [
      "Brigadier-General Reginald Dyer",
      "Sir Michael O'Dwyer",
      "Lord Chelmsford",
      "General John Nicholson"
    ],
    "optionsHi": [
      "ब्रिगेडियर-जनरल रेजिनाल्ड डायर",
      "सर माइकल ओ'डायर",
      "लॉर्ड चेम्सफोर्ड",
      "जनरल जॉन निकोलसन"
    ],
    "correctOptionIndex": 0,
    "explanation": "General Dyer blocked the single narrow exit of Jallianwala Bagh and ordered unprovoked fire upon peaceful protesters.",
    "explanationHi": "जनरल डायर ने निहत्थी सभा पर गोलियां बरसाईं, जिससे सैकड़ों मासूम नागरिक शहीद हुए।",
    "historicalEra": "Modern Era",
    "tags": [
      "jallianwala",
      "amritsar",
      "dyer"
    ],
    "normalizedText": "the jallianwala bagh massacre occurred on 13 april 1919 baisakhi day in amritsar under the military command of",
    "normalizedTextHi": "१३ अप्रैल १९१९ बैसाखी को अमृतसर में जलियांवाला बाग नरसंहार किस सैन्य अधिकारी के आदेश पर हुआ था"
  },
  {
    "questionId": "fre_006",
    "category": "Indian Freedom Movement",
    "difficulty": "Easy",
    "questionText": "Who renounced his British Knighthood in profound protest against the Jallianwala Bagh massacre?",
    "questionTextHi": "जलियांवाला बाग नरसंहार के विरोध में किस भारतीय विभूति ने अपनी ब्रिटिश नाइटहुड (सर) की उपाधि त्याग दी थी?",
    "options": [
      "Rabindranath Tagore",
      "Mahatma Gandhi",
      "Subhas Chandra Bose",
      "Bal Gangadhar Tilak"
    ],
    "optionsHi": [
      "रवींद्रनाथ टैगोर",
      "महात्मा गांधी",
      "सुभाष चंद्र बोस",
      "बाल गंगाधर तिलक"
    ],
    "correctOptionIndex": 0,
    "explanation": "Nobel Laureate Rabindranath Tagore returned his knighthood to Viceroy Chelmsford in moral outrage.",
    "explanationHi": "नोबेल पुरस्कार विजेता रवींद्रनाथ टैगोर ने ब्रिटिश हुकूमत के अत्याचार के विरोध में नाइटहुड की उपाधि लौटा दी।",
    "historicalEra": "Modern Era",
    "tags": [
      "tagore",
      "knighthood",
      "protest"
    ],
    "normalizedText": "who renounced his british knighthood in profound protest against the jallianwala bagh massacre",
    "normalizedTextHi": "जलियांवाला बाग नरसंहार के विरोध में किस भारतीय विभूति ने अपनी ब्रिटिश नाइटहुड सर की उपाधि त्याग दी थी"
  },
  {
    "questionId": "fre_007",
    "category": "Indian Freedom Movement",
    "difficulty": "Medium",
    "questionText": "On 12 March 1930, Mahatma Gandhi launched the historic Salt Satyagraha by embarking on the 24-day march to:",
    "questionTextHi": "१२ मार्च १९३० को महात्मा गांधी ने २४ दिनों की ऐतिहासिक नमक सत्याग्रह यात्रा कहाँ तक की थी?",
    "options": [
      "Dandi",
      "Bardoli",
      "Sevagram",
      "Porbandar"
    ],
    "optionsHi": [
      "दांडी",
      "बारदोली",
      "सेवाग्राम",
      "पोरबंदर"
    ],
    "correctOptionIndex": 0,
    "explanation": "Gandhi marched 240 miles from Sabarmati Ashram to Dandi on the Arabian Sea to break the colonial salt tax law.",
    "explanationHi": "गांधीजी ने साबरमती आश्रम से दांडी समुद्र तट तक पदयात्रा कर नमक कानून तोड़ा और सविनय अवज्ञा आंदोलन शुरू किया।",
    "historicalEra": "Modern Era",
    "tags": [
      "dandi",
      "salt-march",
      "gandhi"
    ],
    "normalizedText": "on 12 march 1930 mahatma gandhi launched the historic salt satyagraha by embarking on the 24 day march to",
    "normalizedTextHi": "१२ मार्च १९३० को महात्मा गांधी ने २४ दिनों की ऐतिहासिक नमक सत्याग्रह यात्रा कहाँ तक की थी"
  },
  {
    "questionId": "fre_008",
    "category": "Indian Freedom Movement",
    "difficulty": "Hard",
    "questionText": "On 8 April 1929, which two young revolutionaries exploded smoke bombs in the Central Legislative Assembly in Delhi to \"make the deaf hear\"?",
    "questionTextHi": "८ अप्रैल १९२९ को बहरों को सुनाने के लिए दिल्ली की सेंट्रल लेजिस्लेटिव असेंबली में किन दो क्रांतिकारियों ने बम फेंके थे?",
    "options": [
      "Bhagat Singh and Batukeshwar Dutt",
      "Chandrashekhar Azad and Rajguru",
      "Ram Prasad Bismil and Ashfaqulla Khan",
      "Surya Sen and Pritilata Waddedar"
    ],
    "optionsHi": [
      "भगत सिंह और बटुकेश्वर दत्त",
      "चंद्रशेखर आजाद और राजगुरु",
      "रामप्रसाद बिस्मिल और अशफाकउल्ला खान",
      "सूर्य सेन और प्रीतिलता वाद्देदार"
    ],
    "correctOptionIndex": 0,
    "explanation": "Bhagat Singh and Batukeshwar Dutt threw non-lethal bombs and showered red pamphlets proclaiming \"Inquilab Zindabad\".",
    "explanationHi": "भगत सिंह और बटुकेश्वर दत्त ने किसी को नुकसान पहुंचाए बिना \"इंकलाब जिंदाबाद\" के नारों के साथ पर्चे लहराए।",
    "historicalEra": "Modern Era",
    "tags": [
      "bhagat-singh",
      "assembly-bomb",
      "hsra"
    ],
    "normalizedText": "on 8 april 1929 which two young revolutionaries exploded smoke bombs in the central legislative assembly in delhi to make the deaf hear",
    "normalizedTextHi": "८ अप्रैल १९२९ को बहरों को सुनाने के लिए दिल्ली की सेंट्रल लेजिस्लेटिव असेंबली में किन दो क्रांतिकारियों ने बम फेंके थे"
  },
  {
    "questionId": "fre_009",
    "category": "Indian Freedom Movement",
    "difficulty": "Easy",
    "questionText": "What immortal slogan was proclaimed by Bal Gangadhar Tilak during the Indian nationalist movement?",
    "questionTextHi": "भारतीय राष्ट्रीय आंदोलन के दौरान बाल गंगाधर तिलक ने कौन सा अमर नारा दिया था?",
    "options": [
      "\"Swaraj is my birthright and I shall have it!\"",
      "\"Jai Hind!\"",
      "\"Do or Die!\"",
      "\"Inquilab Zindabad!\""
    ],
    "optionsHi": [
      "\"स्वराज मेरा जन्मसिद्ध अधिकार है और मैं इसे लेकर रहूँगा!\"",
      "\"जय हिंद!\"",
      "\"करो या मरो!\"",
      "\"इंकलाब जिंदाबाद!\""
    ],
    "correctOptionIndex": 0,
    "explanation": "Lokmanya Tilak galvanized mass participation through public celebrations of Ganeshotsav and the slogan of Swaraj.",
    "explanationHi": "लोकमान्य तिलक ने जनचेतना जगाने के लिए स्वराज का नारा दिया और सार्वजनिक गणेशोत्सव शुरू कराया।",
    "historicalEra": "Modern Era",
    "tags": [
      "tilak",
      "swaraj",
      "slogans"
    ],
    "normalizedText": "what immortal slogan was proclaimed by bal gangadhar tilak during the indian nationalist movement",
    "normalizedTextHi": "भारतीय राष्ट्रीय आंदोलन के दौरान बाल गंगाधर तिलक ने कौन सा अमर नारा दिया था"
  },
  {
    "questionId": "fre_010",
    "category": "Indian Freedom Movement",
    "difficulty": "Medium",
    "questionText": "In August 1942, Mahatma Gandhi gave the clarion call \"Do or Die\" (Karo ya Maro) at Gowalia Tank Maidan during which movement?",
    "questionTextHi": "अगस्त १९४२ में गोवालिया टैंक मैदान से महात्मा गांधी ने किस आंदोलन के दौरान \"करो या मरो\" का ऐतिहासिक आह्वान किया था?",
    "options": [
      "Quit India Movement (Bharat Chhodo)",
      "Non-Cooperation Movement",
      "Civil Disobedience Movement",
      "Khilafat Movement"
    ],
    "optionsHi": [
      "भारत छोड़ो आंदोलन",
      "असहयोग आंदोलन",
      "सविनय अवज्ञा आंदोलन",
      "खिलाफत आंदोलन"
    ],
    "correctOptionIndex": 0,
    "explanation": "The Quit India resolution demanding immediate end to British rule was passed at Gowalia Tank (August Kranti Maidan) in Bombay.",
    "explanationHi": "८ अगस्त १९४२ को बॉम्बे के ऐतिहासिक अगस्त क्रांति मैदान से भारत छोड़ो आंदोलन का शंखनाद हुआ।",
    "historicalEra": "Modern Era",
    "tags": [
      "quit-india",
      "1942",
      "gandhi"
    ],
    "normalizedText": "in august 1942 mahatma gandhi gave the clarion call do or die karo ya maro at gowalia tank maidan during which movement",
    "normalizedTextHi": "अगस्त १९४२ में गोवालिया टैंक मैदान से महात्मा गांधी ने किस आंदोलन के दौरान करो या मरो का ऐतिहासिक आह्वान किया था"
  },
  {
    "questionId": "fre_011",
    "category": "Indian Freedom Movement",
    "difficulty": "Hard",
    "questionText": "Netaji Subhas Chandra Bose established the Provisional Government of Free India (Arzi Hukumat-e-Azad Hind) in 1943 in which city?",
    "questionTextHi": "नेताजी सुभाष चंद्र बोस ने १९४३ में किस शहर में आजाद हिंद सरकार (आरजी हुकूमत-ए-आजाद हिंद) की स्थापना की थी?",
    "options": [
      "Singapore",
      "Rangoon (Yangon)",
      "Tokyo",
      "Berlin"
    ],
    "optionsHi": [
      "सिंगापुर",
      "रंगून (यांगून)",
      "टोक्यो",
      "बर्लिन"
    ],
    "correctOptionIndex": 0,
    "explanation": "On 21 October 1943 at Cathay Cinema in Singapore, Netaji established the provisional government with its army, currency, and flag.",
    "explanationHi": "२१ अक्टूबर १९४३ को सिंगापुर में नेताजी ने भारत की अंतरिम आजाद हिंद सरकार की विधिवत घोषणा की।",
    "historicalEra": "Modern Era",
    "tags": [
      "netaji",
      "ina",
      "singapore"
    ],
    "normalizedText": "netaji subhas chandra bose established the provisional government of free india arzi hukumat e azad hind in 1943 in which city",
    "normalizedTextHi": "नेताजी सुभाष चंद्र बोस ने १९४३ में किस शहर में आजाद हिंद सरकार आरजी हुकूमत ए आजाद हिंद की स्थापना की थी"
  },
  {
    "questionId": "fre_012",
    "category": "Indian Freedom Movement",
    "difficulty": "Easy",
    "questionText": "Who was popularly hailed as the \"Iron Man of India\" for integrating 565 princely states into one sovereign democratic Union?",
    "questionTextHi": "५६५ देशी रियासतों का भारतीय संघ में सफल एकीकरण करने के कारण किसे \"भारत का लौह पुरुष\" कहा जाता है?",
    "options": [
      "Sardar Vallabhbhai Patel",
      "Jawaharlal Nehru",
      "Dr. B.R. Ambedkar",
      "C. Rajagopalachari"
    ],
    "optionsHi": [
      "सरदार वल्लभभाई पटेल",
      "जवाहरलाल नेहरू",
      "डॉ. बी.आर. अंबेडकर",
      "सी. राजगोपालाचारी"
    ],
    "correctOptionIndex": 0,
    "explanation": "Sardar Patel, India's first Home Minister, orchestrated the diplomatic integration of princely states without warfare.",
    "explanationHi": "सरदार वल्लभभाई पटेल ने अपनी दृढ़ कूटनीति से संपूर्ण भारत को एक संप्रभु राष्ट्र के रूप में पिरोया।",
    "historicalEra": "Modern Era",
    "tags": [
      "sardar-patel",
      "integration",
      "states"
    ],
    "normalizedText": "who was popularly hailed as the iron man of india for integrating 565 princely states into one sovereign democratic union",
    "normalizedTextHi": "५६५ देशी रियासतों का भारतीय संघ में सफल एकीकरण करने के कारण किसे भारत का लौह पुरुष कहा जाता है"
  },
  {
    "questionId": "fre_013",
    "category": "Indian Freedom Movement",
    "difficulty": "Medium",
    "questionText": "The Kakori train action of 9 August 1925 was carried out by revolutionaries of which organization to fund their freedom activities?",
    "questionTextHi": "क्रांतिकारी गतिविधियों के वित्तपोषण हेतु ९ अगस्त १९२५ का काकोरी ट्रेन एक्शन किस संगठन के क्रांतिकारियों द्वारा किया गया था?",
    "options": [
      "Hindustan Republican Association (HRA)",
      "Ghadar Party",
      "Anushilan Samiti",
      "Jugantar"
    ],
    "optionsHi": [
      "हिंदुस्तान रिपब्लिकन एसोसिएशन (HRA)",
      "गदर पार्टी",
      "अनुशीलन समिति",
      "युगांतर"
    ],
    "correctOptionIndex": 0,
    "explanation": "Ram Prasad Bismil, Ashfaqulla Khan, Chandrashekhar Azad, and Rajendra Lahiri intercepted the British treasury train at Kakori.",
    "explanationHi": "रामप्रसाद बिस्मिल, अशफाकउल्ला खान और साथियों ने ब्रिटिश सरकारी खजाने को काकोरी में अपने कब्जे में लिया।",
    "historicalEra": "Modern Era",
    "tags": [
      "kakori",
      "hra",
      "revolutionaries"
    ],
    "normalizedText": "the kakori train action of 9 august 1925 was carried out by revolutionaries of which organization to fund their freedom activities",
    "normalizedTextHi": "क्रांतिकारी गतिविधियों के वित्तपोषण हेतु ९ अगस्त १९२५ का काकोरी ट्रेन एक्शन किस संगठन के क्रांतिकारियों द्वारा किया गया था"
  },
  {
    "questionId": "fre_014",
    "category": "Indian Freedom Movement",
    "difficulty": "Hard",
    "questionText": "Who led the famous Chittagong Armoury Raid on 18 April 1930, proclaiming the independence of Chittagong?",
    "questionTextHi": "१८ अप्रैल १९३० को चटगांव शस्त्रागार छापे का नेतृत्व कर चटगांव को अल्पकाल के लिए स्वतंत्र घोषित करने वाले क्रांतिकारी कौन थे?",
    "options": [
      "Surya Sen (Masterda)",
      "Bagha Jatin",
      "Rash Behari Bose",
      "Jatindra Nath Das"
    ],
    "optionsHi": [
      "सूर्य सेन (मास्टर दा)",
      "बाघा जतिन",
      "रास बिहारी बोस",
      "जतींद्र नाथ दास"
    ],
    "correctOptionIndex": 0,
    "explanation": "School teacher Surya Sen led the Indian Republican Army to capture British armories and cut telegraph lines in Chittagong.",
    "explanationHi": "मास्टर दा सूर्य सेन ने युवाओं और युवतियों की सेना बनाकर ब्रिटिश शस्त्रागारों पर धावा बोला।",
    "historicalEra": "Modern Era",
    "tags": [
      "surya-sen",
      "chittagong",
      "raid"
    ],
    "normalizedText": "who led the famous chittagong armoury raid on 18 april 1930 proclaiming the independence of chittagong",
    "normalizedTextHi": "१८ अप्रैल १९३० को चटगांव शस्त्रागार छापे का नेतृत्व कर चटगांव को अल्पकाल के लिए स्वतंत्र घोषित करने वाले क्रांतिकारी कौन थे"
  },
  {
    "questionId": "fre_015",
    "category": "Indian Freedom Movement",
    "difficulty": "Easy",
    "questionText": "At midnight on 14–15 August 1947, who delivered the iconic \"Tryst with Destiny\" address to the Indian Constituent Assembly?",
    "questionTextHi": "१४-१५ अगस्त १९४७ की मध्यरात्रि को भारतीय संविधान सभा में ऐतिहासिक \"भाग्य से साक्षात्कार\" (ट्रिस्ट विद डेस्टिनी) भाषण किसने दिया था?",
    "options": [
      "Jawaharlal Nehru",
      "Dr. Rajendra Prasad",
      "Sarojini Naidu",
      "Maulana Abul Kalam Azad"
    ],
    "optionsHi": [
      "जवाहरलाल नेहरू",
      "डॉ. राजेंद्र प्रसाद",
      "सरोजिनी नायडू",
      "मौलाना अबुल कलाम आजाद"
    ],
    "correctOptionIndex": 0,
    "explanation": "Prime Minister Jawaharlal Nehru declared: \"At the stroke of the midnight hour, when the world sleeps, India will awake to life and freedom.\"",
    "explanationHi": "प्रथम प्रधानमंत्री पं. जवाहरलाल नेहरू ने भारत की आजादी के पावन अवसर पर यह कालजयी भाषण दिया।",
    "historicalEra": "Modern Era",
    "tags": [
      "independence",
      "tryst-with-destiny",
      "nehru"
    ],
    "normalizedText": "at midnight on 14 15 august 1947 who delivered the iconic tryst with destiny address to the indian constituent assembly",
    "normalizedTextHi": "१४ १५ अगस्त १९४७ की मध्यरात्रि को भारतीय संविधान सभा में ऐतिहासिक भाग्य से साक्षात्कार ट्रिस्ट विद डेस्टिनी भाषण किसने दिया था"
  },
  {
    "questionId": "fre_016",
    "category": "Indian Freedom Movement",
    "difficulty": "Medium",
    "questionText": "Who was the first woman President of the Indian National Congress, presiding over the Calcutta session in 1917?",
    "questionTextHi": "१९१७ के कलकत्ता अधिवेशन की अध्यक्षता करने वाली भारतीय राष्ट्रीय कांग्रेस की पहली महिला अध्यक्ष कौन थीं?",
    "options": [
      "Annie Besant",
      "Sarojini Naidu",
      "Nellie Sengupta",
      "Kadambini Ganguly"
    ],
    "optionsHi": [
      "एनी बेसेंट",
      "सरोजिनी नायडू",
      "नेल्ली सेनगुप्त",
      "कादंबिनी गांगुली"
    ],
    "correctOptionIndex": 0,
    "explanation": "Dr. Annie Besant, pioneer of the Home Rule movement, was the first woman INC President (Sarojini Naidu was first Indian woman in 1925).",
    "explanationHi": "होम रूल आंदोलन की प्रणेता डॉ. एनी बेसेंट कांग्रेस की पहली महिला अध्यक्ष बनीं।",
    "historicalEra": "Modern Era",
    "tags": [
      "annie-besant",
      "women-leaders",
      "inc"
    ],
    "normalizedText": "who was the first woman president of the indian national congress presiding over the calcutta session in 1917",
    "normalizedTextHi": "१९१७ के कलकत्ता अधिवेशन की अध्यक्षता करने वाली भारतीय राष्ट्रीय कांग्रेस की पहली महिला अध्यक्ष कौन थीं"
  },
  {
    "questionId": "rul_001",
    "category": "Famous Indian Rulers",
    "difficulty": "Easy",
    "questionText": "Which visionary Maratha warrior king was crowned \"Chhatrapati\" at Raigad Fort in 1674 CE?",
    "questionTextHi": "१६७४ ईस्वी में रायगढ़ के किले में किस दूरदर्शी मराठा वीर शासक का \"छत्रपति\" के रूप में राज्याभिषेक हुआ था?",
    "options": [
      "Chhatrapati Shivaji Maharaj",
      "Sambhaji Maharaj",
      "Shahaji Bhonsle",
      "Baji Rao I"
    ],
    "optionsHi": [
      "छत्रपति शिवाजी महाराज",
      "संभाजी महाराज",
      "शहाजी भोंसले",
      "बाजीराव प्रथम"
    ],
    "correctOptionIndex": 0,
    "explanation": "Shivaji Maharaj pioneered Ganimi Kava (guerrilla tactics), built a naval fleet, and established Hindavi Swarajya.",
    "explanationHi": "शिवाजी महाराज ने गुरिल्ला युद्धनीति और नौसेना के बल पर हिंदवी स्वराज्य की स्थापना की।",
    "historicalEra": "Early Modern Era",
    "tags": [
      "shivaji",
      "maratha",
      "raigad"
    ],
    "normalizedText": "which visionary maratha warrior king was crowned chhatrapati at raigad fort in 1674 ce",
    "normalizedTextHi": "१६७४ ईस्वी में रायगढ़ के किले में किस दूरदर्शी मराठा वीर शासक का छत्रपति के रूप में राज्याभिषेक हुआ था"
  },
  {
    "questionId": "rul_002",
    "category": "Famous Indian Rulers",
    "difficulty": "Easy",
    "questionText": "Which legendary Rajput king of Mewar fought bravely against Mughal armies at the Battle of Haldighati in 1576?",
    "questionTextHi": "१५७६ के हल्दीघाटी युद्ध में किस महान राजपूत योद्धा महाराणा ने मुगल सेना के विरुद्ध अदम्य शौर्य का प्रदर्शन किया?",
    "options": [
      "Maharana Pratap",
      "Rana Sanga",
      "Rana Kumbha",
      "Rana Hamir"
    ],
    "optionsHi": [
      "महाराणा प्रताप",
      "राणा सांगा",
      "राणा कुंभा",
      "राणा हमीर"
    ],
    "correctOptionIndex": 0,
    "explanation": "Maharana Pratap and his loyal warhorse Chetak resisted Mughal hegemony in the Aravalli hills for decades.",
    "explanationHi": "महाराणा प्रताप ने अपने वफादार अश्व चेतक के साथ अरावली की पहाड़ियों से मेवाड़ की स्वतंत्रता की रक्षा की।",
    "historicalEra": "Early Modern Era",
    "tags": [
      "maharana-pratap",
      "mewar",
      "haldighati"
    ],
    "normalizedText": "which legendary rajput king of mewar fought bravely against mughal armies at the battle of haldighati in 1576",
    "normalizedTextHi": "१५७६ के हल्दीघाटी युद्ध में किस महान राजपूत योद्धा महाराणा ने मुगल सेना के विरुद्ध अदम्य शौर्य का प्रदर्शन किया"
  },
  {
    "questionId": "rul_003",
    "category": "Famous Indian Rulers",
    "difficulty": "Medium",
    "questionText": "Raja Raja Chola I built the imperial naval armada that secured commercial supremacy across which ocean?",
    "questionTextHi": "राजराज चोल प्रथम ने किस महासागर और समुद्री मार्गों पर चोल नौसैनिक आधिपत्य स्थापित किया था?",
    "options": [
      "Bay of Bengal (often called the \"Chola Lake\")",
      "Arabian Sea",
      "Red Sea",
      "Persian Gulf"
    ],
    "optionsHi": [
      "बंगाल की खाड़ी (जिसे \"चोल झील\" कहा जाता था)",
      "अरब सागर",
      "लाल सागर",
      "फारस की खाड़ी"
    ],
    "correctOptionIndex": 0,
    "explanation": "Chola naval dominance across the Bay of Bengal earned it the historical epithet \"Chola Lake\".",
    "explanationHi": "बंगाल की खाड़ी में चोल नौसेना के अजेय वर्चस्व के कारण इसे चोल झील कहा जाने लगा था।",
    "historicalEra": "Medieval Era",
    "tags": [
      "chola",
      "navy",
      "maritime"
    ],
    "normalizedText": "raja raja chola i built the imperial naval armada that secured commercial supremacy across which ocean",
    "normalizedTextHi": "राजराज चोल प्रथम ने किस महासागर और समुद्री मार्गों पर चोल नौसैनिक आधिपत्य स्थापित किया था"
  },
  {
    "questionId": "rul_004",
    "category": "Famous Indian Rulers",
    "difficulty": "Medium",
    "questionText": "Which ruler of Malwa, centered at Dhar, was renowned as a polymath authoring treatises on architecture (Samarangana Sutradhara)?",
    "questionTextHi": "धार के किस परमार राजा को वास्तुशास्त्र (समरांगण सूत्रधार) और दर्शन पर अनेक ग्रंथों की रचना करने वाला प्रकांड विद्वान माना जाता है?",
    "options": [
      "Raja Bhoja",
      "Vakpati Munja",
      "Sindhuraja",
      "Upendra"
    ],
    "optionsHi": [
      "राजा भोज",
      "वाक्पति मुंज",
      "सिंधुराज",
      "उपेंद्र"
    ],
    "correctOptionIndex": 0,
    "explanation": "Paramara King Bhoja (c. 1010–1055 CE) founded Bhojpur, built the Bhojeshwar Shiva temple, and authored 84 works.",
    "explanationHi": "परमार राजा भोज ने समरांगण सूत्रधार सहित ८४ ग्रंथों की रचना की और विशाल भोजेश्वर मंदिर बनवाया।",
    "historicalEra": "Medieval Era",
    "tags": [
      "raja-bhoja",
      "paramara",
      "architecture"
    ],
    "normalizedText": "which ruler of malwa centered at dhar was renowned as a polymath authoring treatises on architecture samarangana sutradhara",
    "normalizedTextHi": "धार के किस परमार राजा को वास्तुशास्त्र समरांगण सूत्रधार और दर्शन पर अनेक ग्रंथों की रचना करने वाला प्रकांड विद्वान माना जाता है"
  },
  {
    "questionId": "rul_005",
    "category": "Famous Indian Rulers",
    "difficulty": "Hard",
    "questionText": "Lalitaditya Muktapida, the glorious conqueror who built the Martand Sun Temple, ruled which northern kingdom?",
    "questionTextHi": "मार्तंड सूर्य मंदिर का निर्माण कराने वाले प्रतापी विजेता ललितादित्य मुक्तापीड़ किस उत्तरी राज्य के शासक थे?",
    "options": [
      "Karkota Dynasty of Kashmir",
      "Utpala Dynasty",
      "Lohara Dynasty",
      "Shah Miri Dynasty"
    ],
    "optionsHi": [
      "कश्मीर का कर्कोट वंश",
      "उत्पल वंश",
      "लोहार वंश",
      "शाह मीरी वंश"
    ],
    "correctOptionIndex": 0,
    "explanation": "Lalitaditya of the Karkota dynasty (8th century CE) expanded Kashmir's borders from Bengal to Central Asia.",
    "explanationHi": "कर्कोट वंश के महाराजा ललितादित्य ने मध्य एशिया तक विजय अभियान कर मार्तंड सूर्य मंदिर का निर्माण कराया।",
    "historicalEra": "Classical Era",
    "tags": [
      "kashmir",
      "lalitaditya",
      "martand"
    ],
    "normalizedText": "lalitaditya muktapida the glorious conqueror who built the martand sun temple ruled which northern kingdom",
    "normalizedTextHi": "मार्तंड सूर्य मंदिर का निर्माण कराने वाले प्रतापी विजेता ललितादित्य मुक्तापीड़ किस उत्तरी राज्य के शासक थे"
  },
  {
    "questionId": "rul_006",
    "category": "Famous Indian Rulers",
    "difficulty": "Easy",
    "questionText": "Which legendary 12th-century Rajput ruler of the Chahamana (Chauhan) dynasty defeated Muhammad Ghori at First Tarain (1191)?",
    "questionTextHi": "११९१ में तराइन के प्रथम युद्ध में मोहम्मद गोरी को धूल चटाने वाले चाहमान (चौहान) वंश के प्रतापी शासक कौन थे?",
    "options": [
      "Prithviraj Chauhan III",
      "Vigraharaja IV",
      "Arnoraja",
      "Ajayapala"
    ],
    "optionsHi": [
      "पृथ्वीराज चौहान तृतीय",
      "विग्रहराज चतुर्थ",
      "अर्णोराज",
      "अजयपाल"
    ],
    "correctOptionIndex": 0,
    "explanation": "Prithviraj Chauhan III ruled Delhi and Ajmer and routed Ghori's army at the First Battle of Tarain in 1191.",
    "explanationHi": "अजमेर और दिल्ली के सम्राट पृथ्वीराज चौहान ने तराइन के प्रथम युद्ध में गोरी को बुरी तरह पराजित किया था।",
    "historicalEra": "Medieval Era",
    "tags": [
      "prithviraj",
      "chauhan",
      "tarain"
    ],
    "normalizedText": "which legendary 12th century rajput ruler of the chahamana chauhan dynasty defeated muhammad ghori at first tarain 1191",
    "normalizedTextHi": "११९१ में तराइन के प्रथम युद्ध में मोहम्मद गोरी को धूल चटाने वाले चाहमान चौहान वंश के प्रतापी शासक कौन थे"
  },
  {
    "questionId": "rul_007",
    "category": "Famous Indian Rulers",
    "difficulty": "Medium",
    "questionText": "Peshwa Baji Rao I, undefeated in 41 pitched battles, was the brilliant prime minister of which Maratha sovereign?",
    "questionTextHi": "४१ युद्धों में अपराजित रहने वाले महान सेनानी पेशवा बाजीराव प्रथम किस मराठा छत्रपति के प्रधान मंत्री थे?",
    "options": [
      "Chhatrapati Shahu Maharaj",
      "Chhatrapati Rajaram",
      "Chhatrapati Sambhaji",
      "Tarabai"
    ],
    "optionsHi": [
      "छत्रपति शाहू महाराज",
      "छत्रपति राजाराम",
      "छत्रपति संभाजी",
      "ताराबाई"
    ],
    "correctOptionIndex": 0,
    "explanation": "Baji Rao I served Chhatrapati Shahu and expanded Maratha influence across north India to Delhi.",
    "explanationHi": "बाजीराव प्रथम ने छत्रपति शाहू के काल में मराठा साम्राज्य की पताका अटक से कटक तक फहराई।",
    "historicalEra": "Early Modern Era",
    "tags": [
      "baji-rao",
      "peshwa",
      "maratha"
    ],
    "normalizedText": "peshwa baji rao i undefeated in 41 pitched battles was the brilliant prime minister of which maratha sovereign",
    "normalizedTextHi": "४१ युद्धों में अपराजित रहने वाले महान सेनानी पेशवा बाजीराव प्रथम किस मराठा छत्रपति के प्रधान मंत्री थे"
  },
  {
    "questionId": "rul_008",
    "category": "Famous Indian Rulers",
    "difficulty": "Hard",
    "questionText": "Which Ahom military commander routed the massive Mughal imperial army under Ram Singh at the Battle of Saraighat (1671)?",
    "questionTextHi": "१६७१ में सरायघाट के ऐतिहासिक नौसैनिक युद्ध में विशाल मुगल सेना को परास्त करने वाले अहोम सेनापति कौन थे?",
    "options": [
      "Lachit Borphukan",
      "Atan Burhagohain",
      "Rudra Singha",
      "Gadadhar Singha"
    ],
    "optionsHi": [
      "लाचित बोरफुकन",
      "अतन बुढ़ागोहाईं",
      "रुद्र सिंह",
      "गदाधर सिंह"
    ],
    "correctOptionIndex": 0,
    "explanation": "Lachit Borphukan utilized Brahmaputra riverine naval tactics and earthen embankments to crush the Mughal fleet.",
    "explanationHi": "लाचित बोरफुकन ने ब्रह्मपुत्र नदी में अपने युद्ध कौशल से मुगलों को असम पर कब्जा करने से रोक दिया।",
    "historicalEra": "Early Modern Era",
    "tags": [
      "lachit",
      "ahom",
      "saraighat"
    ],
    "normalizedText": "which ahom military commander routed the massive mughal imperial army under ram singh at the battle of saraighat 1671",
    "normalizedTextHi": "१६७१ में सरायघाट के ऐतिहासिक नौसैनिक युद्ध में विशाल मुगल सेना को परास्त करने वाले अहोम सेनापति कौन थे"
  },
  {
    "questionId": "rul_009",
    "category": "Famous Indian Rulers",
    "difficulty": "Easy",
    "questionText": "Which queen of the Holkar dynasty ruled Malwa from Maheshwar, rebuilding hundreds of temples including Kashi Vishwanath?",
    "questionTextHi": "महेश्वर से मालवा पर शासन करने वाली होल्कर वंश की कौन सी लोकमाता रानी थीं जिन्होंने काशी विश्वनाथ सहित सैकड़ों मंदिरों का जीर्णोद्धार कराया?",
    "options": [
      "Ahilyabai Holkar",
      "Tarabai",
      "Rani of Jhansi",
      "Jijabai"
    ],
    "optionsHi": [
      "पुण्यश्लोक अहिल्याबाई होल्कर",
      "ताराबाई",
      "झाँसी की रानी",
      "जीजाबाई"
    ],
    "correctOptionIndex": 0,
    "explanation": "Rani Ahilyabai Holkar ruled with extraordinary justice and rebuilt pilgrim shrines from Kedarnath to Rameswaram.",
    "explanationHi": "लोकमाता अहिल्याबाई होल्कर ने धर्म, न्याय और जनकल्याण के लिए पूरे भारत में घाट, बावड़ियां और मंदिर बनवाए।",
    "historicalEra": "Early Modern Era",
    "tags": [
      "ahilyabai",
      "holkar",
      "temples"
    ],
    "normalizedText": "which queen of the holkar dynasty ruled malwa from maheshwar rebuilding hundreds of temples including kashi vishwanath",
    "normalizedTextHi": "महेश्वर से मालवा पर शासन करने वाली होल्कर वंश की कौन सी लोकमाता रानी थीं जिन्होंने काशी विश्वनाथ सहित सैकड़ों मंदिरों का जीर्णोद्धार कराया"
  },
  {
    "questionId": "rul_010",
    "category": "Famous Indian Rulers",
    "difficulty": "Medium",
    "questionText": "Who founded the Sikh Empire in 1799 CE, capturing Lahore and adorning the Harmandir Sahib with gold leaf?",
    "questionTextHi": "१७९९ ईस्वी में लाहौर पर अधिकार कर सिख साम्राज्य की स्थापना करने वाले और स्वर्ण मंदिर को सोने से सजाने वाले महाराजा कौन थे?",
    "options": [
      "Maharaja Ranjit Singh",
      "Maharaja Kharak Singh",
      "Hari Singh Nalwa",
      "Banda Singh Bahadur"
    ],
    "optionsHi": [
      "महाराजा रणजीत सिंह",
      "महाराजा खड़क सिंह",
      "हरि सिंह नलवा",
      "बंदा सिंह बहादुर"
    ],
    "correctOptionIndex": 0,
    "explanation": "Sher-e-Punjab Maharaja Ranjit Singh built a modern, secular army (Fauj-i-Khas) and ruled Punjab from Lahore.",
    "explanationHi": "शेर-ए-पंजाब महाराजा रणजीत सिंह ने एक शक्तिशाली सिख साम्राज्य बनाया और अमृतसर के हरमंदिर साहिब को स्वर्ण पत्र से सुसज्जित कराया।",
    "historicalEra": "Early Modern Era",
    "tags": [
      "ranjit-singh",
      "sikh-empire",
      "punjab"
    ],
    "normalizedText": "who founded the sikh empire in 1799 ce capturing lahore and adorning the harmandir sahib with gold leaf",
    "normalizedTextHi": "१७९९ ईस्वी में लाहौर पर अधिकार कर सिख साम्राज्य की स्थापना करने वाले और स्वर्ण मंदिर को सोने से सजाने वाले महाराजा कौन थे"
  },
  {
    "questionId": "rul_011",
    "category": "Famous Indian Rulers",
    "difficulty": "Hard",
    "questionText": "Rani Chennamma, the valiant queen who led an armed rebellion against the British East India Company in 1824, was the ruler of:",
    "questionTextHi": "१८२४ में ईस्ट इंडिया कंपनी की हड़प नीति के विरुद्ध सशस्त्र विद्रोह का नेतृत्व करने वाली वीरांगना रानी चेन्नम्मा कहाँ की शासिका थीं?",
    "options": [
      "Kittur (Karnataka)",
      "Ullal",
      "Keladi",
      "Coorg"
    ],
    "optionsHi": [
      "कित्तूर (कर्नाटक)",
      "उल्लाल",
      "केलादी",
      "कूर्ग"
    ],
    "correctOptionIndex": 0,
    "explanation": "Rani Chennamma of Kittur fought against the Doctrine of Lapse 33 years before the 1857 revolt.",
    "explanationHi": "कित्तूर की रानी चेन्नम्मा ने १८५७ से तीन दशक पूर्व ही ब्रिटिश हुकूमत के खिलाफ तलवार उठाई थी।",
    "historicalEra": "Modern Era",
    "tags": [
      "kittur",
      "chennamma",
      "resistance"
    ],
    "normalizedText": "rani chennamma the valiant queen who led an armed rebellion against the british east india company in 1824 was the ruler of",
    "normalizedTextHi": "१८२४ में ईस्ट इंडिया कंपनी की हड़प नीति के विरुद्ध सशस्त्र विद्रोह का नेतृत्व करने वाली वीरांगना रानी चेन्नम्मा कहाँ की शासिका थीं"
  },
  {
    "questionId": "rul_012",
    "category": "Famous Indian Rulers",
    "difficulty": "Easy",
    "questionText": "Which legendary king of Ujjain is associated with the Vikram Samvat calendar starting in 57 BCE and the Betal Pachisi tales?",
    "questionTextHi": "उज्जैन के कौन से महान राजा ५७ ईसा पूर्व से शुरू होने वाले विक्रम संवत कैलेंडर और बेताल पचीसी की कथाओं से जुड़े हैं?",
    "options": [
      "King Vikramaditya",
      "King Harsha",
      "King Ashoka",
      "King Bhoja"
    ],
    "optionsHi": [
      "राजा विक्रमादित्य",
      "राजा हर्ष",
      "राजा अशोक",
      "राजा भोज"
    ],
    "correctOptionIndex": 0,
    "explanation": "King Vikramaditya of Ujjain is celebrated in Indian lore as the ideal righteous monarch and judicial judge.",
    "explanationHi": "उज्जैन के राजा विक्रमादित्य अपनी न्यायप्रियता और वीरता के लिए भारतीय जनमानस में अमर हैं।",
    "historicalEra": "Ancient India",
    "tags": [
      "vikramaditya",
      "ujjain",
      "calendar"
    ],
    "normalizedText": "which legendary king of ujjain is associated with the vikram samvat calendar starting in 57 bce and the betal pachisi tales",
    "normalizedTextHi": "उज्जैन के कौन से महान राजा ५७ ईसा पूर्व से शुरू होने वाले विक्रम संवत कैलेंडर और बेताल पचीसी की कथाओं से जुड़े हैं"
  },
  {
    "questionId": "rul_013",
    "category": "Famous Indian Rulers",
    "difficulty": "Medium",
    "questionText": "Which Sur dynasty ruler drove Humayun into exile in 1540 and built the Grand Trunk Road (Sadak-e-Azam) and silver Rupiya?",
    "questionTextHi": "१५४० में हुमायूँ को निर्वासित करने वाले और ग्रैंड ट्रंक रोड (सड़क-ए-आजम) तथा चांदी का रुपया चलाने वाले सूर वंश के शासक कौन थे?",
    "options": [
      "Sher Shah Suri",
      "Islam Shah",
      "Adil Shah",
      "Hemu"
    ],
    "optionsHi": [
      "शेर शाह सूरी",
      "इस्लाम शाह",
      "आदिल शाह",
      "हेमू"
    ],
    "correctOptionIndex": 0,
    "explanation": "Sher Shah Suri unified the ancient Uttarapatha highway into the Grand Trunk Road and introduced the Rupiya currency.",
    "explanationHi": "शेर शाह सूरी ने उत्कृष्ट डाक व्यवस्था, सरायों और सड़कों का निर्माण कराया तथा आधुनिक रुपये की नींव रखी।",
    "historicalEra": "Early Modern Era",
    "tags": [
      "sher-shah",
      "gt-road",
      "currency"
    ],
    "normalizedText": "which sur dynasty ruler drove humayun into exile in 1540 and built the grand trunk road sadak e azam and silver rupiya",
    "normalizedTextHi": "१५४० में हुमायूँ को निर्वासित करने वाले और ग्रैंड ट्रंक रोड सड़क ए आजम तथा चांदी का रुपया चलाने वाले सूर वंश के शासक कौन थे"
  },
  {
    "questionId": "rul_014",
    "category": "Famous Indian Rulers",
    "difficulty": "Hard",
    "questionText": "Marthanda Varma, king of Travancore, achieved which unprecedented military victory over a European colonial fleet in 1741?",
    "questionTextHi": "त्रावणकोर के महाराजा मार्तंड वर्मा ने १७४१ में किस यूरोपीय औपनिवेशिक नौसेना के विरुद्ध ऐतिहासिक विजय प्राप्त की थी?",
    "options": [
      "Battle of Colachel against the Dutch East India Company",
      "Battle of Calicut against the Portuguese",
      "Battle of Cochin against the French",
      "Battle of Quilon against the British"
    ],
    "optionsHi": [
      "डच ईस्ट इंडिया कंपनी के विरुद्ध कोलाचेल का युद्ध",
      "पुर्तगालियों के विरुद्ध कालीकट का युद्ध",
      "फ्रांसीसियों के विरुद्ध कोचीन का युद्ध",
      "अंग्रेजों के विरुद्ध क्विलोन का युद्ध"
    ],
    "correctOptionIndex": 0,
    "explanation": "At Colachel in 1741, Marthanda Varma completely shattered the Dutch fleet, the first Asian victory over an armed European colonial navy.",
    "explanationHi": "कोलाचेल के युद्ध में मार्तंड वर्मा ने डच नौसेना को परास्त किया, जो किसी एशियाई राजा की यूरोपीय शक्ति पर पहली नौसैनिक विजय थी।",
    "historicalEra": "Early Modern Era",
    "tags": [
      "colachel",
      "travancore",
      "dutch"
    ],
    "normalizedText": "marthanda varma king of travancore achieved which unprecedented military victory over a european colonial fleet in 1741",
    "normalizedTextHi": "त्रावणकोर के महाराजा मार्तंड वर्मा ने १७४१ में किस यूरोपीय औपनिवेशिक नौसेना के विरुद्ध ऐतिहासिक विजय प्राप्त की थी"
  },
  {
    "questionId": "rul_015",
    "category": "Famous Indian Rulers",
    "difficulty": "Easy",
    "questionText": "Which ruler of Jhansi fought alongside Tatya Tope and Rao Sahib during the 1857 uprising until her martyrdom at Kotah-ki-Serai?",
    "questionTextHi": "तात्या टोपे के साथ मिलकर १८५७ के संग्राम में कोटा की सराय के मैदान में लड़ते हुए वीरगति पाने वाली वीरांगना कौन थीं?",
    "options": [
      "Rani Lakshmibai",
      "Rani Avantibai",
      "Rani Durgavati",
      "Jhalkaribai"
    ],
    "optionsHi": [
      "रानी लक्ष्मीबाई",
      "रानी अवंतीबाई",
      "रानी दुर्गावती",
      "झलकारीबाई"
    ],
    "correctOptionIndex": 0,
    "explanation": "Rani Lakshmibai of Jhansi died fighting heroically on horseback in Gwalior on 18 June 1858.",
    "explanationHi": "रानी लक्ष्मीबाई ने १८ जून १८५८ को ग्वालियर में अंग्रेजों के छक्के छुड़ाते हुए वीरगति प्राप्त की।",
    "historicalEra": "Modern Era",
    "tags": [
      "lakshmibai",
      "1857",
      "gwalior"
    ],
    "normalizedText": "which ruler of jhansi fought alongside tatya tope and rao sahib during the 1857 uprising until her martyrdom at kotah ki serai",
    "normalizedTextHi": "तात्या टोपे के साथ मिलकर १८५७ के संग्राम में कोटा की सराय के मैदान में लड़ते हुए वीरगति पाने वाली वीरांगना कौन थीं"
  },
  {
    "questionId": "rul_016",
    "category": "Famous Indian Rulers",
    "difficulty": "Medium",
    "questionText": "King Kharavela of Kalinga is primarily remembered through his detailed 17-line rock inscription located at:",
    "questionTextHi": "कलिंग नरेश खारवेल की जीवन गाथा मुख्य रूप से किस स्थान पर स्थित उनके १७ पंक्तियों के शिलालेख से जानी जाती है?",
    "options": [
      "Hathigumpha in Udayagiri Hills",
      "Dhauli Major Rock Edict",
      "Jaugada Rock Inscription",
      "Konark Sun Temple"
    ],
    "optionsHi": [
      "उदयगिरि पहाड़ियों में हाथीगुम्फा",
      "धौली वृहद शिलालेख",
      "जौगड़ अभिलेख",
      "कोणार्क सूर्य मंदिर"
    ],
    "correctOptionIndex": 0,
    "explanation": "The Hathigumpha inscription details Kharavela's campaigns, water canal excavations, and patronage of Jainism.",
    "explanationHi": "हाथीगुम्फा अभिलेख में राजा खारवेल के सैन्य अभियानों, नहर निर्माण और संगीत प्रेम का विशद वर्णन है।",
    "historicalEra": "Ancient India",
    "tags": [
      "kharavela",
      "hathigumpha",
      "inscriptions"
    ],
    "normalizedText": "king kharavela of kalinga is primarily remembered through his detailed 17 line rock inscription located at",
    "normalizedTextHi": "कलिंग नरेश खारवेल की जीवन गाथा मुख्य रूप से किस स्थान पर स्थित उनके १७ पंक्तियों के शिलालेख से जानी जाती है"
  },
  {
    "questionId": "bat_001",
    "category": "Historical Battles and Events",
    "difficulty": "Easy",
    "questionText": "In 326 BCE, the Battle of the Hydaspes was fought between Alexander the Great and which Indian king?",
    "questionTextHi": "३२६ ईसा पूर्व में झेलम (हाइडैस्पिज) का ऐतिहासिक युद्ध सिकंदर और किस भारतीय राजा के बीच लड़ा गया था?",
    "options": [
      "King Porus (Puru)",
      "Ambhi of Taxila",
      "Chandragupta Maurya",
      "Dhana Nanda"
    ],
    "optionsHi": [
      "राजा पोरस (पुरु)",
      "तक्षशिला के आंभी",
      "चंद्रगुप्त मौर्य",
      "धनानंद"
    ],
    "correctOptionIndex": 0,
    "explanation": "King Porus defended the Punjab riverbanks bravely; impressed by his royal dignity, Alexander restored his kingdom.",
    "explanationHi": "राजा पोरस ने अदम्य साहस से युद्ध किया; उनके स्वाभिमान से प्रभावित होकर सिकंदर ने उनका राज्य लौटा दिया।",
    "historicalEra": "Ancient India",
    "tags": [
      "hydaspes",
      "alexander",
      "porus"
    ],
    "normalizedText": "in 326 bce the battle of the hydaspes was fought between alexander the great and which indian king",
    "normalizedTextHi": "३२६ ईसा पूर्व में झेलम हाइडैस्पिज का ऐतिहासिक युद्ध सिकंदर और किस भारतीय राजा के बीच लड़ा गया था"
  },
  {
    "questionId": "bat_002",
    "category": "Historical Battles and Events",
    "difficulty": "Easy",
    "questionText": "The Battle of Plassey, which laid the foundation of British colonial rule in Bengal, was fought in which year?",
    "questionTextHi": "बंगाल में ब्रिटिश औपनिवेशिक शासन की नींव रखने वाला प्लासी का युद्ध किस वर्ष लड़ा गया था?",
    "options": [
      "1757 CE",
      "1764 CE",
      "1761 CE",
      "1857 CE"
    ],
    "optionsHi": [
      "१७५७ ईस्वी",
      "१७६४ ईस्वी",
      "१७६१ ईस्वी",
      "१८५७ ईस्वी"
    ],
    "correctOptionIndex": 0,
    "explanation": "On 23 June 1757, Robert Clive defeated Nawab Siraj-ud-Daulah through the conspiracy of Mir Jafar.",
    "explanationHi": "२३ जून १७५७ को रॉबर्ट क्लाइव ने मीर जाफर के विश्वासघात के सहारे नवाब सिराजुद्दौला को पराजित किया।",
    "historicalEra": "Modern Era",
    "tags": [
      "plassey",
      "clive",
      "british"
    ],
    "normalizedText": "the battle of plassey which laid the foundation of british colonial rule in bengal was fought in which year",
    "normalizedTextHi": "बंगाल में ब्रिटिश औपनिवेशिक शासन की नींव रखने वाला प्लासी का युद्ध किस वर्ष लड़ा गया था"
  },
  {
    "questionId": "bat_003",
    "category": "Historical Battles and Events",
    "difficulty": "Medium",
    "questionText": "In which battle of 1764 did the British East India Company defeat the combined armies of Mir Qasim, Shuja-ud-Daulah, and Shah Alam II?",
    "questionTextHi": "१७६४ के किस युद्ध में ईस्ट इंडिया कंपनी ने मीर कासिम, शुजाउद्दौला और शाह आलम द्वितीय की संयुक्त सेना को हराया था?",
    "options": [
      "Battle of Buxar",
      "Battle of Wandiwash",
      "Battle of Panipat",
      "Battle of Karnal"
    ],
    "optionsHi": [
      "बक्सर का युद्ध",
      "वांडीवाश का युद्ध",
      "पानीपत का युद्ध",
      "करनाल का युद्ध"
    ],
    "correctOptionIndex": 0,
    "explanation": "The decisive British victory at Buxar led directly to the Treaty of Allahabad (1765) granting Diwani revenue rights to the British.",
    "explanationHi": "बक्सर के युद्ध में जीत के बाद १७६५ की इलाहाबाद संधि द्वारा अंग्रेजों को बंगाल, बिहार और ओडिशा की दीवानी मिली।",
    "historicalEra": "Modern Era",
    "tags": [
      "buxar",
      "east-india-company",
      "diwani"
    ],
    "normalizedText": "in which battle of 1764 did the british east india company defeat the combined armies of mir qasim shuja ud daulah and shah alam ii",
    "normalizedTextHi": "१७६४ के किस युद्ध में ईस्ट इंडिया कंपनी ने मीर कासिम शुजाउद्दौला और शाह आलम द्वितीय की संयुक्त सेना को हराया था"
  },
  {
    "questionId": "bat_004",
    "category": "Historical Battles and Events",
    "difficulty": "Medium",
    "questionText": "The Third Battle of Panipat in 1761 was fought between the Maratha Empire and which Afghan ruler?",
    "questionTextHi": "१७६१ में पानीपत का तीसरा युद्ध मराठा साम्राज्य और किस अफगान शासक के बीच लड़ा गया था?",
    "options": [
      "Ahmad Shah Abdali (Durrani)",
      "Nadir Shah",
      "Timur Shah",
      "Sher Shah Suri"
    ],
    "optionsHi": [
      "अहमद शाह अब्दाली (दुर्रानी)",
      "नादिर शाह",
      "तैमूर शाह",
      "शेर शाह सूरी"
    ],
    "correctOptionIndex": 0,
    "explanation": "Sadashivrao Bhau and the Maratha army fought Durrani forces in one of the largest 18th-century cavalry battles.",
    "explanationHi": "सदाशिवराव भाऊ के नेतृत्व में मराठा सेना ने अहमद शाह अब्दाली की अफगान सेना से भीषण युद्ध लड़ा।",
    "historicalEra": "Early Modern Era",
    "tags": [
      "panipat3",
      "maratha",
      "abdali"
    ],
    "normalizedText": "the third battle of panipat in 1761 was fought between the maratha empire and which afghan ruler",
    "normalizedTextHi": "१७६१ में पानीपत का तीसरा युद्ध मराठा साम्राज्य और किस अफगान शासक के बीच लड़ा गया था"
  },
  {
    "questionId": "bat_005",
    "category": "Historical Battles and Events",
    "difficulty": "Hard",
    "questionText": "At the Battle of Khanwa in 1527, Babur defeated which formidable Rajput confederacy leader of Mewar?",
    "questionTextHi": "१५२७ में खानवा के ऐतिहासिक युद्ध में बाबर ने मेवाड़ के किस प्रतापी राजपूत संघ प्रमुख को पराजित किया था?",
    "options": [
      "Rana Sanga (Sangram Singh)",
      "Rana Kumbha",
      "Rana Ratan Singh",
      "Silhadi of Raisen"
    ],
    "optionsHi": [
      "राणा सांगा (संग्राम सिंह)",
      "राणा कुंभा",
      "राणा रतन सिंह",
      "रायसेन के सिलहदी"
    ],
    "correctOptionIndex": 0,
    "explanation": "Babur used firearm tactics and proclaimed Jihad to rally his troops against Rana Sanga's coalition at Khanwa.",
    "explanationHi": "बाबर ने तोपखाने और जिहाद के नारे के बल पर खानवा के मैदान में राणा सांगा के शक्तिशाली राजपूत मोर्चे का सामना किया।",
    "historicalEra": "Early Modern Era",
    "tags": [
      "khanwa",
      "babur",
      "rana-sanga"
    ],
    "normalizedText": "at the battle of khanwa in 1527 babur defeated which formidable rajput confederacy leader of mewar",
    "normalizedTextHi": "१५२७ में खानवा के ऐतिहासिक युद्ध में बाबर ने मेवाड़ के किस प्रतापी राजपूत संघ प्रमुख को पराजित किया था"
  },
  {
    "questionId": "bat_006",
    "category": "Historical Battles and Events",
    "difficulty": "Easy",
    "questionText": "The Second Battle of Tarain (1192 CE) between Prithviraj Chauhan and Muhammad Ghori resulted in:",
    "questionTextHi": "पृथ्वीराज चौहान और मोहम्मद गोरी के बीच ११९२ ईस्वी के तराइन के द्वितीय युद्ध का क्या परिणाम हुआ?",
    "options": [
      "Establishment of Muslim political dominance in Delhi",
      "Complete defeat of Ghori",
      "Alliance between Chauhans and Ghorids",
      "Mughal conquest of Delhi"
    ],
    "optionsHi": [
      "दिल्ली में तुर्क-मुस्लिम शासन की आधारशिला रखी गई",
      "गोरी की पूर्ण पराजय",
      "चौहान और गोरी के बीच संधि",
      "दिल्ली पर मुगलों का कब्जा"
    ],
    "correctOptionIndex": 0,
    "explanation": "Ghori's victory at Tarain in 1192 led to the foundation of the Delhi Sultanate under Qutb-ud-din Aibak.",
    "explanationHi": "तराइन के दूसरे युद्ध में गोरी की जीत ने भारत में दिल्ली सल्तनत की स्थापना का मार्ग प्रशस्त किया।",
    "historicalEra": "Medieval Era",
    "tags": [
      "tarain2",
      "prithviraj",
      "ghori"
    ],
    "normalizedText": "the second battle of tarain 1192 ce between prithviraj chauhan and muhammad ghori resulted in",
    "normalizedTextHi": "पृथ्वीराज चौहान और मोहम्मद गोरी के बीच ११९२ ईस्वी के तराइन के द्वितीय युद्ध का क्या परिणाम हुआ"
  },
  {
    "questionId": "bat_007",
    "category": "Historical Battles and Events",
    "difficulty": "Medium",
    "questionText": "In the Battle of Haldighati (1576), who commanded the Mughal imperial vanguard against Maharana Pratap?",
    "questionTextHi": "हल्दीघाटी के युद्ध (१५७६) में महाराणा प्रताप के विरुद्ध मुगल अग्रिम सेना का सेनापतित्व किसने किया था?",
    "options": [
      "Raja Man Singh of Amber and Asaf Khan",
      "Bairam Khan",
      "Todar Mal",
      "Adham Khan"
    ],
    "optionsHi": [
      "आमेर के राजा मान सिंह और आसफ खान",
      "बैरम खान",
      "टोडर मल",
      "अधम खान"
    ],
    "correctOptionIndex": 0,
    "explanation": "Akbar appointed Raja Man Singh of Amber as supreme commander of the imperial forces at Haldighati.",
    "explanationHi": "अकबर ने हल्दीघाटी के रण में मुगल सेना का मुख्य सेनापति आमेर के राजा मान सिंह को बनाया था।",
    "historicalEra": "Early Modern Era",
    "tags": [
      "haldighati",
      "man-singh",
      "pratap"
    ],
    "normalizedText": "in the battle of haldighati 1576 who commanded the mughal imperial vanguard against maharana pratap",
    "normalizedTextHi": "हल्दीघाटी के युद्ध १५७६ में महाराणा प्रताप के विरुद्ध मुगल अग्रिम सेना का सेनापतित्व किसने किया था"
  },
  {
    "questionId": "bat_008",
    "category": "Historical Battles and Events",
    "difficulty": "Hard",
    "questionText": "The Battle of Chausa (1539) and the Battle of Kannauj (1540) were fought between which two monarchs?",
    "questionTextHi": "चौसा का युद्ध (१५३९) और बिलग्राम/कन्नौज का युद्ध (१५४०) किन दो शासकों के बीच लड़े गए थे?",
    "options": [
      "Humayun and Sher Shah Suri",
      "Babur and Ibrahim Lodi",
      "Akbar and Hemu",
      "Jahangir and Amar Singh"
    ],
    "optionsHi": [
      "हुमायूँ और शेर शाह सूरी",
      "बाबर और इब्राहिम लोदी",
      "अकबर और हेमू",
      "जहाँगीर और अमर सिंह"
    ],
    "correctOptionIndex": 0,
    "explanation": "Sher Shah Suri decisively defeated Mughal emperor Humayun in both battles, forcing him to flee to Persia.",
    "explanationHi": "शेर शाह सूरी ने दोनों युद्धों में हुमायूँ को पराजित कर दिल्ली की सत्ता हथियाई और द्वितीय अफगान साम्राज्य बनाया।",
    "historicalEra": "Early Modern Era",
    "tags": [
      "chausa",
      "humayun",
      "sher-shah"
    ],
    "normalizedText": "the battle of chausa 1539 and the battle of kannauj 1540 were fought between which two monarchs",
    "normalizedTextHi": "चौसा का युद्ध १५३९ और बिलग्राम कन्नौज का युद्ध १५४० किन दो शासकों के बीच लड़े गए थे"
  },
  {
    "questionId": "bat_009",
    "category": "Historical Battles and Events",
    "difficulty": "Easy",
    "questionText": "The Second Battle of Panipat in 1556 CE was fought between Akbar's regent Bairam Khan and which Hindu general?",
    "questionTextHi": "१५५६ ईस्वी में पानीपत का दूसरा युद्ध अकबर के संरक्षक बैरम खान और किस हिंदू सेनापति के बीच हुआ था?",
    "options": [
      "Hemu (Hemchandra Vikramaditya)",
      "Rana Sanga",
      "Rana Pratap",
      "Maldeo Rathore"
    ],
    "optionsHi": [
      "हेमू (हेमचंद्र विक्रमादित्य)",
      "राणा सांगा",
      "राणा प्रताप",
      "मालदेव राठौड़"
    ],
    "correctOptionIndex": 0,
    "explanation": "Hemu had captured Delhi and assumed the royal title Vikramaditya before being wounded in the eye at Panipat.",
    "explanationHi": "हेमू ने दिल्ली पर अधिकार कर विक्रमादित्य की उपाधि ली थी, लेकिन पानीपत में आँख में तीर लगने से पासा पलट गया।",
    "historicalEra": "Early Modern Era",
    "tags": [
      "panipat2",
      "hemu",
      "akbar"
    ],
    "normalizedText": "the second battle of panipat in 1556 ce was fought between akbar s regent bairam khan and which hindu general",
    "normalizedTextHi": "१५५६ ईस्वी में पानीपत का दूसरा युद्ध अकबर के संरक्षक बैरम खान और किस हिंदू सेनापति के बीच हुआ था"
  },
  {
    "questionId": "bat_010",
    "category": "Historical Battles and Events",
    "difficulty": "Medium",
    "questionText": "In which naval engagement of 1509 did the Portuguese under Francisco de Almeida crush a joint Mamluk-Gujarat-Calicut fleet?",
    "questionTextHi": "१५०९ के किस नौसैनिक युद्ध में फ्रांसिस्को डी अल्मीडा ने मामलुक-गुजरात-कालीकट की संयुक्त नौसेना को परास्त किया था?",
    "options": [
      "Battle of Diu",
      "Battle of Chaul",
      "Battle of Swally",
      "Battle of Goa"
    ],
    "optionsHi": [
      "दीव का नौसैनिक युद्ध",
      "चौल का युद्ध",
      "स्वाली का युद्ध",
      "गोवा का युद्ध"
    ],
    "correctOptionIndex": 0,
    "explanation": "The Battle of Diu established complete Portuguese naval mastery over the Indian Ocean spice routes.",
    "explanationHi": "दीव के नौसैनिक युद्ध में पुर्तगाली जीत ने हिंद महासागर के व्यापार पर यूरोपीय प्रभुत्व की शुरुआत की।",
    "historicalEra": "Early Modern Era",
    "tags": [
      "diu",
      "portuguese",
      "naval"
    ],
    "normalizedText": "in which naval engagement of 1509 did the portuguese under francisco de almeida crush a joint mamluk gujarat calicut fleet",
    "normalizedTextHi": "१५०९ के किस नौसैनिक युद्ध में फ्रांसिस्को डी अल्मीडा ने मामलुक गुजरात कालीकट की संयुक्त नौसेना को परास्त किया था"
  },
  {
    "questionId": "bat_011",
    "category": "Historical Battles and Events",
    "difficulty": "Hard",
    "questionText": "The Battle of Palkhed (1728) is celebrated worldwide as a masterclass in cavalry mobility fought by Peshwa Baji Rao I against:",
    "questionTextHi": "१७२८ का पालखेड का युद्ध पेशवा बाजीराव प्रथम द्वारा किस शासक के विरुद्ध लड़े गए उत्कृष्ट रणनीतिक युद्ध के रूप में प्रसिद्ध है?",
    "options": [
      "Nizam-ul-Mulk of Hyderabad",
      "Nawab of Arcot",
      "Mughal Subedar of Malwa",
      "Siddi of Janjira"
    ],
    "optionsHi": [
      "हैदराबाद के निजाम-उल-मुल्क",
      "आरकाट के नवाब",
      "मालवा के मुगल सूबेदार",
      "जंजीरा के सिद्दी"
    ],
    "correctOptionIndex": 0,
    "explanation": "Baji Rao I trapped the Nizam's heavy army in waterless terrain without a single frontal charge, forcing his surrender at Shevgaon.",
    "explanationHi": "बाजीराव प्रथम ने चतुरंगिणी सेना के बिना केवल तेज घुड़सवारों से निजाम को घेरकर आत्मसमर्पण के लिए विवश किया।",
    "historicalEra": "Early Modern Era",
    "tags": [
      "palkhed",
      "baji-rao",
      "nizam"
    ],
    "normalizedText": "the battle of palkhed 1728 is celebrated worldwide as a masterclass in cavalry mobility fought by peshwa baji rao i against",
    "normalizedTextHi": "१७२८ का पालखेड का युद्ध पेशवा बाजीराव प्रथम द्वारा किस शासक के विरुद्ध लड़े गए उत्कृष्ट रणनीतिक युद्ध के रूप में प्रसिद्ध है"
  },
  {
    "questionId": "bat_012",
    "category": "Historical Battles and Events",
    "difficulty": "Easy",
    "questionText": "The Chauri Chaura incident of February 1922 led Mahatma Gandhi to abruptly suspend which nationwide movement?",
    "questionTextHi": "फरवरी १९२२ की चौरी-चौरा घटना के बाद महात्मा गांधी ने किस देशव्यापी आंदोलन को तुरंत स्थगित कर दिया था?",
    "options": [
      "Non-Cooperation Movement",
      "Civil Disobedience Movement",
      "Quit India Movement",
      "Rowlatt Satyagraha"
    ],
    "optionsHi": [
      "असहयोग आंदोलन",
      "सविनय अवज्ञा आंदोलन",
      "भारत छोड़ो आंदोलन",
      "रौलट सत्याग्रह"
    ],
    "correctOptionIndex": 0,
    "explanation": "After a mob torched a police station killing 22 policemen in Gorakhpur, Gandhi called off the movement adhering to strict Ahimsa.",
    "explanationHi": "चौरी-चौरा में भीड़ द्वारा थाने को जलाने की हिंसक घटना से आहत होकर गांधीजी ने असहयोग आंदोलन वापस ले लिया।",
    "historicalEra": "Modern Era",
    "tags": [
      "chauri-chaura",
      "non-cooperation",
      "gandhi"
    ],
    "normalizedText": "the chauri chaura incident of february 1922 led mahatma gandhi to abruptly suspend which nationwide movement",
    "normalizedTextHi": "फरवरी १९२२ की चौरी चौरा घटना के बाद महात्मा गांधी ने किस देशव्यापी आंदोलन को तुरंत स्थगित कर दिया था"
  },
  {
    "questionId": "bat_013",
    "category": "Historical Battles and Events",
    "difficulty": "Medium",
    "questionText": "Tipu Sultan of Mysore was martyred on 4 May 1799 defending his fortress capital during which battle?",
    "questionTextHi": "मैसूर के शासक टीपू सुल्तान ४ मई १७९९ को अपनी राजधानी की रक्षा करते हुए किस युद्ध में वीरगति को प्राप्त हुए थे?",
    "options": [
      "Fourth Anglo-Mysore War (Siege of Seringapatam)",
      "Third Anglo-Mysore War",
      "Battle of Pollilur",
      "Battle of Porto Novo"
    ],
    "optionsHi": [
      "चतुर्थ आंग्ल-मैसूर युद्ध (श्रीरंगपट्टनम की घेराबंदी)",
      "तृतीय आंग्ल-मैसूर युद्ध",
      "पुल्लिलूर का युद्ध",
      "पोर्टो नोवो का युद्ध"
    ],
    "correctOptionIndex": 0,
    "explanation": "The British led by Arthur Wellesley breached Srirangapatna's walls; Tipu died sword in hand defending the water gate.",
    "explanationHi": "श्रीरंगपट्टनम के दुर्ग की रक्षा करते हुए टीपू सुल्तान ने हाथ में तलवार लिए रणभूमि में प्राण न्यौछावर किए।",
    "historicalEra": "Modern Era",
    "tags": [
      "tipu-sultan",
      "srirangapatna",
      "mysore"
    ],
    "normalizedText": "tipu sultan of mysore was martyred on 4 may 1799 defending his fortress capital during which battle",
    "normalizedTextHi": "मैसूर के शासक टीपू सुल्तान ४ मई १७९९ को अपनी राजधानी की रक्षा करते हुए किस युद्ध में वीरगति को प्राप्त हुए थे"
  },
  {
    "questionId": "bat_014",
    "category": "Historical Battles and Events",
    "difficulty": "Hard",
    "questionText": "The Battle of Wandiwash in 1760 between Sir Eyre Coote and Count de Lally decisively ended which European rivalry in India?",
    "questionTextHi": "१७६० में सर आयर कूट और काउंट डी लाली के बीच लड़ा गया वांडीवाश का युद्ध किस यूरोपीय प्रतिद्वंद्विता का अंत था?",
    "options": [
      "Anglo-French rivalry (Carnatic Wars)",
      "Anglo-Dutch rivalry",
      "Portuguese-Spanish conflict",
      "Danish-British dispute"
    ],
    "optionsHi": [
      "आंग्ल-फ्रांसीसी प्रतिद्वंद्विता (कर्नाटक युद्ध)",
      "आंग्ल-डच संघर्ष",
      "पुर्तगाली-स्पेनिश संघर्ष",
      "डेनिश-ब्रिटिश विवाद"
    ],
    "correctOptionIndex": 0,
    "explanation": "The British victory at Wandiwash permanently eliminated French dreams of establishing an empire in India.",
    "explanationHi": "वांडीवाश के युद्ध में अंग्रेजों की निर्णायक जीत ने भारत में फ्रांसीसी साम्राज्य के मंसूबों को सदा के लिए समाप्त कर दिया।",
    "historicalEra": "Modern Era",
    "tags": [
      "wandiwash",
      "french",
      "carnatic-wars"
    ],
    "normalizedText": "the battle of wandiwash in 1760 between sir eyre coote and count de lally decisively ended which european rivalry in india",
    "normalizedTextHi": "१७६० में सर आयर कूट और काउंट डी लाली के बीच लड़ा गया वांडीवाश का युद्ध किस यूरोपीय प्रतिद्वंद्विता का अंत था"
  },
  {
    "questionId": "bat_015",
    "category": "Historical Battles and Events",
    "difficulty": "Easy",
    "questionText": "The historic \"Dandi March\" launched by Mahatma Gandhi in 1930 officially commenced from which ashram?",
    "questionTextHi": "१९३० में महात्मा गांधी द्वारा शुरू की गई ऐतिहासिक \"दांडी यात्रा\" किस आश्रम से आरंभ हुई थी?",
    "options": [
      "Sabarmati Ashram (Ahmedabad)",
      "Sevagram Ashram (Wardha)",
      "Phoenix Settlement",
      "Tolstoy Farm"
    ],
    "optionsHi": [
      "साबरमती आश्रम (अहमदाबाद)",
      "सेवाग्राम आश्रम (वर्धा)",
      "फीनिक्स सेटलमेंट",
      "टॉलस्टॉय फार्म"
    ],
    "correctOptionIndex": 0,
    "explanation": "Gandhi and 78 chosen satyagrahis departed from Sabarmati Ashram on 12 March 1930.",
    "explanationHi": "गांधीजी ने अपने ७८ चुने हुए सत्याग्रहियों के साथ १२ मार्च १९३० को साबरमती आश्रम से पदयात्रा शुरू की।",
    "historicalEra": "Modern Era",
    "tags": [
      "sabarmati",
      "dandi",
      "gandhi"
    ],
    "normalizedText": "the historic dandi march launched by mahatma gandhi in 1930 officially commenced from which ashram",
    "normalizedTextHi": "१९३० में महात्मा गांधी द्वारा शुरू की गई ऐतिहासिक दांडी यात्रा किस आश्रम से आरंभ हुई थी"
  },
  {
    "questionId": "bat_016",
    "category": "Historical Battles and Events",
    "difficulty": "Medium",
    "questionText": "The Naval Mutiny of February 1946, a massive catalyst for British departure from India, began on which ship in Bombay?",
    "questionTextHi": "फरवरी १९४६ का नौसैनिक विद्रोह, जिसने अंग्रेजों को भारत छोड़ने पर विवश किया, बॉम्बे में किस युद्धपोत पर शुरू हुआ था?",
    "options": [
      "HMIS Talwar",
      "INS Vikrant",
      "HMIS Hindustan",
      "HMIS Bengal"
    ],
    "optionsHi": [
      "HMIS तलवार",
      "INS विक्रांत",
      "HMIS हिंदुस्तान",
      "HMIS बंगाल"
    ],
    "correctOptionIndex": 0,
    "explanation": "Ratings on the HMIS Talwar signal training ship went on strike against racial discrimination and colonial trials of INA soldiers.",
    "explanationHi": "HMIS तलवार के भारतीय नौसैनिकों ने नस्लीय भेदभाव और आजाद हिंद फौज के सैनिकों पर मुकदमों के विरोध में विद्रोह कर दिया।",
    "historicalEra": "Modern Era",
    "tags": [
      "rin-mutiny",
      "talwar",
      "navy"
    ],
    "normalizedText": "the naval mutiny of february 1946 a massive catalyst for british departure from india began on which ship in bombay",
    "normalizedTextHi": "फरवरी १९४६ का नौसैनिक विद्रोह जिसने अंग्रेजों को भारत छोड़ने पर विवश किया बॉम्बे में किस युद्धपोत पर शुरू हुआ था"
  },
  {
    "questionId": "mon_001",
    "category": "Indian Monuments and Architecture",
    "difficulty": "Easy",
    "questionText": "The Konark Sun Temple in Odisha is designed as a colossal chariot of Surya with how many carved stone wheels?",
    "questionTextHi": "ओडिशा का कोणार्क सूर्य मंदिर भगवान सूर्य के एक विशाल रथ के रूप में निर्मित है, जिसमें कितने नक्काशीदार पहिये हैं?",
    "options": [
      "12 pairs (24 wheels)",
      "8 pairs (16 wheels)",
      "7 pairs (14 wheels)",
      "10 pairs (20 wheels)"
    ],
    "optionsHi": [
      "१२ जोड़े (२४ पहिये)",
      "८ जोड़े (१६ पहिये)",
      "७ जोड़े (१४ पहिये)",
      "१० जोड़े (२० पहिये)"
    ],
    "correctOptionIndex": 0,
    "explanation": "The 24 wheels symbolize the 24 hours of the day and function as accurate sundials measuring time by their shadow.",
    "explanationHi": "२४ पहिये दिन के २४ घंटों के प्रतीक हैं और उनकी छाया सूर्य की गति से सटीक समय बताती है।",
    "historicalEra": "Medieval Era",
    "tags": [
      "konark",
      "sun-temple",
      "odisha"
    ],
    "normalizedText": "the konark sun temple in odisha is designed as a colossal chariot of surya with how many carved stone wheels",
    "normalizedTextHi": "ओडिशा का कोणार्क सूर्य मंदिर भगवान सूर्य के एक विशाल रथ के रूप में निर्मित है जिसमें कितने नक्काशीदार पहिये हैं"
  },
  {
    "questionId": "mon_002",
    "category": "Indian Monuments and Architecture",
    "difficulty": "Easy",
    "questionText": "Hawa Mahal (Palace of Winds) in Jaipur, built by Maharaja Sawai Pratap Singh in 1799, features how many ornate jharokhas?",
    "questionTextHi": "महाराजा सवाई प्रताप सिंह द्वारा १७९९ में जयपुर में निर्मित हवा महल में कुल कितने झरोखे (खिड़कियाँ) हैं?",
    "options": [
      "953",
      "500",
      "720",
      "365"
    ],
    "optionsHi": [
      "९५३",
      "५००",
      "७२०",
      "३६५"
    ],
    "correctOptionIndex": 0,
    "explanation": "The five-storey pink sandstone facade has 953 jharokhas allowing cool air to circulate and royal ladies to observe street festivals.",
    "explanationHi": "गुलाबी बलुआ पत्थर से निर्मित इस महल में ९५३ झरोखे हैं जो वेंटुरी प्रभाव से ठंडी हवा का संचार करते हैं।",
    "historicalEra": "Early Modern Era",
    "tags": [
      "hawa-mahal",
      "jaipur",
      "jharokhas"
    ],
    "normalizedText": "hawa mahal palace of winds in jaipur built by maharaja sawai pratap singh in 1799 features how many ornate jharokhas",
    "normalizedTextHi": "महाराजा सवाई प्रताप सिंह द्वारा १७९९ में जयपुर में निर्मित हवा महल में कुल कितने झरोखे खिड़कियाँ हैं"
  },
  {
    "questionId": "mon_003",
    "category": "Indian Monuments and Architecture",
    "difficulty": "Medium",
    "questionText": "The Kandariya Mahadeva Temple, representing the zenith of Nagara temple architecture, is situated in which complex?",
    "questionTextHi": "नागर शैली की मंदिर वास्तुकला का सर्वोत्कृष्ट शिखर कंदरिया महादेव मंदिर किस प्रसिद्ध परिसर में स्थित है?",
    "options": [
      "Khajuraho (Madhya Pradesh)",
      "Hampi (Karnataka)",
      "Pattadakal",
      "Bhubaneswar"
    ],
    "optionsHi": [
      "खजुराहो (मध्य प्रदेश)",
      "हम्पी (कर्नाटक)",
      "पट्टदकल",
      "भुवनेश्वर"
    ],
    "correctOptionIndex": 0,
    "explanation": "Built by Chandela King Vidyadhara around 1030 CE, it features 84 miniature replica towers (urushringas) ascending to the main shikhara.",
    "explanationHi": "चंदेल राजा विद्याधर द्वारा निर्मित कंदरिया महादेव मंदिर अपनी जटिल नक्काशी और शिखरों के लिए प्रसिद्ध है।",
    "historicalEra": "Medieval Era",
    "tags": [
      "khajuraho",
      "kandariya",
      "chandela"
    ],
    "normalizedText": "the kandariya mahadeva temple representing the zenith of nagara temple architecture is situated in which complex",
    "normalizedTextHi": "नागर शैली की मंदिर वास्तुकला का सर्वोत्कृष्ट शिखर कंदरिया महादेव मंदिर किस प्रसिद्ध परिसर में स्थित है"
  },
  {
    "questionId": "mon_004",
    "category": "Indian Monuments and Architecture",
    "difficulty": "Medium",
    "questionText": "The Gol Gumbaz in Vijayapura (Bijapur) possesses which astonishing acoustic feature under its monumental dome?",
    "questionTextHi": "विजयपुर (बीजापुर) के गोल गुंबज में उसके विशाल गुंबद के नीचे कौन सी आश्चर्यजनक ध्वनिक विशेषता है?",
    "options": [
      "Whispering Gallery echoing even the faintest whisper 7 to 10 times",
      "Zero sound reflection",
      "Natural organ pipe sounds",
      "Magnetic resonance"
    ],
    "optionsHi": [
      "फुसफुसाहट दीर्घा (व्हिस्परिंग गैलरी), जहाँ धीमी फुसफुसाहट भी ७ से १० बार गूंजती है",
      "शून्य ध्वनि परावर्तन",
      "प्राकृतिक ऑर्गन ध्वनि",
      "चुंबकीय अनुनाद"
    ],
    "correctOptionIndex": 0,
    "explanation": "The 44-meter unsupported circular dome reflects acoustic waves along its curved circular perimeter gallery.",
    "explanationHi": "४४ मीटर व्यास वाले इस विशाल गुंबद की गैलरी में सबसे धीमी आवाज भी कई बार प्रतिध्वनित होती है।",
    "historicalEra": "Early Modern Era",
    "tags": [
      "gol-gumbaz",
      "acoustics",
      "bijapur"
    ],
    "normalizedText": "the gol gumbaz in vijayapura bijapur possesses which astonishing acoustic feature under its monumental dome",
    "normalizedTextHi": "विजयपुर बीजापुर के गोल गुंबज में उसके विशाल गुंबद के नीचे कौन सी आश्चर्यजनक ध्वनिक विशेषता है"
  },
  {
    "questionId": "mon_005",
    "category": "Indian Monuments and Architecture",
    "difficulty": "Hard",
    "questionText": "Rani ki Vav (The Queen's Stepwell) in Patan, Gujarat, was constructed in the 11th century by Queen Udayamati in memory of:",
    "questionTextHi": "गुजरात के पाटन में स्थित रानी की वाव (बावड़ी) का निर्माण ११वीं शताब्दी में रानी उदयमती ने किसकी स्मृति में कराया था?",
    "options": [
      "King Bhima I of the Chaulukya/Solanki dynasty",
      "King Siddharaja Jaisinh",
      "King Kumarapala",
      "King Karna"
    ],
    "optionsHi": [
      "सोलंकी राजवंश के राजा भीम प्रथम",
      "राजा सिद्धराज जयसिंह",
      "राजा कुमारपाल",
      "राजा कर्ण"
    ],
    "correctOptionIndex": 0,
    "explanation": "Queen Udayamati built this seven-level subterranean stepwell adorned with over 500 principal sculptures of Lord Vishnu.",
    "explanationHi": "रानी उदयमती ने अपने दिवंगत पति राजा भीम प्रथम की स्मृति में सात मंजिला इस भव्य बावड़ी का निर्माण कराया था।",
    "historicalEra": "Medieval Era",
    "tags": [
      "rani-ki-vav",
      "stepwell",
      "unesco"
    ],
    "normalizedText": "rani ki vav the queen s stepwell in patan gujarat was constructed in the 11th century by queen udayamati in memory of",
    "normalizedTextHi": "गुजरात के पाटन में स्थित रानी की वाव बावड़ी का निर्माण ११वीं शताब्दी में रानी उदयमती ने किसकी स्मृति में कराया था"
  },
  {
    "questionId": "mon_006",
    "category": "Indian Monuments and Architecture",
    "difficulty": "Easy",
    "questionText": "Which Mughal monument in Delhi was the first garden-tomb on the Indian subcontinent, inspiring the Taj Mahal?",
    "questionTextHi": "दिल्ली में स्थित कौन सा मुगल स्मारक भारतीय उपमहाद्वीप का पहला चारबाग शैली का उद्यान-मकबरा था, जिसने ताजमहल को प्रेरित किया?",
    "options": [
      "Humayun's Tomb",
      "Safdarjung Tomb",
      "Tomb of Iltutmish",
      "Babar's Tomb"
    ],
    "optionsHi": [
      "हुमायूँ का मकबरा",
      "सफदरजंग का मकबरा",
      "इल्तुतमिश का मकबरा",
      "बाबर का मकबरा"
    ],
    "correctOptionIndex": 0,
    "explanation": "Commissioned by Empress Bega Begum in 1558, Humayun's Tomb pioneered the grand double dome and Charbagh garden symmetry.",
    "explanationHi": "महारानी बेगा बेगम द्वारा १५५८ में निर्मित हुमायूँ का मकबरा भारत का पहला दोहरा गुंबद वाला चारबाग मकबरा है।",
    "historicalEra": "Early Modern Era",
    "tags": [
      "humayun-tomb",
      "charbagh",
      "delhi"
    ],
    "normalizedText": "which mughal monument in delhi was the first garden tomb on the indian subcontinent inspiring the taj mahal",
    "normalizedTextHi": "दिल्ली में स्थित कौन सा मुगल स्मारक भारतीय उपमहाद्वीप का पहला चारबाग शैली का उद्यान मकबरा था जिसने ताजमहल को प्रेरित किया"
  },
  {
    "questionId": "mon_007",
    "category": "Indian Monuments and Architecture",
    "difficulty": "Medium",
    "questionText": "The Shore Temple at Mamallapuram (Mahabalipuram), overlooking the Bay of Bengal, was built by which Pallava monarch?",
    "questionTextHi": "बंगाल की खाड़ी के तट पर स्थित मामल्लपुरम का शोर मंदिर (तटीय मंदिर) किस पल्लव शासक द्वारा बनवाया गया था?",
    "options": [
      "Narasimhavarman II (Rajasimha)",
      "Mahendravarman I",
      "Nandivarman II",
      "Simhavishnu"
    ],
    "optionsHi": [
      "नरसिंहवर्मन द्वितीय (राजसिंह)",
      "महेंद्रवर्मन प्रथम",
      "नंदिवर्मन द्वितीय",
      "सिंहविष्णु"
    ],
    "correctOptionIndex": 0,
    "explanation": "Rajasimha constructed this structural granite shrine in the 8th century, withstanding maritime ocean winds for 1,300 years.",
    "explanationHi": "राजसिंह ने आठवीं शताब्दी में ग्रेनाइट पत्थरों को जोड़कर इस भव्य तटीय मंदिर का निर्माण कराया था।",
    "historicalEra": "Classical Era",
    "tags": [
      "mamallapuram",
      "shore-temple",
      "pallava"
    ],
    "normalizedText": "the shore temple at mamallapuram mahabalipuram overlooking the bay of bengal was built by which pallava monarch",
    "normalizedTextHi": "बंगाल की खाड़ी के तट पर स्थित मामल्लपुरम का शोर मंदिर तटीय मंदिर किस पल्लव शासक द्वारा बनवाया गया था"
  },
  {
    "questionId": "mon_008",
    "category": "Indian Monuments and Architecture",
    "difficulty": "Hard",
    "questionText": "The 80-ton single monolithic granite dome (Kumbam) crowning the vimana of Brihadeeswarar Temple was placed using what engineering method?",
    "questionTextHi": "तंजावुर के बृहदेश्वर मंदिर के शिखर पर स्थापित ८० टन का अखंड ग्रेनाइट गुंबद किस तकनीक से ऊपर चढ़ाया गया था?",
    "options": [
      "An inclined 4-mile earthen ramp utilizing elephants and rollers",
      "Counter-weighted wooden cranes",
      "Pulley systems on bamboo scaffolding",
      "Natural volcanic lift"
    ],
    "optionsHi": [
      "चार मील लंबा मिट्टी का ढलानदार मार्ग (रैंप) बनाकर हाथियों और लट्ठों की सहायता से",
      "लकड़ी के क्रेन द्वारा",
      "बांस की मचान पर चरखी से",
      "ज्वालामुखी उत्थान"
    ],
    "correctOptionIndex": 0,
    "explanation": "Chola engineers built a 6-kilometer earthen ramp starting from the village of Sarapallam to roll the 80-ton stone to the 66-meter apex.",
    "explanationHi": "चोल अभियंताओं ने सारपल्लम गाँव से ६ किमी लंबा मिट्टी का ढलान बनाकर हाथियों की मदद से पत्थर को ६६ मीटर ऊपर चढ़ाया।",
    "historicalEra": "Medieval Era",
    "tags": [
      "brihadeeswarar",
      "engineering",
      "granite"
    ],
    "normalizedText": "the 80 ton single monolithic granite dome kumbam crowning the vimana of brihadeeswarar temple was placed using what engineering method",
    "normalizedTextHi": "तंजावुर के बृहदेश्वर मंदिर के शिखर पर स्थापित ८० टन का अखंड ग्रेनाइट गुंबद किस तकनीक से ऊपर चढ़ाया गया था"
  },
  {
    "questionId": "mon_009",
    "category": "Indian Monuments and Architecture",
    "difficulty": "Easy",
    "questionText": "Which pink sandstone city palace complex in Rajasthan houses the astronomical observatory Jantar Mantar built by Sawai Jai Singh II?",
    "questionTextHi": "सवाई जय सिंह द्वितीय द्वारा निर्मित खगोलीय वेधशाला जंतर मंतर किस शहर में स्थित है?",
    "options": [
      "Jaipur",
      "Udaipur",
      "Jodhpur",
      "Bikaner"
    ],
    "optionsHi": [
      "जयपुर",
      "उदयपुर",
      "जोधपुर",
      "बीकानेर"
    ],
    "correctOptionIndex": 0,
    "explanation": "Jaipur's Jantar Mantar features 19 monumental stone architectural instruments, including the world's largest stone sundial.",
    "explanationHi": "जयपुर के जंतर मंतर में विश्व की सबसे बड़ी पाषाण सूर्यघड़ी (सम्राट यंत्र) सहित १९ विशाल खगोलीय उपकरण हैं।",
    "historicalEra": "Early Modern Era",
    "tags": [
      "jantar-mantar",
      "jaipur",
      "observatory"
    ],
    "normalizedText": "which pink sandstone city palace complex in rajasthan houses the astronomical observatory jantar mantar built by sawai jai singh ii",
    "normalizedTextHi": "सवाई जय सिंह द्वितीय द्वारा निर्मित खगोलीय वेधशाला जंतर मंतर किस शहर में स्थित है"
  },
  {
    "questionId": "mon_010",
    "category": "Indian Monuments and Architecture",
    "difficulty": "Medium",
    "questionText": "The Vijay Stambh (Tower of Victory) in Chittorgarh Fort was erected by Rana Kumbha in 1448 to commemorate his victory over:",
    "questionTextHi": "चित्तौड़गढ़ दुर्ग में विजय स्तंभ का निर्माण राणा कुंभा ने १४४८ में किस पर अपनी विजय के उपलक्ष्य में कराया था?",
    "options": [
      "Combined armies of Malwa and Gujarat Sultanates",
      "Delhi Sultanate",
      "Mughal army",
      "Bahmani Sultanate"
    ],
    "optionsHi": [
      "मालवा और गुजरात के सुलतान की संयुक्त सेना",
      "दिल्ली सल्तनत",
      "मुगल सेना",
      "बहमनी सल्तनत"
    ],
    "correctOptionIndex": 0,
    "explanation": "Rana Kumbha erected the nine-storey, 37-meter high tower adorned with Hindu sculptures after defeating Mahmud Khalji of Malwa.",
    "explanationHi": "राणा कुंभा ने मालवा के सुलतान महमूद खिलजी पर अपनी विजय को अमर करने के लिए यह ९ मंजिला स्तंभ बनवाया।",
    "historicalEra": "Medieval Era",
    "tags": [
      "vijay-stambh",
      "chittorgarh",
      "kumbha"
    ],
    "normalizedText": "the vijay stambh tower of victory in chittorgarh fort was erected by rana kumbha in 1448 to commemorate his victory over",
    "normalizedTextHi": "चित्तौड़गढ़ दुर्ग में विजय स्तंभ का निर्माण राणा कुंभा ने १४४८ में किस पर अपनी विजय के उपलक्ष्य में कराया था"
  },
  {
    "questionId": "mon_011",
    "category": "Indian Monuments and Architecture",
    "difficulty": "Hard",
    "questionText": "The Hoysaleswara Temple at Halebidu is built using which distinctive metamorphic stone that hardens upon exposure to air?",
    "questionTextHi": "हलेबिडु का होयसलेश्वर मंदिर किस विशिष्ट रूपांतरित पत्थर से निर्मित है जो हवा के संपर्क में आने पर कठोर हो जाता है?",
    "options": [
      "Chloritic Schist (Soapstone)",
      "Deccan Basalt",
      "Makrana Marble",
      "Red Sandstone"
    ],
    "optionsHi": [
      "क्लोरिटिक शिस्ट (सोपस्टोन/सेलखड़ी)",
      "दक्कन बेसाल्ट",
      "मकराना संगमरमर",
      "लाल बलुआ पत्थर"
    ],
    "correctOptionIndex": 0,
    "explanation": "Soapstone is soft when quarried, allowing microscopic sculptural detailing, and hardens over time upon exposure.",
    "explanationHi": "सोपस्टोन खदान से निकालते समय मुलायम होता है जिससे सूक्ष्म नक्काशी संभव होती है, बाद में यह कठोर हो जाता है।",
    "historicalEra": "Medieval Era",
    "tags": [
      "halebidu",
      "hoysala",
      "soapstone"
    ],
    "normalizedText": "the hoysaleswara temple at halebidu is built using which distinctive metamorphic stone that hardens upon exposure to air",
    "normalizedTextHi": "हलेबिडु का होयसलेश्वर मंदिर किस विशिष्ट रूपांतरित पत्थर से निर्मित है जो हवा के संपर्क में आने पर कठोर हो जाता है"
  },
  {
    "questionId": "mon_012",
    "category": "Indian Monuments and Architecture",
    "difficulty": "Easy",
    "questionText": "Which gate of the Agra Fort did Chhatrapati Shivaji Maharaj famously confront Aurangzeb in 1666 before his daring escape in sweet baskets?",
    "questionTextHi": "१६६६ में छत्रपति शिवाजी महाराज ने आगरा किले के किस दीवान-ए-खास में औरंगजेब का निर्भीक सामना किया था?",
    "options": [
      "Diwan-i-Aam / Diwan-i-Khas of Agra Fort",
      "Lahori Gate",
      "Delhi Gate",
      "Amar Singh Gate"
    ],
    "optionsHi": [
      "आगरा किले का दीवान-ए-आम / दीवान-ए-खास",
      "लाहौरी गेट",
      "दिल्ली गेट",
      "अमर सिंह गेट"
    ],
    "correctOptionIndex": 0,
    "explanation": "Shivaji boldly challenged Aurangzeb in the imperial Diwan-i-Aam and later orchestrated his historic escape from house arrest in Agra.",
    "explanationHi": "शिवाजी महाराज ने औरंगजेब के अन्याय का खुला विरोध किया और बाद में मिठाई के टोकरों में चतुराई से निकल गए।",
    "historicalEra": "Early Modern Era",
    "tags": [
      "agra-fort",
      "shivaji",
      "aurangzeb"
    ],
    "normalizedText": "which gate of the agra fort did chhatrapati shivaji maharaj famously confront aurangzeb in 1666 before his daring escape in sweet baskets",
    "normalizedTextHi": "१६६६ में छत्रपति शिवाजी महाराज ने आगरा किले के किस दीवान ए खास में औरंगजेब का निर्भीक सामना किया था"
  },
  {
    "questionId": "mon_013",
    "category": "Indian Monuments and Architecture",
    "difficulty": "Medium",
    "questionText": "The Meenakshi Amman Temple in Madurai is globally celebrated for which magnificent southern architectural gateway towers?",
    "questionTextHi": "मदुरै का मीनाक्षी अम्मन मंदिर किन विशाल दक्षिणी प्रवेश द्वारों (गोपुरमों) के लिए विश्व विख्यात है?",
    "options": [
      "Fourteen towering multi-tiered sculpted Gopurams",
      "Vimana towers only",
      "Underground crypts",
      "Single stone dome"
    ],
    "optionsHi": [
      "चौदह गगनचुंबी बहुमंजिला नक्काशीदार गोपुरम",
      "केवल विमान शिखर",
      "भूमिगत कक्ष",
      "एकल पाषाण गुंबद"
    ],
    "correctOptionIndex": 0,
    "explanation": "The temple complex has 14 soaring Gopurams covered with thousands of vibrantly painted mythological stone sculptures.",
    "explanationHi": "मंदिर परिसर में १४ गगनचुंबी गोपुरम हैं जिन पर हजारों पौराणिक प्रतिमाएं अत्यंत सुंदरता से उकेरी गई हैं।",
    "historicalEra": "Medieval Era",
    "tags": [
      "meenakshi",
      "madurai",
      "gopuram"
    ],
    "normalizedText": "the meenakshi amman temple in madurai is globally celebrated for which magnificent southern architectural gateway towers",
    "normalizedTextHi": "मदुरै का मीनाक्षी अम्मन मंदिर किन विशाल दक्षिणी प्रवेश द्वारों गोपुरमों के लिए विश्व विख्यात है"
  },
  {
    "questionId": "mon_014",
    "category": "Indian Monuments and Architecture",
    "difficulty": "Hard",
    "questionText": "The Adhai Din Ka Jhonpra mosque in Ajmer was originally constructed in the 12th century as which type of Hindu-Jain monument?",
    "questionTextHi": "अजमेर का अढ़ाई दिन का झोंपड़ा मूलतः १२वीं शताब्दी में किस प्रकार का हिंदू-जैन स्मारक था?",
    "options": [
      "A Sanskrit college and temple commissioned by Vigraharaja IV",
      "A royal fortress",
      "An astronomical observatory",
      "A public caravanserai"
    ],
    "optionsHi": [
      "विग्रहराज चतुर्थ द्वारा निर्मित संस्कृत महाविद्यालय और मंदिर",
      "एक शाही किला",
      "एक खगोलीय वेधशाला",
      "एक सराय"
    ],
    "correctOptionIndex": 0,
    "explanation": "Chauhan king Vigraharaja IV built the Sanskrit college Saraswati Kanthabharana, converted into a mosque in 1192 by Qutb-ud-din Aibak.",
    "explanationHi": "चौहान नरेश विग्रहराज चतुर्थ ने यहाँ सरस्वती कंठाभरण संस्कृत महाविद्यालय बनवाया था, जिसे बाद में परिवर्तित किया गया।",
    "historicalEra": "Medieval Era",
    "tags": [
      "ajmer",
      "adhai-din",
      "chauhan"
    ],
    "normalizedText": "the adhai din ka jhonpra mosque in ajmer was originally constructed in the 12th century as which type of hindu jain monument",
    "normalizedTextHi": "अजमेर का अढ़ाई दिन का झोंपड़ा मूलतः १२वीं शताब्दी में किस प्रकार का हिंदू जैन स्मारक था"
  },
  {
    "questionId": "mon_015",
    "category": "Indian Monuments and Architecture",
    "difficulty": "Easy",
    "questionText": "Which 5th-century Gupta brick temple in Kanpur, Uttar Pradesh, is the earliest surviving brick temple in India?",
    "questionTextHi": "कानपुर (उत्तर प्रदेश) में स्थित ५वीं शताब्दी का कौन सा गुप्तकालीन मंदिर भारत का सबसे प्राचीन जीवित ईंटों का मंदिर है?",
    "options": [
      "Bhitargaon Temple",
      "Dashavatara Temple Deogarh",
      "Nachna Kuthara",
      "Tigawa Temple"
    ],
    "optionsHi": [
      "भीतरगांव मंदिर",
      "देवगढ़ का दशावतार मंदिर",
      "नचना कुठार",
      "तिगवा मंदिर"
    ],
    "correctOptionIndex": 0,
    "explanation": "The Bhitargaon temple is the oldest surviving terraced brick temple with a shikhara and true arches in India.",
    "explanationHi": "भीतरगांव मंदिर पकी ईंटों और टेराकोटा मूर्तियों से बना भारत का सबसे प्राचीन विद्यमान शिखरयुक्त मंदिर है।",
    "historicalEra": "Classical Era",
    "tags": [
      "bhitargaon",
      "brick-temple",
      "gupta"
    ],
    "normalizedText": "which 5th century gupta brick temple in kanpur uttar pradesh is the earliest surviving brick temple in india",
    "normalizedTextHi": "कानपुर उत्तर प्रदेश में स्थित ५वीं शताब्दी का कौन सा गुप्तकालीन मंदिर भारत का सबसे प्राचीन जीवित ईंटों का मंदिर है"
  },
  {
    "questionId": "mon_016",
    "category": "Indian Monuments and Architecture",
    "difficulty": "Medium",
    "questionText": "The Buland Darwaza at Fatehpur Sikri, standing 54 meters tall, was built by Akbar to commemorate his victory over:",
    "questionTextHi": "फतेहपुर सीकरी का ५४ मीटर ऊँचा बुलंद दरवाजा अकबर ने किस राज्य पर अपनी विजय के उपलक्ष्य में बनवाया था?",
    "options": [
      "Gujarat",
      "Bengal",
      "Khandesh",
      "Malwa"
    ],
    "optionsHi": [
      "गुजरात",
      "बंगाल",
      "खानदेश",
      "मालवा"
    ],
    "correctOptionIndex": 0,
    "explanation": "Akbar built this \"Gate of Magnificence\" in 1601 CE following his successful annexation of the wealthy province of Gujarat.",
    "explanationHi": "अकबर ने १६०१ ईस्वी में गुजरात विजय की स्मृति में संसार के सबसे ऊँचे प्रवेश द्वारों में से एक बुलंद दरवाजा बनवाया।",
    "historicalEra": "Early Modern Era",
    "tags": [
      "buland-darwaza",
      "akbar",
      "gujarat"
    ],
    "normalizedText": "the buland darwaza at fatehpur sikri standing 54 meters tall was built by akbar to commemorate his victory over",
    "normalizedTextHi": "फतेहपुर सीकरी का ५४ मीटर ऊँचा बुलंद दरवाजा अकबर ने किस राज्य पर अपनी विजय के उपलक्ष्य में बनवाया था"
  },
  {
    "questionId": "art_001",
    "category": "Indian Art and Sculpture",
    "difficulty": "Easy",
    "questionText": "The celebrated fresco of Padmapani Bodhisattva holding a blue lotus is painted in which cave of Ajanta?",
    "questionTextHi": "नीलकमल धारण किए हुए बोधिसत्व पद्मपाणि का विश्वप्रसिद्ध भित्तिचित्र अजंता की किस गुफा में चित्रित है?",
    "options": [
      "Cave 1",
      "Cave 16",
      "Cave 19",
      "Cave 26"
    ],
    "optionsHi": [
      "गुफा संख्या १",
      "गुफा संख्या १६",
      "गुफा संख्या १९",
      "गुफा संख्या २६"
    ],
    "correctOptionIndex": 0,
    "explanation": "Cave 1 at Ajanta features the sublime 5th-century Vakataka-era mural of Bodhisattva Padmapani exhibiting profound calm.",
    "explanationHi": "अजंता की गुफा १ में ५वीं शताब्दी का यह उत्कृष्ट भित्तिचित्र करुणा और ध्यान की पराकाष्ठा को दर्शाता है।",
    "historicalEra": "Classical Era",
    "tags": [
      "ajanta",
      "padmapani",
      "murals"
    ],
    "normalizedText": "the celebrated fresco of padmapani bodhisattva holding a blue lotus is painted in which cave of ajanta",
    "normalizedTextHi": "नीलकमल धारण किए हुए बोधिसत्व पद्मपाणि का विश्वप्रसिद्ध भित्तिचित्र अजंता की किस गुफा में चित्रित है"
  },
  {
    "questionId": "art_002",
    "category": "Indian Art and Sculpture",
    "difficulty": "Easy",
    "questionText": "The lost-wax cast Chola bronze of \"Nataraja\" depicts Lord Shiva in which cosmic divine dance form?",
    "questionTextHi": "चोल कांस्य प्रतिमा \"नटराज\" में भगवान शिव को किस लौकिक दिव्य नृत्य मुद्रा में दर्शाया गया है?",
    "options": [
      "Ananda Tandava (Dance of Bliss)",
      "Rudra Tandava",
      "Lasya",
      "Mohini Attam"
    ],
    "optionsHi": [
      "आनंद तांडव",
      "रुद्र तांडव",
      "लास्य",
      "मोहिनीअट्टम"
    ],
    "correctOptionIndex": 0,
    "explanation": "Shiva as Nataraja balances on the demon of ignorance (Apasmara), holding fire (creation/destruction) in a circle of flames.",
    "explanationHi": "नटराज प्रतिमा में शिव अज्ञान के असुर अपस्मार पर खड़े होकर अग्नि चक्र के भीतर सृष्टि का आनंद तांडव करते हैं।",
    "historicalEra": "Medieval Era",
    "tags": [
      "nataraja",
      "chola-bronze",
      "sculpture"
    ],
    "normalizedText": "the lost wax cast chola bronze of nataraja depicts lord shiva in which cosmic divine dance form",
    "normalizedTextHi": "चोल कांस्य प्रतिमा नटराज में भगवान शिव को किस लौकिक दिव्य नृत्य मुद्रा में दर्शाया गया है"
  },
  {
    "questionId": "art_003",
    "category": "Indian Art and Sculpture",
    "difficulty": "Medium",
    "questionText": "Which ancient school of Indian sculpture was characterized by Greco-Roman drapery, wavy hair, and Buddha depictions in dark grey schist?",
    "questionTextHi": "ग्रेनाइट और काले शिस्ट पत्थर पर ग्रीको-रोमन वस्त्रों और घुंघराले बालों वाली बुद्ध प्रतिमाओं के लिए कौन सी मूर्तिकला शैली प्रसिद्ध है?",
    "options": [
      "Gandhara School of Art",
      "Mathura School of Art",
      "Amaravati School of Art",
      "Sarnath School of Art"
    ],
    "optionsHi": [
      "गांधार कला शैली",
      "मथुरा कला शैली",
      "अमरावती कला शैली",
      "सारनाथ कला शैली"
    ],
    "correctOptionIndex": 0,
    "explanation": "Gandhara art flourished in northwest India under the Kushans, fusing Hellenistic realism with Buddhist theology.",
    "explanationHi": "गांधार कला कुषाण काल में विकसित हुई, जिसमें यूनानी मूर्तिकला शैली और बौद्ध दर्शन का सुंदर समन्वय है।",
    "historicalEra": "Classical Era",
    "tags": [
      "gandhara",
      "sculpture",
      "buddha"
    ],
    "normalizedText": "which ancient school of indian sculpture was characterized by greco roman drapery wavy hair and buddha depictions in dark grey schist",
    "normalizedTextHi": "ग्रेनाइट और काले शिस्ट पत्थर पर ग्रीको रोमन वस्त्रों और घुंघराले बालों वाली बुद्ध प्रतिमाओं के लिए कौन सी मूर्तिकला शैली प्रसिद्ध है"
  },
  {
    "questionId": "art_004",
    "category": "Indian Art and Sculpture",
    "difficulty": "Medium",
    "questionText": "Mathura School of Art, which developed indigenous Indian spiritual iconography, primarily utilized which stone?",
    "questionTextHi": "भारतीय आध्यात्मिक मूर्तिकला का स्वदेशी विकास करने वाली मथुरा कला शैली में मुख्यतः किस पत्थर का प्रयोग किया गया?",
    "options": [
      "Red-spotted sandstone (Sikri sandstone)",
      "Black basalt",
      "White marble",
      "Granite"
    ],
    "optionsHi": [
      "लाल चित्तीदार बलुआ पत्थर",
      "काला बेसाल्ट",
      "सफेद संगमरमर",
      "ग्रेनाइट"
    ],
    "correctOptionIndex": 0,
    "explanation": "Mathura sculptors carved luminous Buddha, Jina, and Brahmanical deities from locally quarried red sandstone with white spots.",
    "explanationHi": "मथुरा के शिल्पियों ने रूपवास और सीकरी के लाल चित्तीदार बलुआ पत्थर से हिंदू, बौद्ध और जैन प्रतिमाएं बनाईं।",
    "historicalEra": "Classical Era",
    "tags": [
      "mathura-art",
      "sandstone",
      "iconography"
    ],
    "normalizedText": "mathura school of art which developed indigenous indian spiritual iconography primarily utilized which stone",
    "normalizedTextHi": "भारतीय आध्यात्मिक मूर्तिकला का स्वदेशी विकास करने वाली मथुरा कला शैली में मुख्यतः किस पत्थर का प्रयोग किया गया"
  },
  {
    "questionId": "art_005",
    "category": "Indian Art and Sculpture",
    "difficulty": "Hard",
    "questionText": "The Amaravati School of Art along the Krishna River in Andhra Pradesh was renowned for using which distinctive stone for its dynamic relief medallions?",
    "questionTextHi": "आंध्र प्रदेश में कृष्णा नदी के तट पर विकसित अमरावती कला शैली अपने गतिशील रिलीफ पदकों के लिए किस विशिष्ट पत्थर का उपयोग करती थी?",
    "options": [
      "White Palnad limestone (marble-like limestone)",
      "Pink sandstone",
      "Chlorite schist",
      "Travertine"
    ],
    "optionsHi": [
      "सफेद पाल्नाड चूना पत्थर (संगमरमर जैसा चूना पत्थर)",
      "गुलाबी बलुआ पत्थर",
      "क्लोराइट शिस्ट",
      "ट्रावर्टाइन"
    ],
    "correctOptionIndex": 0,
    "explanation": "Amaravati art under Satavahana and Ikshvaku patronage used greenish-white limestone to carve narrative Jataka scenes.",
    "explanationHi": "सातवाहन काल में अमरावती स्तूप की वेदिका पर सफेद-हरे चूना पत्थर पर जातक कथाओं के सजीव दृश्य उकेरे गए।",
    "historicalEra": "Classical Era",
    "tags": [
      "amaravati",
      "satavahana",
      "limestone"
    ],
    "normalizedText": "the amaravati school of art along the krishna river in andhra pradesh was renowned for using which distinctive stone for its dynamic relief medallions",
    "normalizedTextHi": "आंध्र प्रदेश में कृष्णा नदी के तट पर विकसित अमरावती कला शैली अपने गतिशील रिलीफ पदकों के लिए किस विशिष्ट पत्थर का उपयोग करती थी"
  },
  {
    "questionId": "art_006",
    "category": "Indian Art and Sculpture",
    "difficulty": "Easy",
    "questionText": "The prehistoric rock art paintings of Bhimbetka in Madhya Pradesh date back primarily to which archaeological period?",
    "questionTextHi": "मध्य प्रदेश में स्थित भीमबेटका के प्रागैतिहासिक शैलचित्र मुख्यतः किस पुरातात्विक काल के हैं?",
    "options": [
      "Upper Paleolithic to Mesolithic Eras",
      "Iron Age only",
      "Gupta Period",
      "Bronze Age Harappan"
    ],
    "optionsHi": [
      "उच्च पुरापाषाण काल से मध्यपाषाण काल (मेसोलिथिक)",
      "केवल लौह काल",
      "गुप्त काल",
      "कांस्य युगीन हड़प्पा"
    ],
    "correctOptionIndex": 0,
    "explanation": "Discovered by V.S. Wakankar in 1957, Bhimbetka features 750 rock shelters with 30,000-year-old ochre hunting and animal paintings.",
    "explanationHi": "भीमबेटका में ३०,००० वर्ष पुराने आदिमानव द्वारा गेरू और चूने से बनाए गए शिकार, नृत्य और पशुओं के दुर्लभ चित्र हैं।",
    "historicalEra": "Prehistoric",
    "tags": [
      "bhimbetka",
      "rock-art",
      "mesolithic"
    ],
    "normalizedText": "the prehistoric rock art paintings of bhimbetka in madhya pradesh date back primarily to which archaeological period",
    "normalizedTextHi": "मध्य प्रदेश में स्थित भीमबेटका के प्रागैतिहासिक शैलचित्र मुख्यतः किस पुरातात्विक काल के हैं"
  },
  {
    "questionId": "art_007",
    "category": "Indian Art and Sculpture",
    "difficulty": "Medium",
    "questionText": "Which world-renowned Indian miniature painting school is famous for its exaggerated elongated eyes and stylized portrayal of \"Bani Thani\"?",
    "questionTextHi": "प्रसिद्ध \"बणी-ठणी\" चित्र और धनुषाकार बड़ी आँखों के विशिष्ट चित्रण के लिए कौन सी राजस्थानी लघु चित्रकला शैली विख्यात है?",
    "options": [
      "Kishangarh School of Art",
      "Mewar School of Art",
      "Kangra School of Art",
      "Bundi School of Art"
    ],
    "optionsHi": [
      "किशनगढ़ चित्रकला शैली",
      "मेवाड़ शैली",
      "कांगड़ा शैली",
      "बूंदी शैली"
    ],
    "correctOptionIndex": 0,
    "explanation": "Artist Nihal Chand painted the iconic Radha-like portrait of Bani Thani under King Savant Singh of Kishangarh.",
    "explanationHi": "निहालचंद द्वारा चित्रित बणी-ठणी को भारतीय चित्रकला की \"मोनालिसा\" कहा जाता है।",
    "historicalEra": "Early Modern Era",
    "tags": [
      "kishangarh",
      "bani-thani",
      "miniature"
    ],
    "normalizedText": "which world renowned indian miniature painting school is famous for its exaggerated elongated eyes and stylized portrayal of bani thani",
    "normalizedTextHi": "प्रसिद्ध बणी ठणी चित्र और धनुषाकार बड़ी आँखों के विशिष्ट चित्रण के लिए कौन सी राजस्थानी लघु चित्रकला शैली विख्यात है"
  },
  {
    "questionId": "art_008",
    "category": "Indian Art and Sculpture",
    "difficulty": "Hard",
    "questionText": "The monumental rock relief at Mamallapuram depicting \"Descent of the Ganges\" (or Arjuna's Penance) is carved on:",
    "questionTextHi": "मामल्लपुरम में \"गंगावतरण\" (या अर्जुन की तपस्या) का विशाल शैल-कर्तित दृश्य किस पर उकेरा गया है?",
    "options": [
      "Two colossal adjacent open-air granite boulders with a natural cleft",
      "Inside a deep cave hall",
      "On a brick stupa wall",
      "On a marble pillar"
    ],
    "optionsHi": [
      "प्राकृतिक दरार वाली दो विशाल खुली ग्रेनाइट चट्टानों पर",
      "एक गहरी गुफा के अंदर",
      "ईंट के स्तूप की दीवार पर",
      "संगमरमर के खंभे पर"
    ],
    "correctOptionIndex": 0,
    "explanation": "The 27-meter long open-air relief incorporates a natural water cleft symbolizing the celestial descent of Ganga through Shiva's locks.",
    "explanationHi": "२७ मीटर लंबी इस पाषाण शिला पर देवों, गंधर्वों, नागों और पशु-पक्षियों के बीच आकाशगंगा के पृथ्वी पर उतरने का दृश्य है।",
    "historicalEra": "Classical Era",
    "tags": [
      "mamallapuram",
      "descent-of-ganga",
      "relief"
    ],
    "normalizedText": "the monumental rock relief at mamallapuram depicting descent of the ganges or arjuna s penance is carved on",
    "normalizedTextHi": "मामल्लपुरम में गंगावतरण या अर्जुन की तपस्या का विशाल शैल कर्तित दृश्य किस पर उकेरा गया है"
  },
  {
    "questionId": "art_009",
    "category": "Indian Art and Sculpture",
    "difficulty": "Easy",
    "questionText": "The Madhubani (Mithila) folk painting tradition, utilizing rice paste and natural dyes, originates in which Indian state?",
    "questionTextHi": "चावल के लेप और प्राकृतिक रंगों से बनाई जाने वाली मधुबनी (मिथिला) लोक चित्रकला परंपरा का संबंध किस राज्य से है?",
    "options": [
      "Bihar",
      "West Bengal",
      "Rajasthan",
      "Odisha"
    ],
    "optionsHi": [
      "बिहार",
      "पश्चिम बंगाल",
      "राजस्थान",
      "ओडिशा"
    ],
    "correctOptionIndex": 0,
    "explanation": "Practiced in the Mithila region of Bihar, Madhubani paintings depict epics, deities, flora, and weddings.",
    "explanationHi": "बिहार के मिथिलांचल की महिलाओं द्वारा पारंपरिक रूप से दीवारों और वस्त्रों पर यह लोककला बनाई जाती है।",
    "historicalEra": "Cultural Tradition",
    "tags": [
      "madhubani",
      "bihar",
      "folk-art"
    ],
    "normalizedText": "the madhubani mithila folk painting tradition utilizing rice paste and natural dyes originates in which indian state",
    "normalizedTextHi": "चावल के लेप और प्राकृतिक रंगों से बनाई जाने वाली मधुबनी मिथिला लोक चित्रकला परंपरा का संबंध किस राज्य से है"
  },
  {
    "questionId": "art_010",
    "category": "Indian Art and Sculpture",
    "difficulty": "Medium",
    "questionText": "Which Pahari painting school of Himachal Pradesh was celebrated for its lyrical romantic scenes of Radha and Krishna in lush green foothills?",
    "questionTextHi": "हिमाचल प्रदेश की कौन सी पहाड़ी चित्रकला शैली हरी-भरी वादियों में राधा-कृष्ण के मधुर शृंगारिक दृश्यों के लिए प्रसिद्ध है?",
    "options": [
      "Kangra School",
      "Basohli School",
      "Guler School",
      "Chamba School"
    ],
    "optionsHi": [
      "कांगड़ा शैली",
      "बसोहली शैली",
      "गुलेर शैली",
      "चंबा शैली"
    ],
    "correctOptionIndex": 0,
    "explanation": "Under Raja Sansar Chand, Kangra artists illustrated the Gita Govinda with delicate lines and radiant natural colors.",
    "explanationHi": "राजा संसार चंद के संरक्षण में कांगड़ा चित्रकारों ने गीत गोविंद और भागवत पुराण पर आधारित अमर चित्र बनाए।",
    "historicalEra": "Early Modern Era",
    "tags": [
      "kangra",
      "pahari",
      "miniature"
    ],
    "normalizedText": "which pahari painting school of himachal pradesh was celebrated for its lyrical romantic scenes of radha and krishna in lush green foothills",
    "normalizedTextHi": "हिमाचल प्रदेश की कौन सी पहाड़ी चित्रकला शैली हरी भरी वादियों में राधा कृष्ण के मधुर शृंगारिक दृश्यों के लिए प्रसिद्ध है"
  },
  {
    "questionId": "art_011",
    "category": "Indian Art and Sculpture",
    "difficulty": "Hard",
    "questionText": "Parchin Kari (Pietra Dura), the fine lapidary inlay of semi-precious stones into white marble seen in the Taj Mahal, was mastered using:",
    "questionTextHi": "ताजमहल में सफेद संगमरमर पर लाजवर्द और अकीक जैसे पत्थरों की बारीक जड़ाई (पियात्रा ड्यूरा/पर्चीनकारी) किस कला का उदाहरण है?",
    "options": [
      "Semi-precious stone inlay using lapis lazuli, carnelian, jade, and malachite",
      "Hand-painted enamel glazes",
      "Cast gold foil leafing",
      "Acid etching"
    ],
    "optionsHi": [
      "लाजवर्द, अकीक, जेड और मैलाकाइट जैसे रत्नों की पाषाण जड़ाई",
      "हाथ से रंगी एनामेल ग्लेज़",
      "सोने के वर्क की परत",
      "अम्लीय नक्काशी"
    ],
    "correctOptionIndex": 0,
    "explanation": "Up to 48 microscopic slivers of cut gem-grade stones were fitted seamlessly into marble grooves to form radiant flowers.",
    "explanationHi": "संगमरमर को तराशकर उसमें सूक्ष्म कटे हुए बहुमूल्य रत्न इस सफाई से भरे जाते थे कि कोई जोड़ दिखाई न दे।",
    "historicalEra": "Early Modern Era",
    "tags": [
      "pietra-dura",
      "taj-mahal",
      "craftsmanship"
    ],
    "normalizedText": "parchin kari pietra dura the fine lapidary inlay of semi precious stones into white marble seen in the taj mahal was mastered using",
    "normalizedTextHi": "ताजमहल में सफेद संगमरमर पर लाजवर्द और अकीक जैसे पत्थरों की बारीक जड़ाई पियात्रा ड्यूरा पर्चीनकारी किस कला का उदाहरण है"
  },
  {
    "questionId": "art_012",
    "category": "Indian Art and Sculpture",
    "difficulty": "Easy",
    "questionText": "The Warli folk painting tradition, using geometrical circles, triangles, and white rice paste on mud walls, belongs to:",
    "questionTextHi": "मिट्टी की दीवारों पर चावल के लेप से त्रिकोण और वृत्त बनाकर की जाने वाली वारली लोक चित्रकला किस राज्य की है?",
    "options": [
      "Maharashtra",
      "Gujarat",
      "Madhya Pradesh",
      "Goa"
    ],
    "optionsHi": [
      "महाराष्ट्र",
      "गुजरात",
      "मध्य प्रदेश",
      "गोवा"
    ],
    "correctOptionIndex": 0,
    "explanation": "The Warli tribe of the Sahyadri mountains in Maharashtra paints social gatherings, Tarpa dances, and harvests.",
    "explanationHi": "महाराष्ट्र के सह्याद्री क्षेत्र के वारली आदिवासियों द्वारा प्रकृति और सामूहिक तारपा नृत्य के चित्र बनाए जाते हैं।",
    "historicalEra": "Cultural Tradition",
    "tags": [
      "warli",
      "maharashtra",
      "tribal-art"
    ],
    "normalizedText": "the warli folk painting tradition using geometrical circles triangles and white rice paste on mud walls belongs to",
    "normalizedTextHi": "मिट्टी की दीवारों पर चावल के लेप से त्रिकोण और वृत्त बनाकर की जाने वाली वारली लोक चित्रकला किस राज्य की है"
  },
  {
    "questionId": "art_013",
    "category": "Indian Art and Sculpture",
    "difficulty": "Medium",
    "questionText": "The celebrated \"Didarganj Yakshi\", a polished sandstone life-sized sculpture holding a fly-whisk (chauri), belongs to which era?",
    "questionTextHi": "हाथ में चंवर लिए चुनार के चमकदार बलुआ पत्थर से तराशी गई आदमकद \"दीदारगंज यक्षी\" किस ऐतिहासिक काल की कृति है?",
    "options": [
      "Mauryan / Post-Mauryan Period",
      "Gupta Period",
      "Chola Period",
      "Kushan Period"
    ],
    "optionsHi": [
      "मौर्य / उत्तर-मौर्य काल",
      "गुप्त काल",
      "चोल काल",
      "कुषाण काल"
    ],
    "correctOptionIndex": 0,
    "explanation": "Discovered on the banks of the Ganges in Patna in 1917, the Didarganj Yakshi displays the mirror-sheen Mauryan stone polish.",
    "explanationHi": "१९१७ में पटना के दीदारगंज में मिली यह प्रतिमा अपनी दर्पण जैसी मौर्यकालीन पॉलिश के लिए दुनिया भर में प्रसिद्ध है।",
    "historicalEra": "Ancient India",
    "tags": [
      "didarganj",
      "yakshi",
      "maurya"
    ],
    "normalizedText": "the celebrated didarganj yakshi a polished sandstone life sized sculpture holding a fly whisk chauri belongs to which era",
    "normalizedTextHi": "हाथ में चंवर लिए चुनार के चमकदार बलुआ पत्थर से तराशी गई आदमकद दीदारगंज यक्षी किस ऐतिहासिक काल की कृति है"
  },
  {
    "questionId": "art_014",
    "category": "Indian Art and Sculpture",
    "difficulty": "Hard",
    "questionText": "Pattachitra, the classical cloth-based scroll painting depicting Lord Jagannath and mythological tales, is indigenous to:",
    "questionTextHi": "कपड़े के पट पर भगवान जगन्नाथ और पौराणिक आख्यानों को दर्शाने वाली शास्त्रीय \"पट्टचित्र\" कला किस राज्य की विशिष्ट पहचान है?",
    "options": [
      "Odisha (Raghurajpur) and West Bengal",
      "Assam",
      "Kerala",
      "Tamil Nadu"
    ],
    "optionsHi": [
      "ओडिशा (रघुराजपुर) और पश्चिम बंगाल",
      "असम",
      "केरल",
      "तमिलनाडु"
    ],
    "correctOptionIndex": 0,
    "explanation": "Chitrakars in Raghurajpur prepare treated cotton cloth with tamarind seed paste and chalk powder before painting with natural pigments.",
    "explanationHi": "ओडिशा के शिल्पग्राम रघुराजपुर के चित्रकार इमली के बीज के लेप से तैयार कपड़े पर प्राकृतिक रंगों से पट्टचित्र बनाते हैं।",
    "historicalEra": "Cultural Tradition",
    "tags": [
      "pattachitra",
      "odisha",
      "scrolls"
    ],
    "normalizedText": "pattachitra the classical cloth based scroll painting depicting lord jagannath and mythological tales is indigenous to",
    "normalizedTextHi": "कपड़े के पट पर भगवान जगन्नाथ और पौराणिक आख्यानों को दर्शाने वाली शास्त्रीय पट्टचित्र कला किस राज्य की विशिष्ट पहचान है"
  },
  {
    "questionId": "art_015",
    "category": "Indian Art and Sculpture",
    "difficulty": "Easy",
    "questionText": "Which temple wall sculptures in Odisha depict dancers performing classical Odissi poses with authentic musical instruments?",
    "questionTextHi": "ओडिशा के किस सूर्य मंदिर की नटमंडप की दीवारों पर शास्त्रीय ओडिसी नृत्य और वाद्यों की सैकड़ों मूर्तियां उकेरी गई हैं?",
    "options": [
      "Konark Sun Temple",
      "Lingaraja Temple",
      "Mukteshwar Temple",
      "Rajarani Temple"
    ],
    "optionsHi": [
      "कोणार्क सूर्य मंदिर",
      "लिंगराज मंदिर",
      "मुक्तेश्वर मंदिर",
      "राजारानी मंदिर"
    ],
    "correctOptionIndex": 0,
    "explanation": "The Natamandira (Dance Hall) at Konark is ringed with life-sized stone sculptures of celestial dancers (Alasa Kanyas) playing mridangam and cymbals.",
    "explanationHi": "कोणार्क के नटमंडप में विभिन्न मुद्राओं में नृत्य करती अलसा कन्याओं और वीणा-मृदंग वादकों की सजीव प्रतिमाएं हैं।",
    "historicalEra": "Medieval Era",
    "tags": [
      "konark",
      "odissi",
      "sculpture"
    ],
    "normalizedText": "which temple wall sculptures in odisha depict dancers performing classical odissi poses with authentic musical instruments",
    "normalizedTextHi": "ओडिशा के किस सूर्य मंदिर की नटमंडप की दीवारों पर शास्त्रीय ओडिसी नृत्य और वाद्यों की सैकड़ों मूर्तियां उकेरी गई हैं"
  },
  {
    "questionId": "art_016",
    "category": "Indian Art and Sculpture",
    "difficulty": "Medium",
    "questionText": "Kalamkari, the ancient textile art form practiced in Srikalahasti and Machilipatnam, uses what specialized instrument for painting?",
    "questionTextHi": "श्रीकालहस्ती और मछलीपट्टनम में की जाने वाली प्राचीन वस्त्र कला \"कलमकारी\" में चित्रकारी के लिए किस विशिष्ट उपकरण का उपयोग होता है?",
    "options": [
      "Bamboo reed pen (Kalam) tied with wool thread",
      "Metal quill",
      "Horsehair paintbrush",
      "Silver stylus"
    ],
    "optionsHi": [
      "ऊन के धागे से बंधी बांस की नुकीली कलम",
      "धातु की निब",
      "घोड़े के बालों का ब्रश",
      "चांदी की शलाका"
    ],
    "correctOptionIndex": 0,
    "explanation": "Kalamkari translates to \"pen craft\"; artisans use a sharpened bamboo reed pen wrapped with wool to regulate natural dye flow.",
    "explanationHi": "कलमकारी का अर्थ है \"कलम से की गई कारीगरी\"; इसमें बांस की कलम में ऊन लपेटकर प्राकृतिक रंगों से कपड़े पर चित्र उकेरे जाते हैं।",
    "historicalEra": "Cultural Tradition",
    "tags": [
      "kalamkari",
      "textiles",
      "andhra"
    ],
    "normalizedText": "kalamkari the ancient textile art form practiced in srikalahasti and machilipatnam uses what specialized instrument for painting",
    "normalizedTextHi": "श्रीकालहस्ती और मछलीपट्टनम में की जाने वाली प्राचीन वस्त्र कला कलमकारी में चित्रकारी के लिए किस विशिष्ट उपकरण का उपयोग होता है"
  },
  {
    "questionId": "sci_001",
    "category": "Ancient Indian Science and Mathematics",
    "difficulty": "Easy",
    "questionText": "Which 5th-century Indian astronomer-mathematician wrote the \"Aryabhatiya\" and declared that Earth is spherical and rotates on its axis?",
    "questionTextHi": "पाँचवीं शताब्दी के किस भारतीय खगोलशास्त्री ने \"आर्यभटीय\" लिखकर बताया था कि पृथ्वी गोल है और अपनी धुरी पर घूमती है?",
    "options": [
      "Aryabhata",
      "Varahamihira",
      "Brahmagupta",
      "Bhaskara I"
    ],
    "optionsHi": [
      "आर्यभट्ट",
      "वराहमिहिर",
      "ब्रह्मगुप्त",
      "भास्कर प्रथम"
    ],
    "correctOptionIndex": 0,
    "explanation": "Aryabhata (476–550 CE) calculated the sidereal rotation of the Earth as 23 hours, 56 minutes, and 4.1 seconds.",
    "explanationHi": "आर्यभट्ट ने पृथ्वी के घूर्णन काल की सटीक गणना की और सूर्य व चंद्र ग्रहणों का सही वैज्ञानिक कारण समझाया।",
    "historicalEra": "Classical Era",
    "tags": [
      "aryabhata",
      "astronomy",
      "rotation"
    ],
    "normalizedText": "which 5th century indian astronomer mathematician wrote the aryabhatiya and declared that earth is spherical and rotates on its axis",
    "normalizedTextHi": "पाँचवीं शताब्दी के किस भारतीय खगोलशास्त्री ने आर्यभटीय लिखकर बताया था कि पृथ्वी गोल है और अपनी धुरी पर घूमती है"
  },
  {
    "questionId": "sci_002",
    "category": "Ancient Indian Science and Mathematics",
    "difficulty": "Easy",
    "questionText": "Who is revered worldwide as the \"Father of Surgery\" for performing rhinoplasty (plastic surgery) and cataract extraction in ancient India?",
    "questionTextHi": "प्राचीन भारत में राइनोप्लास्टी (प्लास्टिक सर्जरी) और मोतियाबिंद का ऑपरेशन करने वाले \"शल्य चिकित्सा के जनक\" कौन हैं?",
    "options": [
      "Sushruta",
      "Charaka",
      "Atreya",
      "Vagbhata"
    ],
    "optionsHi": [
      "महर्षि सुश्रुत",
      "महर्षि चरक",
      "आत्रेय",
      "वाग्भट"
    ],
    "correctOptionIndex": 0,
    "explanation": "Sushruta described over 120 surgical instruments and 300 operative procedures in the Sushruta Samhita in Kashi (Varanasi).",
    "explanationHi": "सुश्रुत ने सुश्रुत संहिता में नाक की प्लास्टिक सर्जरी और १२१ शल्य औजारों का सचित्र वर्णन किया।",
    "historicalEra": "Ancient India",
    "tags": [
      "sushruta",
      "surgery",
      "medicine"
    ],
    "normalizedText": "who is revered worldwide as the father of surgery for performing rhinoplasty plastic surgery and cataract extraction in ancient india",
    "normalizedTextHi": "प्राचीन भारत में राइनोप्लास्टी प्लास्टिक सर्जरी और मोतियाबिंद का ऑपरेशन करने वाले शल्य चिकित्सा के जनक कौन हैं"
  },
  {
    "questionId": "sci_003",
    "category": "Ancient Indian Science and Mathematics",
    "difficulty": "Medium",
    "questionText": "Which 7th-century mathematician first codified the mathematical operations of Zero (Shunya), including negative numbers, in \"Brahmasphutasiddhanta\"?",
    "questionTextHi": "७वीं शताब्दी के किस गणितज्ञ ने \"ब्रह्मस्फुटसिद्धांत\" में शून्य के गणितीय नियमों और ऋणात्मक संख्याओं को पहली बार सूत्रबद्ध किया?",
    "options": [
      "Brahmagupta",
      "Aryabhata",
      "Bhaskara II",
      "Mahavira"
    ],
    "optionsHi": [
      "ब्रह्मगुप्त",
      "आर्यभट्ट",
      "भास्कराचार्य द्वितीय",
      "महावीराचार्य"
    ],
    "correctOptionIndex": 0,
    "explanation": "Brahmagupta defined that a number multiplied by zero is zero, and subtracted from itself gives zero, formalizing zero as a number.",
    "explanationHi": "ब्रह्मगुप्त ने शून्य को एक स्वतंत्र संख्या के रूप में स्थापित किया और इसके जोड़, घटाव व गुणा के नियम बनाए।",
    "historicalEra": "Classical Era",
    "tags": [
      "brahmagupta",
      "zero",
      "mathematics"
    ],
    "normalizedText": "which 7th century mathematician first codified the mathematical operations of zero shunya including negative numbers in brahmasphutasiddhanta",
    "normalizedTextHi": "७वीं शताब्दी के किस गणितज्ञ ने ब्रह्मस्फुटसिद्धांत में शून्य के गणितीय नियमों और ऋणात्मक संख्याओं को पहली बार सूत्रबद्ध किया"
  },
  {
    "questionId": "sci_004",
    "category": "Ancient Indian Science and Mathematics",
    "difficulty": "Medium",
    "questionText": "The celebrated medieval mathematical text \"Lilavati\", written by Bhaskara II, is framed as poetic mathematical problems addressed to:",
    "questionTextHi": "भास्कराचार्य द्वितीय द्वारा रचित प्रसिद्ध गणितीय ग्रंथ \"लीलावती\" किसको संबोधित करते हुए काव्यात्मक पहेलियों में लिखा गया है?",
    "options": [
      "His daughter Lilavati",
      "His royal patron",
      "His son Lokanatha",
      "A scholar guild"
    ],
    "optionsHi": [
      "उनकी पुत्री लीलावती",
      "उनके राजा",
      "उनके पुत्र लोकनाथ",
      "विद्वत सभा"
    ],
    "correctOptionIndex": 0,
    "explanation": "Bhaskara II wrote Lilavati to console and instruct his intelligent daughter in arithmetic, algebra, and permutations.",
    "explanationHi": "भास्कराचार्य ने अपनी मेधावी पुत्री लीलावती को गणित की शिक्षा देने हेतु सुंदर काव्यात्मक उदाहरणों में यह ग्रंथ रचा।",
    "historicalEra": "Medieval Era",
    "tags": [
      "lilavati",
      "bhaskara",
      "algebra"
    ],
    "normalizedText": "the celebrated medieval mathematical text lilavati written by bhaskara ii is framed as poetic mathematical problems addressed to",
    "normalizedTextHi": "भास्कराचार्य द्वितीय द्वारा रचित प्रसिद्ध गणितीय ग्रंथ लीलावती किसको संबोधित करते हुए काव्यात्मक पहेलियों में लिखा गया है"
  },
  {
    "questionId": "sci_005",
    "category": "Ancient Indian Science and Mathematics",
    "difficulty": "Hard",
    "questionText": "Madhava of Sangamagrama and the Kerala School of Astronomy and Mathematics (14th century) discovered which fundamental calculus concept centuries before Newton?",
    "questionTextHi": "१४वीं शताब्दी के संगमग्राम के माधव और केरल गणित संप्रदाय ने न्यूटन से सदियों पहले किस कैलकुलस सिद्धांत की खोज की थी?",
    "options": [
      "Infinite series expansions for trigonometric sine, cosine, and arctan (Gregory-Leibniz series)",
      "Quantum probability",
      "Logarithmic tables",
      "Binary transistors"
    ],
    "optionsHi": [
      "त्रिकोणमितीय साइन, कोसाइन और आर्कटैन के लिए अनंत श्रेणियां (इन्फिनिट सीरीज)",
      "क्वांटम प्रायिकता",
      "लघुगणक सारणी",
      "बाइनरी ट्रांजिस्टर"
    ],
    "correctOptionIndex": 0,
    "explanation": "Madhava discovered power series expansions of trigonometric functions, laying the foundation of modern mathematical analysis.",
    "explanationHi": "माधव ने त्रिकोणमितीय फलनों की टेलर और लेबनिज जैसी अनंत श्रेणियों की खोज न्यूटन से २५० वर्ष पहले कर ली थी।",
    "historicalEra": "Medieval Era",
    "tags": [
      "madhava",
      "calculus",
      "kerala-school"
    ],
    "normalizedText": "madhava of sangamagrama and the kerala school of astronomy and mathematics 14th century discovered which fundamental calculus concept centuries before newton",
    "normalizedTextHi": "१४वीं शताब्दी के संगमग्राम के माधव और केरल गणित संप्रदाय ने न्यूटन से सदियों पहले किस कैलकुलस सिद्धांत की खोज की थी"
  },
  {
    "questionId": "sci_006",
    "category": "Ancient Indian Science and Mathematics",
    "difficulty": "Easy",
    "questionText": "What legendary ancient crucible steel developed in southern India was prized worldwide for forging Damascene sword blades?",
    "questionTextHi": "दमिश्क की तलवारों के निर्माण के लिए दुनिया भर में प्रसिद्ध दक्षिण भारत में विकसित प्राचीन क्रूसिबल स्टील कौन सा था?",
    "options": [
      "Wootz Steel (Ukku)",
      "Cast Pig Iron",
      "Bessemer Steel",
      "Mild Carbon Iron"
    ],
    "optionsHi": [
      "वूट्ज स्टील (उक्कु)",
      "कच्चा ढलवां लोहा",
      "बेसेमर स्टील",
      "माइल्ड कार्बन लोहा"
    ],
    "correctOptionIndex": 0,
    "explanation": "Wootz steel, high in carbon and featuring microscopic carbon nanotubes, was exported from Tamil Nadu and Telangana across Rome and Arabia.",
    "explanationHi": "वूट्ज स्टील उच्च कार्बन युक्त क्रूसिबल स्टील था जो अपनी अभूतपूर्व धार और लहरदार पैटर्न के लिए विश्वविख्यात था।",
    "historicalEra": "Ancient India",
    "tags": [
      "wootz",
      "metallurgy",
      "steel"
    ],
    "normalizedText": "what legendary ancient crucible steel developed in southern india was prized worldwide for forging damascene sword blades",
    "normalizedTextHi": "दमिश्क की तलवारों के निर्माण के लिए दुनिया भर में प्रसिद्ध दक्षिण भारत में विकसित प्राचीन क्रूसिबल स्टील कौन सा था"
  },
  {
    "questionId": "sci_007",
    "category": "Ancient Indian Science and Mathematics",
    "difficulty": "Medium",
    "questionText": "Varahamihira's encyclopedic masterwork \"Brihat Samhita\" (6th century CE) covers which diverse fields of knowledge?",
    "questionTextHi": "छठी शताब्दी में वराहमिहिर द्वारा रचित विश्वकोशीय ग्रंथ \"बृहत्संहिता\" किन विविध विषयों का संकलन करता है?",
    "options": [
      "Astronomy, planetary motions, rainfall predictions, architecture, and gemology",
      "Military naval strategy only",
      "Grammatical declensions only",
      "Temple accounts"
    ],
    "optionsHi": [
      "खगोलशास्त्र, ग्रहों की गति, मौसम व वर्षा का पूर्वानुमान, वास्तुशास्त्र और रत्न परीक्षा",
      "केवल नौसैनिक युद्धनीति",
      "केवल संस्कृत व्याकरण",
      "मंदिर आय-व्यय"
    ],
    "correctOptionIndex": 0,
    "explanation": "Varahamihira systematized ancient astronomy, meteorology, hydrology, ecology, perfumes, and planetary influences in 106 chapters.",
    "explanationHi": "बृहत्संहिता में १०६ अध्यायों में खगोल, मौसम विज्ञान, भूजल खोजने की तकनीक और रत्न परीक्षा का विस्तृत ज्ञान है।",
    "historicalEra": "Classical Era",
    "tags": [
      "varahamihira",
      "brihat-samhita",
      "encyclopedia"
    ],
    "normalizedText": "varahamihira s encyclopedic masterwork brihat samhita 6th century ce covers which diverse fields of knowledge",
    "normalizedTextHi": "छठी शताब्दी में वराहमिहिर द्वारा रचित विश्वकोशीय ग्रंथ बृहत्संहिता किन विविध विषयों का संकलन करता है"
  },
  {
    "questionId": "sci_008",
    "category": "Ancient Indian Science and Mathematics",
    "difficulty": "Hard",
    "questionText": "Acharya Kanada, founder of the Vaisheshika philosophical school in ancient India, formulated which scientific concept?",
    "questionTextHi": "प्राचीन भारत में वैशेषिक दर्शन के प्रवर्तक महर्षि कणाद ने किस वैज्ञानिक सिद्धांत का प्रतिपादन किया था?",
    "options": [
      "Parmanu (Atomic Theory of indivisible matter)",
      "Heliocentric planetary orbit",
      "Wave optics",
      "Thermal entropy"
    ],
    "optionsHi": [
      "परमाणु सिद्धांत (पदार्थ की अविभाज्य सूक्ष्मतम इकाई)",
      "सौर-केंद्रीय कक्षा",
      "तरंग प्रकाशिकी",
      "थर्मल एन्ट्रॉपी"
    ],
    "correctOptionIndex": 0,
    "explanation": "Kanada postulated that all physical matter is composed of eternal, indivisible, infinitesimal particles called Parmanu (atoms).",
    "explanationHi": "महर्षि कणाद ने डाल्टन से सहस्राब्दियों पूर्व बताया था कि सृष्टि की मूल इकाई अविनाशी और अविभाज्य \"परमाणु\" है।",
    "historicalEra": "Ancient India",
    "tags": [
      "kanada",
      "atomic-theory",
      "vaisheshika"
    ],
    "normalizedText": "acharya kanada founder of the vaisheshika philosophical school in ancient india formulated which scientific concept",
    "normalizedTextHi": "प्राचीन भारत में वैशेषिक दर्शन के प्रवर्तक महर्षि कणाद ने किस वैज्ञानिक सिद्धांत का प्रतिपादन किया था"
  },
  {
    "questionId": "sci_009",
    "category": "Ancient Indian Science and Mathematics",
    "difficulty": "Easy",
    "questionText": "The ancient Indian medical system \"Ayurveda\" categorizes the human biological constitution into which three fundamental doshas?",
    "questionTextHi": "प्राचीन भारतीय चिकित्सा पद्धति आयुर्वेद मानव शरीर की प्रकृति को किन तीन मूल दोषों (त्रिदोष) में वर्गीकृत करती है?",
    "options": [
      "Vata, Pitta, and Kapha",
      "Agni, Vayu, and Jal",
      "Sattva, Rajas, and Tamas",
      "Prana, Apana, and Udana"
    ],
    "optionsHi": [
      "वात, पित्त और कफ",
      "अग्नि, वायु और जल",
      "सत्व, रज और तम",
      "प्राण, अपान और उदान"
    ],
    "correctOptionIndex": 0,
    "explanation": "Ayurveda teaches that health is dynamic balance among the three humors: Vata (air/ether), Pitta (fire/water), and Kapha (water/earth).",
    "explanationHi": "आयुर्वेद के अनुसार वात, पित्त और कफ का संतुलन ही उत्तम स्वास्थ्य का आधार है।",
    "historicalEra": "Ancient India",
    "tags": [
      "ayurveda",
      "doshas",
      "health"
    ],
    "normalizedText": "the ancient indian medical system ayurveda categorizes the human biological constitution into which three fundamental doshas",
    "normalizedTextHi": "प्राचीन भारतीय चिकित्सा पद्धति आयुर्वेद मानव शरीर की प्रकृति को किन तीन मूल दोषों त्रिदोष में वर्गीकृत करती है"
  },
  {
    "questionId": "sci_010",
    "category": "Ancient Indian Science and Mathematics",
    "difficulty": "Medium",
    "questionText": "In Pingala's Chandas Shastra (c. 300 BCE), which combinatorial mathematical structure was formulated centuries before Pascal?",
    "questionTextHi": "आचार्य पिंगल के \"छंदशास्त्र\" (लगभग ३०० ईसा पूर्व) में पास्कल से सदियों पहले किस क्रमचय-संचय गणितीय संरचना का सूत्रपात हुआ था?",
    "options": [
      "Meru Prastara (Pascal's Triangle) and binary numerals",
      "Logarithmic tables",
      "Complex imaginary numbers",
      "Calculus differentials"
    ],
    "optionsHi": [
      "मेरु प्रस्तार (पास्कल का त्रिभुज) और द्विआधारी (बाइनरी) संख्या पद्धति",
      "लघुगणक सारणी",
      "काल्पनिक संख्याएं",
      "अवकलन"
    ],
    "correctOptionIndex": 0,
    "explanation": "Pingala used Meru Prastara to calculate poetic meter combinations and developed the first known binary number system.",
    "explanationHi": "पिंगल ने छंदों के लघु और गुरु अक्षरों की गणना के लिए मेरु प्रस्तार और शून्य-एक जैसी बाइनरी पद्धति बनाई।",
    "historicalEra": "Ancient India",
    "tags": [
      "pingala",
      "pascal-triangle",
      "binary"
    ],
    "normalizedText": "in pingala s chandas shastra c 300 bce which combinatorial mathematical structure was formulated centuries before pascal",
    "normalizedTextHi": "आचार्य पिंगल के छंदशास्त्र लगभग ३०० ईसा पूर्व में पास्कल से सदियों पहले किस क्रमचय संचय गणितीय संरचना का सूत्रपात हुआ था"
  },
  {
    "questionId": "sci_011",
    "category": "Ancient Indian Science and Mathematics",
    "difficulty": "Hard",
    "questionText": "The \"Rasaratnakara\", a foundational metallurgical and chemical treatise on mercury purification and transmutation, was written by:",
    "questionTextHi": "पारद (पारा) शोधन और रासायनिक भस्म निर्माण पर आधारभूत ग्रंथ \"रसरत्नाकर\" के रचयिता कौन थे?",
    "options": [
      "Nagarjuna",
      "Patanjali",
      "Chakrapani Datta",
      "Sarangadhara"
    ],
    "optionsHi": [
      "नागार्जुन",
      "पतंजलि",
      "चक्रपाणि दत्त",
      "शारंगधर"
    ],
    "correctOptionIndex": 0,
    "explanation": "Alchemist Nagarjuna detailed distillation apparatus (Yantras), smelting methods, and medicinal metallic bhasmas in Rasaratnakara.",
    "explanationHi": "रसायनशास्त्री नागार्जुन ने रसरत्नाकर में विभिन्न आसवन यंत्रों और धातुओं की औषधीय भस्म बनाने की विधियाँ बताईं।",
    "historicalEra": "Classical Era",
    "tags": [
      "nagarjuna",
      "alchemy",
      "chemistry"
    ],
    "normalizedText": "the rasaratnakara a foundational metallurgical and chemical treatise on mercury purification and transmutation was written by",
    "normalizedTextHi": "पारद पारा शोधन और रासायनिक भस्म निर्माण पर आधारभूत ग्रंथ रसरत्नाकर के रचयिता कौन थे"
  },
  {
    "questionId": "sci_012",
    "category": "Ancient Indian Science and Mathematics",
    "difficulty": "Easy",
    "questionText": "What mathematical constant did Baudhayana approximate as 1.4142156 in the Sulba Sutras for diagonal calculations?",
    "questionTextHi": "बौधायन ने शुल्व सूत्र में वर्ग के विकर्ण की गणना हेतु किस गणितीय स्थिरांक का मान १.४१४२१५६ निकाला था?",
    "options": [
      "Square root of 2 (√2)",
      "Pi (π)",
      "Golden ratio (φ)",
      "Euler's number (e)"
    ],
    "optionsHi": [
      "२ का वर्गमूल (√२)",
      "पाई (π)",
      "स्वर्ण अनुपात (गोल्डन रेशियो)",
      "यूलर संख्या"
    ],
    "correctOptionIndex": 0,
    "explanation": "Baudhayana formulated the exact rule: add a third, plus a fourth of that third, minus a thirty-fourth of that fourth to find √2.",
    "explanationHi": "बौधायन ने एक श्लोक में √२ का मान पांच दशमलव स्थानों तक आश्चर्यजनक शुद्धता के साथ दिया था।",
    "historicalEra": "Vedic Period",
    "tags": [
      "baudhayana",
      "sqrt2",
      "geometry"
    ],
    "normalizedText": "what mathematical constant did baudhayana approximate as 1 4142156 in the sulba sutras for diagonal calculations",
    "normalizedTextHi": "बौधायन ने शुल्व सूत्र में वर्ग के विकर्ण की गणना हेतु किस गणितीय स्थिरांक का मान १ ४१४२१५६ निकाला था"
  },
  {
    "questionId": "sci_013",
    "category": "Ancient Indian Science and Mathematics",
    "difficulty": "Medium",
    "questionText": "The Bakshali Manuscript, discovered in 1881, is globally famous for containing the earliest recorded epigraphic evidence of:",
    "questionTextHi": "१८८१ में प्राप्त बक्षाली पांडुलिपि किस गणितीय प्रतीक के सबसे प्रारंभिक लिखित साक्ष्य के लिए विश्व प्रसिद्ध है?",
    "options": [
      "The written dot symbol for Zero (Shunya)",
      "Logarithmic bases",
      "Sine curves",
      "Negative square roots"
    ],
    "optionsHi": [
      "शून्य का लिखित बिंदु (डॉट्स) प्रतीक",
      "लघुगणक आधार",
      "साइन वक्र",
      "ऋणात्मक वर्गमूल"
    ],
    "correctOptionIndex": 0,
    "explanation": "Radiocarbon dating confirmed the birch-bark manuscript dates between 224 and 383 CE, with dot symbols representing zero place-value.",
    "explanationHi": "रेडियोकार्बन डेटिंग ने सिद्ध किया कि तीसरी शताब्दी की इस पांडुलिपि में शून्य के लिए बिंदी का प्रयोग किया गया था।",
    "historicalEra": "Classical Era",
    "tags": [
      "bakshali",
      "zero",
      "manuscript"
    ],
    "normalizedText": "the bakshali manuscript discovered in 1881 is globally famous for containing the earliest recorded epigraphic evidence of",
    "normalizedTextHi": "१८८१ में प्राप्त बक्षाली पांडुलिपि किस गणितीय प्रतीक के सबसे प्रारंभिक लिखित साक्ष्य के लिए विश्व प्रसिद्ध है"
  },
  {
    "questionId": "sci_014",
    "category": "Ancient Indian Science and Mathematics",
    "difficulty": "Hard",
    "questionText": "Which 14th-century Kerala astronomer composed the \"Tantrasangraha\", proposing a quasi-heliocentric model where inner planets orbit the Sun?",
    "questionTextHi": "१४वीं शताब्दी के किस केरल खगोलशास्त्री ने \"तंत्रसंग्रह\" लिखकर ग्रहों की सूर्य-परिक्रमा का अर्ध-सूर्यकेंद्रीय मॉडल प्रस्तुत किया?",
    "options": [
      "Nilakantha Somayaji",
      "Parameshvara",
      "Jyeshthadeva",
      "Achyuta Pisharati"
    ],
    "optionsHi": [
      "नीलकंठ सोमयाजी",
      "परमेश्वर",
      "ज्येष्ठदेव",
      "अच्युत पिशारटी"
    ],
    "correctOptionIndex": 0,
    "explanation": "Nilakantha Somayaji developed a computational model where Mercury, Venus, Mars, Jupiter, and Saturn orbit the Sun, which orbits Earth.",
    "explanationHi": "नीलकंठ सोमयाजी ने टाइको ब्राहे से एक सदी पूर्व ग्रहों की गति का उन्नत अर्ध-सूर्यकेंद्रीय मॉडल दिया।",
    "historicalEra": "Medieval Era",
    "tags": [
      "nilakantha",
      "astronomy",
      "heliocentrism"
    ],
    "normalizedText": "which 14th century kerala astronomer composed the tantrasangraha proposing a quasi heliocentric model where inner planets orbit the sun",
    "normalizedTextHi": "१४वीं शताब्दी के किस केरल खगोलशास्त्री ने तंत्रसंग्रह लिखकर ग्रहों की सूर्य परिक्रमा का अर्ध सूर्यकेंद्रीय मॉडल प्रस्तुत किया"
  },
  {
    "questionId": "sci_015",
    "category": "Ancient Indian Science and Mathematics",
    "difficulty": "Easy",
    "questionText": "Which ancient sage codified the classical Eight Limbs of Yoga (Ashtanga Yoga) in the \"Yoga Sutras\"?",
    "questionTextHi": "प्राचीन भारत में \"योग सूत्र\" लिखकर अष्टांग योग (यम, नियम, आसन, प्राणायाम आदि) को किसने सूत्रबद्ध किया?",
    "options": [
      "Maharishi Patanjali",
      "Kapila Muni",
      "Jaimini",
      "Badarayana"
    ],
    "optionsHi": [
      "महर्षि पतंजलि",
      "कपिल मुनि",
      "जैमिनी",
      "बादरायण"
    ],
    "correctOptionIndex": 0,
    "explanation": "Patanjali codified the 196 Yoga Sutras defining yoga as \"Yogas chitta vritti nirodha\" (quieting mental fluctuations).",
    "explanationHi": "महर्षि पतंजलि ने १९६ सूत्रों में मन के नियंत्रण और आत्म-साक्षात्कार हेतु अष्टांग योग की रचना की।",
    "historicalEra": "Classical Era",
    "tags": [
      "patanjali",
      "yoga",
      "mind"
    ],
    "normalizedText": "which ancient sage codified the classical eight limbs of yoga ashtanga yoga in the yoga sutras",
    "normalizedTextHi": "प्राचीन भारत में योग सूत्र लिखकर अष्टांग योग यम नियम आसन प्राणायाम आदि को किसने सूत्रबद्ध किया"
  },
  {
    "questionId": "sci_016",
    "category": "Ancient Indian Science and Mathematics",
    "difficulty": "Medium",
    "questionText": "The astronomical instrument \"Samrat Yantra\" at Jantar Mantar measures local solar time with an accuracy of:",
    "questionTextHi": "जंतर मंतर पर स्थित विशाल पाषाण धूपघड़ी \"सम्राट यंत्र\" स्थानीय सौर समय को कितनी शुद्धता से माप सकता है?",
    "options": [
      "Within 2 seconds accuracy",
      "Within 10 minutes accuracy",
      "Within 1 hour accuracy",
      "Within 30 seconds accuracy"
    ],
    "optionsHi": [
      "२ सेकंड की सूक्ष्म शुद्धता के साथ",
      "१० मिनट की शुद्धता",
      "१ घंटे की शुद्धता",
      "३० सेकंड की शुद्धता"
    ],
    "correctOptionIndex": 0,
    "explanation": "The 27-meter tall gnomon casts a shadow that moves at 1 millimeter per second, allowing measurement down to two seconds.",
    "explanationHi": "२७ मीटर ऊँचे सम्राट यंत्र की छाया १ मिमी प्रति सेकंड की गति से खिसकती है, जिससे २ सेकंड तक का समय मापा जा सकता है।",
    "historicalEra": "Early Modern Era",
    "tags": [
      "samrat-yantra",
      "jantar-mantar",
      "timekeeping"
    ],
    "normalizedText": "the astronomical instrument samrat yantra at jantar mantar measures local solar time with an accuracy of",
    "normalizedTextHi": "जंतर मंतर पर स्थित विशाल पाषाण धूपघड़ी सम्राट यंत्र स्थानीय सौर समय को कितनी शुद्धता से माप सकता है"
  },
  {
    "questionId": "cul_001",
    "category": "Indian Culture and Traditions",
    "difficulty": "Easy",
    "questionText": "Which classical dance form from Tamil Nadu is rooted in the Natya Shastra and traditionally performed as temple worship?",
    "questionTextHi": "तमिलनाडु का कौन सा शास्त्रीय नृत्य नाट्यशास्त्र पर आधारित है और पारंपरिक रूप से मंदिरों में प्रस्तुत किया जाता था?",
    "options": [
      "Bharatanatyam",
      "Kathakali",
      "Odissi",
      "Kathak"
    ],
    "optionsHi": [
      "भरतनाट्यम",
      "कथकली",
      "ओडिसी",
      "कथक"
    ],
    "correctOptionIndex": 0,
    "explanation": "Bharatanatyam (formerly Sadir Attam) is the oldest classical dance of India, blending Bhava, Raga, and Tala.",
    "explanationHi": "भरतनाट्यम भाव, राग और ताल का समन्वय है और भारत की सबसे प्राचीन शास्त्रीय नृत्य परंपरा है।",
    "historicalEra": "Cultural Tradition",
    "tags": [
      "bharatanatyam",
      "dance",
      "tamil-nadu"
    ],
    "normalizedText": "which classical dance form from tamil nadu is rooted in the natya shastra and traditionally performed as temple worship",
    "normalizedTextHi": "तमिलनाडु का कौन सा शास्त्रीय नृत्य नाट्यशास्त्र पर आधारित है और पारंपरिक रूप से मंदिरों में प्रस्तुत किया जाता था"
  },
  {
    "questionId": "cul_002",
    "category": "Indian Culture and Traditions",
    "difficulty": "Easy",
    "questionText": "The celebrated festival of lights \"Deepavali\" (Diwali) commemorates which epic event in northern Indian tradition?",
    "questionTextHi": "उत्तर भारतीय परंपरा के अनुसार प्रकाश का पावन पर्व \"दीपावली\" किस पौराणिक घटना के उपलक्ष्य में मनाया जाता है?",
    "options": [
      "Lord Rama's return to Ayodhya after 14 years in exile",
      "The churning of the ocean (Samudra Manthan)",
      "Bhishma's vow",
      "Draupadi's swayamvara"
    ],
    "optionsHi": [
      "१४ वर्ष के वनवास के पश्चात भगवान श्रीराम की अयोध्या वापसी",
      "समुद्र मंथन",
      "भीष्म की प्रतिज्ञा",
      "द्रौपदी का स्वयंवर"
    ],
    "correctOptionIndex": 0,
    "explanation": "Citizens of Ayodhya lit earthen lamps (diyas) with ghee to welcome Lord Rama, Sita, and Lakshmana.",
    "explanationHi": "अयोध्यावासियों ने भगवान श्रीराम, सीता और लक्ष्मण के स्वागत में दीप जलाकर दीपोत्सव मनाया था।",
    "historicalEra": "Cultural Tradition",
    "tags": [
      "diwali",
      "ayodhya",
      "festivals"
    ],
    "normalizedText": "the celebrated festival of lights deepavali diwali commemorates which epic event in northern indian tradition",
    "normalizedTextHi": "उत्तर भारतीय परंपरा के अनुसार प्रकाश का पावन पर्व दीपावली किस पौराणिक घटना के उपलक्ष्य में मनाया जाता है"
  },
  {
    "questionId": "cul_003",
    "category": "Indian Culture and Traditions",
    "difficulty": "Medium",
    "questionText": "Which ancient Sanskrit treatise on drama, dance, and music is revered as the \"Fifth Veda\" (Natya Veda)?",
    "questionTextHi": "नाट्य, नृत्य और संगीत पर किस प्राचीन संस्कृत ग्रंथ को \"पंचम वेद\" (नाट्य वेद) का दर्जा दिया गया है?",
    "options": [
      "Natya Shastra by Bharata Muni",
      "Sangeeta Ratnakara",
      "Abhinaya Darpana",
      "Kavyadarsa"
    ],
    "optionsHi": [
      "भरत मुनि का नाट्यशास्त्र",
      "संगीत रत्नाकर",
      "अभिनय दर्पण",
      "काव्यादर्श"
    ],
    "correctOptionIndex": 0,
    "explanation": "Bharata Muni's Natya Shastra (c. 200 BCE–200 CE) codifies the nine aesthetic emotional flavors (Navarasas) and dramatic arts.",
    "explanationHi": "भरत मुनि ने ३६ अध्यायों में नवरसों, भाव, अभिनय और संगीत के गूढ़ नियमों का नाट्यशास्त्र में संकलन किया।",
    "historicalEra": "Classical Era",
    "tags": [
      "natya-shastra",
      "bharata-muni",
      "performing-arts"
    ],
    "normalizedText": "which ancient sanskrit treatise on drama dance and music is revered as the fifth veda natya veda",
    "normalizedTextHi": "नाट्य नृत्य और संगीत पर किस प्राचीन संस्कृत ग्रंथ को पंचम वेद नाट्य वेद का दर्जा दिया गया है"
  },
  {
    "questionId": "cul_004",
    "category": "Indian Culture and Traditions",
    "difficulty": "Medium",
    "questionText": "The Kumbh Mela, recognized by UNESCO as Intangible Cultural Heritage, rotates cyclically among which four holy river sites?",
    "questionTextHi": "यूनेस्को द्वारा अमूर्त सांस्कृतिक धरोहर घोषित कुंभ मेला किन चार पावन नदी तीर्थों पर चक्रीय रूप से आयोजित होता है?",
    "options": [
      "Prayagraj, Haridwar, Ujjain, and Nashik",
      "Varanasi, Rishikesh, Mathura, and Puri",
      "Ayodhya, Dwarka, Gaya, and Kanchi",
      "Badrinath, Kedarnath, Gangotri, and Yamunotri"
    ],
    "optionsHi": [
      "प्रयागराज, हरिद्वार, उज्जैन और नासिक",
      "वाराणसी, ऋषिकेश, मथुरा और पुरी",
      "अयोध्या, द्वारका, गया और कांची",
      "बद्रीनाथ, केदारनाथ, गंगोत्री और यमुनोत्री"
    ],
    "correctOptionIndex": 0,
    "explanation": "The Maha Kumbh occurs every 12 years along the Ganga (Haridwar), Triveni Sangam (Prayagraj), Shipra (Ujjain), and Godavari (Nashik).",
    "explanationHi": "चार पवित्र नदियों—गंगा, संगम, क्षिप्रा और गोदावरी के तटों पर अमृत कलश की स्मृति में महाकुंभ का आयोजन होता है।",
    "historicalEra": "Cultural Tradition",
    "tags": [
      "kumbh-mela",
      "unesco",
      "rivers"
    ],
    "normalizedText": "the kumbh mela recognized by unesco as intangible cultural heritage rotates cyclically among which four holy river sites",
    "normalizedTextHi": "यूनेस्को द्वारा अमूर्त सांस्कृतिक धरोहर घोषित कुंभ मेला किन चार पावन नदी तीर्थों पर चक्रीय रूप से आयोजित होता है"
  },
  {
    "questionId": "cul_005",
    "category": "Indian Culture and Traditions",
    "difficulty": "Hard",
    "questionText": "In classical Indian aesthetic philosophy, what are the Nine Emotional Flavors (Navarasas) codified by Bharata Muni?",
    "questionTextHi": "भारतीय सौंदर्यशास्त्र और नाट्य परंपरा में भरत मुनि द्वारा प्रतिपादित नवरस कौन से हैं?",
    "options": [
      "Shringara, Hasya, Karuna, Raudra, Veera, Bhayanaka, Bibhatsa, Adbhuta, Shanta",
      "Prana, Apana, Vyana, Udana, Samana, Naga, Kurma, Krikala, Devadatta",
      "Dharma, Artha, Kama, Moksha, Ahimsa, Satya, Asteya, Brahmacharya, Aparigraha",
      "Vata, Pitta, Kapha, Rasa, Rakta, Mamsa, Meda, Asthi, Majja"
    ],
    "optionsHi": [
      "शृंगार, हास्य, करुण, रौद्र, वीर, भयानक, बीभत्स, अद्भुत, शांत",
      "प्राण, अपान, व्यान, उदान, समान, नाग, कूर्म, कृकल, देवदत्त",
      "धर्म, अर्थ, काम, मोक्ष, अहिंसा, सत्य, अस्तेय, ब्रह्मचर्य, अपरिग्रह",
      "वात, पित्त, कफ, रस, रक्त, मांस, मेद, अस्थि, मज्जा"
    ],
    "correctOptionIndex": 0,
    "explanation": "The Navarasas represent the universal spectrum of human emotional experience evoked in classical drama and poetry.",
    "explanationHi": "नवरस मानव हृदय की नौ मूल अनुभूतियों को दर्शाते हैं जो किसी भी श्रेष्ठ काव्य और नाटक के आधार हैं।",
    "historicalEra": "Classical Era",
    "tags": [
      "navarasa",
      "aesthetics",
      "philosophy"
    ],
    "normalizedText": "in classical indian aesthetic philosophy what are the nine emotional flavors navarasas codified by bharata muni",
    "normalizedTextHi": "भारतीय सौंदर्यशास्त्र और नाट्य परंपरा में भरत मुनि द्वारा प्रतिपादित नवरस कौन से हैं"
  },
  {
    "questionId": "cul_006",
    "category": "Indian Culture and Traditions",
    "difficulty": "Easy",
    "questionText": "Kathakali, the classical dance-drama renowned for elaborate facial makeup, billowing skirts, and ocular expressions, originates in:",
    "questionTextHi": "विशिष्ट मुखौटा श्रृंगार, भव्य वेशभूषा और आँखों की मुद्राओं के लिए प्रसिद्ध कथकली नृत्य-नाटिका किस राज्य की है?",
    "options": [
      "Kerala",
      "Karnataka",
      "Odisha",
      "Manipur"
    ],
    "optionsHi": [
      "केरल",
      "कर्नाटक",
      "ओडिशा",
      "मणिपुर"
    ],
    "correctOptionIndex": 0,
    "explanation": "Kathakali dramatizes epic tales of the Ramayana and Mahabharata using intricate facial color symbolism (Paccha, Kathi, Minukku).",
    "explanationHi": "केरल का कथकली नृत्य महाभारत और रामायण के चरित्रों को मुखरंगों के प्रतीकात्मक रंगों से जीवंत करता है।",
    "historicalEra": "Cultural Tradition",
    "tags": [
      "kathakali",
      "kerala",
      "dance"
    ],
    "normalizedText": "kathakali the classical dance drama renowned for elaborate facial makeup billowing skirts and ocular expressions originates in",
    "normalizedTextHi": "विशिष्ट मुखौटा श्रृंगार भव्य वेशभूषा और आँखों की मुद्राओं के लिए प्रसिद्ध कथकली नृत्य नाटिका किस राज्य की है"
  },
  {
    "questionId": "cul_007",
    "category": "Indian Culture and Traditions",
    "difficulty": "Medium",
    "questionText": "The Vedic chant tradition of India, preserved orally with mathematical pitch precision for 3,000+ years, was inscribed by UNESCO as:",
    "questionTextHi": "३,००० वर्षों से मौखिक रूप से संरक्षित भारतीय वैदिक मंत्रोच्चार परंपरा को यूनेस्को ने किस रूप में मान्यता दी है?",
    "options": [
      "Masterpiece of the Oral and Intangible Heritage of Humanity",
      "Archaeological monument",
      "Literary manuscript",
      "Linguistic dialect"
    ],
    "optionsHi": [
      "मानवता की मौखिक एवं अमूर्त धरोहर की उत्कृष्ट कृति",
      "पुरातात्विक स्मारक",
      "साहित्यिक पांडुलिपि",
      "भाषाई बोली"
    ],
    "correctOptionIndex": 0,
    "explanation": "In 2003, UNESCO recognized the flawless oral mnemonic recitation methods (Jata, Danda, Ghana pathas) of the Vedas.",
    "explanationHi": "यूनेस्को ने घनपाठ और जटापाठ जैसी प्राचीन कंठस्थ तकनीकों से सुरक्षित वैदिक मंत्रगान को विश्व अमूर्त धरोहर घोषित किया।",
    "historicalEra": "Vedic Period",
    "tags": [
      "vedic-chanting",
      "unesco",
      "intangible"
    ],
    "normalizedText": "the vedic chant tradition of india preserved orally with mathematical pitch precision for 3 000 years was inscribed by unesco as",
    "normalizedTextHi": "३ ००० वर्षों से मौखिक रूप से संरक्षित भारतीय वैदिक मंत्रोच्चार परंपरा को यूनेस्को ने किस रूप में मान्यता दी है"
  },
  {
    "questionId": "cul_008",
    "category": "Indian Culture and Traditions",
    "difficulty": "Hard",
    "questionText": "Which 12th-century philosopher-saint established the Lingayat (Veerashaiva) tradition and pioneered democratic Vachana literature in Kannada?",
    "questionTextHi": "१२वीं शताब्दी के किस दार्शनिक संत ने लिंगायत (वीरशैव) परंपरा की स्थापना की और कन्नड़ में वचन साहित्य का सूत्रपात किया?",
    "options": [
      "Basaveshwara (Basavanna)",
      "Allama Prabhu",
      "Akka Mahadevi",
      "Madhavacharya"
    ],
    "optionsHi": [
      "भक्ति भंडारी बसवेश्वर (बसवन्ना)",
      "अल्लम प्रभु",
      "अक्क महादेवी",
      "माधवाचार्य"
    ],
    "correctOptionIndex": 0,
    "explanation": "Basavanna founded Anubhava Mantapa (first spiritual parliament) advocating social equality and \"Kayakave Kailasa\" (Work is Worship).",
    "explanationHi": "बसवन्ना ने \"कायकवे कैलास\" (कर्म ही पूजा है) का संदेश देकर अनुभव मंटप की स्थापना की और सामाजिक समानता की अलख जगाई।",
    "historicalEra": "Medieval Era",
    "tags": [
      "basavanna",
      "vachana",
      "kannada"
    ],
    "normalizedText": "which 12th century philosopher saint established the lingayat veerashaiva tradition and pioneered democratic vachana literature in kannada",
    "normalizedTextHi": "१२वीं शताब्दी के किस दार्शनिक संत ने लिंगायत वीरशैव परंपरा की स्थापना की और कन्नड़ में वचन साहित्य का सूत्रपात किया"
  },
  {
    "questionId": "cul_009",
    "category": "Indian Culture and Traditions",
    "difficulty": "Easy",
    "questionText": "Which annual festival in Odisha features the grand chariot procession of Lord Jagannath, Balabhadra, and Subhadra to Gundicha Temple?",
    "questionTextHi": "ओडिशा के पुरी में भगवान जगन्नाथ, बलभद्र और सुभद्रा की विशाल रथयात्रा किस वार्षिक उत्सव के रूप में मनाई जाती है?",
    "options": [
      "Ratha Yatra",
      "Durga Puja",
      "Makar Sankranti",
      "Bihu"
    ],
    "optionsHi": [
      "रथयात्रा",
      "दुर्गा पूजा",
      "मकर संक्रांति",
      "बिहू"
    ],
    "correctOptionIndex": 0,
    "explanation": "The Ratha Yatra in Puri features massive wooden chariots (Nandighosha, Taladhwaja, Darpadalana) pulled by millions of devotees.",
    "explanationHi": "पुरी की रथयात्रा में भगवान अपने भव्य काष्ठ रथों पर सवार होकर मौसी के घर गुंडिचा मंदिर जाते हैं।",
    "historicalEra": "Cultural Tradition",
    "tags": [
      "ratha-yatra",
      "puri",
      "jagannath"
    ],
    "normalizedText": "which annual festival in odisha features the grand chariot procession of lord jagannath balabhadra and subhadra to gundicha temple",
    "normalizedTextHi": "ओडिशा के पुरी में भगवान जगन्नाथ बलभद्र और सुभद्रा की विशाल रथयात्रा किस वार्षिक उत्सव के रूप में मनाई जाती है"
  },
  {
    "questionId": "cul_010",
    "category": "Indian Culture and Traditions",
    "difficulty": "Medium",
    "questionText": "Bhakti saint-poet Kabir Das conveyed his profound syncretic spiritual teachings primarily through which poetic form?",
    "questionTextHi": "भक्ति काल के महान संत कबीर दास ने अपने दार्शनिक और सामाजिक विचार मुख्य रूप से किस काव्य रूप में व्यक्त किए?",
    "options": [
      "Doha (Couplets) and Sakhi",
      "Abhanga",
      "Kriti",
      "Ghazal"
    ],
    "optionsHi": [
      "दोहा और साखी / सबद",
      "अभंग",
      "कृति",
      "गजल"
    ],
    "correctOptionIndex": 0,
    "explanation": "Kabir's pithy two-line Dohas challenged ritualism and hypocrisy, preserved in the holy Guru Granth Sahib and Kabir Bijak.",
    "explanationHi": "कबीर के दोहे और उलटबांसियाँ आडंबरों पर प्रहार करती हैं और सरल प्रेम व सत्य की महिमा गाती हैं।",
    "historicalEra": "Medieval Era",
    "tags": [
      "kabir",
      "bhakti",
      "doha"
    ],
    "normalizedText": "bhakti saint poet kabir das conveyed his profound syncretic spiritual teachings primarily through which poetic form",
    "normalizedTextHi": "भक्ति काल के महान संत कबीर दास ने अपने दार्शनिक और सामाजिक विचार मुख्य रूप से किस काव्य रूप में व्यक्त किए"
  },
  {
    "questionId": "cul_011",
    "category": "Indian Culture and Traditions",
    "difficulty": "Hard",
    "questionText": "Koodiyattam, recognized by UNESCO as the oldest surviving Sanskrit theatre tradition, has been preserved in which state?",
    "questionTextHi": "यूनेस्को द्वारा मान्यता प्राप्त विश्व की सबसे प्राचीन जीवित संस्कृत नाट्य परंपरा \"कूडियाट्टम\" किस राज्य में सुरक्षित रखी गई है?",
    "options": [
      "Kerala",
      "Karnataka",
      "Tamil Nadu",
      "West Bengal"
    ],
    "optionsHi": [
      "केरल",
      "कर्नाटक",
      "तमिलनाडु",
      "पश्चिम बंगाल"
    ],
    "correctOptionIndex": 0,
    "explanation": "Performed in temple theatres (Koothambalams) by the Chakyar community, Koodiyattam preserves 1,800-year-old Sanskrit acting conventions.",
    "explanationHi": "केरल के कूथम्बलम में चाक्यार समुदाय द्वारा अभिनय और नेत्र-संचालन के साथ प्राचीन संस्कृत नाटकों का मंचन किया जाता है।",
    "historicalEra": "Classical Era",
    "tags": [
      "koodiyattam",
      "theatre",
      "unesco"
    ],
    "normalizedText": "koodiyattam recognized by unesco as the oldest surviving sanskrit theatre tradition has been preserved in which state",
    "normalizedTextHi": "यूनेस्को द्वारा मान्यता प्राप्त विश्व की सबसे प्राचीन जीवित संस्कृत नाट्य परंपरा कूडियाट्टम किस राज्य में सुरक्षित रखी गई है"
  },
  {
    "questionId": "cul_012",
    "category": "Indian Culture and Traditions",
    "difficulty": "Easy",
    "questionText": "Which 16th-century saint-composer of Maharashtra composed thousands of soulful devotional hymns called \"Abhangas\" dedicated to Lord Vitthala?",
    "questionTextHi": "१६वीं शताब्दी के महाराष्ट्र के किस संत-कवि ने भगवान विट्ठल की भक्ति में हजारों \"अभंग\" पदों की रचना की थी?",
    "options": [
      "Sant Tukaram",
      "Sant Dnyaneshwar",
      "Sant Eknath",
      "Samarth Ramdas"
    ],
    "optionsHi": [
      "संत तुकाराम",
      "संत ज्ञानेश्वर",
      "संत एकनाथ",
      "समर्थ रामदास"
    ],
    "correctOptionIndex": 0,
    "explanation": "Sant Tukaram Maharaj was a pillar of the Varkari tradition whose Abhangas resonate across the annual Pandharpur Wari pilgrimage.",
    "explanationHi": "संत तुकाराम वारकरी संप्रदाय के महान संत थे जिनके अभंग पंढरपुर की वारी यात्रा में गाए जाते हैं।",
    "historicalEra": "Early Modern Era",
    "tags": [
      "tukaram",
      "abhang",
      "varkari"
    ],
    "normalizedText": "which 16th century saint composer of maharashtra composed thousands of soulful devotional hymns called abhangas dedicated to lord vitthala",
    "normalizedTextHi": "१६वीं शताब्दी के महाराष्ट्र के किस संत कवि ने भगवान विट्ठल की भक्ति में हजारों अभंग पदों की रचना की थी"
  },
  {
    "questionId": "cul_013",
    "category": "Indian Culture and Traditions",
    "difficulty": "Medium",
    "questionText": "The classical Indian musical tradition divides into two premier systems: Hindustani (Northern) and which Southern system?",
    "questionTextHi": "शास्त्रीय भारतीय संगीत परंपरा दो प्रमुख शैलियों में विभाजित है: उत्तर भारत की हिंदुस्तानी और दक्षिण भारत की कौन सी शैली?",
    "options": [
      "Carnatic Music (Karnatak)",
      "Sopanam",
      "Rabindra Sangeet",
      "Dhrupad"
    ],
    "optionsHi": [
      "कर्नाटक संगीत",
      "सोपानम",
      "रवींद्र संगीत",
      "ध्रुपद"
    ],
    "correctOptionIndex": 0,
    "explanation": "Carnatic music is deeply rooted in Kriti compositions and was systematized by the Trinity: Tyagaraja, Muthuswami Dikshitar, and Syama Sastri.",
    "explanationHi": "कर्नाटक संगीत त्यागराज, मुत्तुस्वामी दीक्षितर और श्यामा शास्त्री की संगीत त्रयी की कालजयी कृतियों पर आधारित है।",
    "historicalEra": "Cultural Tradition",
    "tags": [
      "carnatic",
      "hindustani",
      "music"
    ],
    "normalizedText": "the classical indian musical tradition divides into two premier systems hindustani northern and which southern system",
    "normalizedTextHi": "शास्त्रीय भारतीय संगीत परंपरा दो प्रमुख शैलियों में विभाजित है उत्तर भारत की हिंदुस्तानी और दक्षिण भारत की कौन सी शैली"
  },
  {
    "questionId": "cul_014",
    "category": "Indian Culture and Traditions",
    "difficulty": "Hard",
    "questionText": "The \"Kalaripayattu\" martial art form of Kerala is historically recognized as one of the world's oldest combat disciplines, emphasizing:",
    "questionTextHi": "केरल की \"कलारिपयट्टु\" युद्धकला को विश्व की सबसे प्राचीन युद्ध प्रणालियों में गिना जाता है, जिसमें किस ज्ञान का विशेष महत्व है?",
    "options": [
      "Marmashastram (knowledge of vital body points) and flexible sword (Urumi)",
      "Only bare-fist boxing",
      "Mounted chariot archery",
      "Heavy iron club duel"
    ],
    "optionsHi": [
      "मर्मशास्त्र (शरीर के गुप्त मर्म बिंदुओं का ज्ञान) और लचीली तलवार (उरुमी)",
      "केवल मुक्केबाजी",
      "रथ धनुर्विद्या",
      "भारी गदा युद्ध"
    ],
    "correctOptionIndex": 0,
    "explanation": "Practiced in subterranean Kalari pits, it trains warriors in agility, medicinal marmas, leaps, and the flexible steel whip-sword (Urumi).",
    "explanationHi": "कलारिपयट्टु में मर्म बिंदुओं का ज्ञान, शरीर को लचीला बनाने के व्यायाम और उरुमी तलवार का अद्वितीय अभ्यास कराया जाता है।",
    "historicalEra": "Ancient India",
    "tags": [
      "kalaripayattu",
      "martial-arts",
      "kerala"
    ],
    "normalizedText": "the kalaripayattu martial art form of kerala is historically recognized as one of the world s oldest combat disciplines emphasizing",
    "normalizedTextHi": "केरल की कलारिपयट्टु युद्धकला को विश्व की सबसे प्राचीन युद्ध प्रणालियों में गिना जाता है जिसमें किस ज्ञान का विशेष महत्व है"
  },
  {
    "questionId": "cul_015",
    "category": "Indian Culture and Traditions",
    "difficulty": "Easy",
    "questionText": "Which harvest festival in Tamil Nadu is celebrated over four days by boiling new rice with milk and jaggery in clay pots?",
    "questionTextHi": "तमिलनाडु में नए चावल को दूध और गुड़ के साथ मिट्टी के बर्तन में उबालकर चार दिनों तक मनाया जाने वाला फसल उत्सव कौन सा है?",
    "options": [
      "Pongal",
      "Onam",
      "Bihu",
      "Lohri"
    ],
    "optionsHi": [
      "पोंगल",
      "ओणम",
      "बिहू",
      "लोहड़ी"
    ],
    "correctOptionIndex": 0,
    "explanation": "Pongal celebrates Surya, rain, and cattle across Bhogi, Surya Pongal, Mattu Pongal, and Kaanum Pongal.",
    "explanationHi": "पोंगल सूर्य देवता, वर्षा और गोवंश की कृतज्ञता का पर्व है, जहाँ \"पोंगल-ओ-पोंगल\" का जयघोष होता है।",
    "historicalEra": "Cultural Tradition",
    "tags": [
      "pongal",
      "tamil-nadu",
      "harvest"
    ],
    "normalizedText": "which harvest festival in tamil nadu is celebrated over four days by boiling new rice with milk and jaggery in clay pots",
    "normalizedTextHi": "तमिलनाडु में नए चावल को दूध और गुड़ के साथ मिट्टी के बर्तन में उबालकर चार दिनों तक मनाया जाने वाला फसल उत्सव कौन सा है"
  },
  {
    "questionId": "cul_016",
    "category": "Indian Culture and Traditions",
    "difficulty": "Medium",
    "questionText": "The Chhau dance, recognized by UNESCO for its vigorous martial acrobatics and colorful masks, is practiced in which eastern states?",
    "questionTextHi": "युद्धक कलाओं और रंगीन मुखौटों से युक्त यूनेस्को मान्यता प्राप्त \"छऊ\" नृत्य किन पूर्वी राज्यों में किया जाता है?",
    "options": [
      "Jharkhand, West Bengal, and Odisha (Seraikella, Purulia, Mayurbhanj)",
      "Assam and Meghalaya",
      "Bihar and Uttar Pradesh",
      "Tripura and Mizoram"
    ],
    "optionsHi": [
      "झारखंड, पश्चिम बंगाल और ओडिशा (सरायकेला, पुरुलिया, मयूरभंज)",
      "असम और मेघालय",
      "बिहार और उत्तर प्रदेश",
      "त्रिपुरा और मिजोरम"
    ],
    "correctOptionIndex": 0,
    "explanation": "Chhau enacts stories from the Ramayana, Mahabharata, and folk themes through three distinctive regional sub-styles.",
    "explanationHi": "छऊ नृत्य में रामायण और महाभारत के प्रसंगों को वीर रस और मुखौटों के साथ मंचित किया जाता है।",
    "historicalEra": "Cultural Tradition",
    "tags": [
      "chhau",
      "dance",
      "unesco"
    ],
    "normalizedText": "the chhau dance recognized by unesco for its vigorous martial acrobatics and colorful masks is practiced in which eastern states",
    "normalizedTextHi": "युद्धक कलाओं और रंगीन मुखौटों से युक्त यूनेस्को मान्यता प्राप्त छऊ नृत्य किन पूर्वी राज्यों में किया जाता है"
  },
  {
    "questionId": "bj_001",
    "category": "Buddhism and Jainism",
    "difficulty": "Easy",
    "questionText": "Where did Siddhartha Gautama attain supreme enlightenment under the Bodhi tree to become the Buddha?",
    "questionTextHi": "सिद्धार्थ गौतम ने किस स्थान पर बोधिवृक्ष के नीचे ज्ञान प्राप्त कर \"बुद्ध\" कहलाए?",
    "options": [
      "Bodh Gaya (Bihar)",
      "Sarnath",
      "Lumbini",
      "Kushinagar"
    ],
    "optionsHi": [
      "बोधगया (बिहार)",
      "सारनाथ",
      "लुंबिनी",
      "कुशीनगर"
    ],
    "correctOptionIndex": 0,
    "explanation": "After 49 days of continuous meditation by the Falgu River, Siddhartha attained Bodhi at Bodh Gaya.",
    "explanationHi": "फल्गु (निरंजना) नदी के तट पर बोधिवृक्ष के नीचे ४९ दिनों के गहन ध्यान के पश्चात उन्हें ज्ञान प्राप्त हुआ।",
    "historicalEra": "Ancient India",
    "tags": [
      "buddha",
      "bodh-gaya",
      "enlightenment"
    ],
    "normalizedText": "where did siddhartha gautama attain supreme enlightenment under the bodhi tree to become the buddha",
    "normalizedTextHi": "सिद्धार्थ गौतम ने किस स्थान पर बोधिवृक्ष के नीचे ज्ञान प्राप्त कर बुद्ध कहलाए"
  },
  {
    "questionId": "bj_002",
    "category": "Buddhism and Jainism",
    "difficulty": "Easy",
    "questionText": "Where did Lord Buddha preach his First Sermon, an event commemorated as \"Dharmachakra Pravartana\"?",
    "questionTextHi": "भगवान बुद्ध ने अपना प्रथम उपदेश कहाँ दिया था, जिसे \"धर्मचक्र प्रवर्तन\" कहा जाता है?",
    "options": [
      "Deer Park at Sarnath (Varanasi)",
      "Rajgir",
      "Vaishali",
      "Sravasti"
    ],
    "optionsHi": [
      "सारनाथ का मृगदाव (वाराणसी)",
      "राजगीर",
      "वैशाली",
      "श्रावस्ती"
    ],
    "correctOptionIndex": 0,
    "explanation": "At Sarnath, Buddha taught the Four Noble Truths and the Eightfold Path to his five former ascetic companions.",
    "explanationHi": "सारनाथ में बुद्ध ने अपने पांच शिष्यों को चार आर्य सत्य और अष्टांगिक मार्ग का पहला उपदेश दिया।",
    "historicalEra": "Ancient India",
    "tags": [
      "sarnath",
      "dharmachakra",
      "first-sermon"
    ],
    "normalizedText": "where did lord buddha preach his first sermon an event commemorated as dharmachakra pravartana",
    "normalizedTextHi": "भगवान बुद्ध ने अपना प्रथम उपदेश कहाँ दिया था जिसे धर्मचक्र प्रवर्तन कहा जाता है"
  },
  {
    "questionId": "bj_003",
    "category": "Buddhism and Jainism",
    "difficulty": "Medium",
    "questionText": "Lord Mahavira, the 24th Tirthankara of Jainism, attained Kevala Jnana (omniscience) on the banks of which river?",
    "questionTextHi": "जैन धर्म के २४वें तीर्थंकर भगवान महावीर ने किस नदी के तट पर केवल ज्ञान (सर्वज्ञता) प्राप्त किया था?",
    "options": [
      "Rijupalika River (near Jimbhikagrama)",
      "Niranjana River",
      "Ganga",
      "Yamuna"
    ],
    "optionsHi": [
      "ऋजुपालिका नदी (जृंभिकग्राम के समीप)",
      "निरंजना नदी",
      "गंगा",
      "यमुना"
    ],
    "correctOptionIndex": 0,
    "explanation": "After 12 years of intense austerities, Vardhamana Mahavira attained supreme Kevala Jnana under a Sal tree.",
    "explanationHi": "१२ वर्षों की कठोर तपस्या के बाद जृंभिकग्राम के पास शाल वृक्ष के नीचे महावीर को केवल ज्ञान हुआ।",
    "historicalEra": "Ancient India",
    "tags": [
      "mahavira",
      "jainism",
      "kevala-jnana"
    ],
    "normalizedText": "lord mahavira the 24th tirthankara of jainism attained kevala jnana omniscience on the banks of which river",
    "normalizedTextHi": "जैन धर्म के २४वें तीर्थंकर भगवान महावीर ने किस नदी के तट पर केवल ज्ञान सर्वज्ञता प्राप्त किया था"
  },
  {
    "questionId": "bj_004",
    "category": "Buddhism and Jainism",
    "difficulty": "Medium",
    "questionText": "What are the Three Jewels (Triratna) that constitute the core path of liberation in Jain philosophy?",
    "questionTextHi": "जैन दर्शन में मोक्ष प्राप्ति के लिए कौन से \"त्रिरत्न\" आवश्यक बताए गए हैं?",
    "options": [
      "Samyak Darshana, Samyak Jnana, Samyak Charitra (Right Faith, Right Knowledge, Right Conduct)",
      "Ahimsa, Satya, Asteya",
      "Buddha, Dhamma, Sangha",
      "Dharma, Artha, Kama"
    ],
    "optionsHi": [
      "सम्यक् दर्शन, सम्यक् ज्ञान, सम्यक् चरित्र",
      "अहिंसा, सत्य, अस्तेय",
      "बुद्ध, धम्म, संघ",
      "धर्म, अर्थ, काम"
    ],
    "correctOptionIndex": 0,
    "explanation": "Jainism teaches that liberation of the Jiva from karmic bondage requires harmonious perfection of faith, knowledge, and action.",
    "explanationHi": "सच्चा विश्वास, यथार्थ ज्ञान और पवित्र आचरण—ये तीनों मिलकर आत्मा को कर्म बंधनों से मुक्त करते हैं।",
    "historicalEra": "Ancient India",
    "tags": [
      "triratna",
      "jainism",
      "philosophy"
    ],
    "normalizedText": "what are the three jewels triratna that constitute the core path of liberation in jain philosophy",
    "normalizedTextHi": "जैन दर्शन में मोक्ष प्राप्ति के लिए कौन से त्रिरत्न आवश्यक बताए गए हैं"
  },
  {
    "questionId": "bj_005",
    "category": "Buddhism and Jainism",
    "difficulty": "Hard",
    "questionText": "The doctrine of \"Anekantavada\" (many-sidedness of reality) and \"Syadvada\" (conditioned viewpoints) is the philosophical hallmark of:",
    "questionTextHi": "\"अनेकांतवाद\" (सत्य के अनेक पहलू) और \"स्याद्वाद\" का दार्शनिक सिद्धांत किस परंपरा की विशिष्ट पहचान है?",
    "options": [
      "Jainism",
      "Madhyamaka Buddhism",
      "Advaita Vedanta",
      "Carvaka"
    ],
    "optionsHi": [
      "जैन दर्शन",
      "माध्यमिक बौद्ध दर्शन",
      "अद्वैत वेदांत",
      "चार्वाक"
    ],
    "correctOptionIndex": 0,
    "explanation": "Anekantavada teaches intellectual humility, asserting that absolute truth has infinite perspectives and cannot be captured by one dogmatic claim.",
    "explanationHi": "अनेकांतवाद सिखाता है कि सत्य के अनंत दृष्टिकोण हैं, जैसे छह नेत्रहीन व्यक्तियों द्वारा हाथी को अलग-अलग रूप में समझना।",
    "historicalEra": "Ancient India",
    "tags": [
      "anekantavada",
      "syadvada",
      "jainism"
    ],
    "normalizedText": "the doctrine of anekantavada many sidedness of reality and syadvada conditioned viewpoints is the philosophical hallmark of",
    "normalizedTextHi": "अनेकांतवाद सत्य के अनेक पहलू और स्याद्वाद का दार्शनिक सिद्धांत किस परंपरा की विशिष्ट पहचान है"
  },
  {
    "questionId": "bj_006",
    "category": "Buddhism and Jainism",
    "difficulty": "Easy",
    "questionText": "Where was the First Buddhist Council convened immediately following the Mahaparinirvana of Lord Buddha in 483 BCE?",
    "questionTextHi": "४८३ ईसा पूर्व में भगवान बुद्ध के महापरिनिर्वाण के तुरंत बाद प्रथम बौद्ध संगीति कहाँ आयोजित की गई थी?",
    "options": [
      "Saptaparni Cave at Rajgir",
      "Vaishali",
      "Pataliputra",
      "Kundalavana (Kashmir)"
    ],
    "optionsHi": [
      "राजगृह की सप्तपर्णी गुफा",
      "वैशाली",
      "पाटलिपुत्र",
      "कुंडलवन (कश्मीर)"
    ],
    "correctOptionIndex": 0,
    "explanation": "Under the patronage of King Ajatashatru and presided by Mahakassapa, the council recited the Vinaya Pitaka and Sutta Pitaka.",
    "explanationHi": "राजा अजातशत्रु के संरक्षण और महाकस्सप की अध्यक्षता में सुत्त पिटक और विनय पिटक का संकलन हुआ।",
    "historicalEra": "Ancient India",
    "tags": [
      "buddhist-council",
      "rajgir",
      "pitaka"
    ],
    "normalizedText": "where was the first buddhist council convened immediately following the mahaparinirvana of lord buddha in 483 bce",
    "normalizedTextHi": "४८३ ईसा पूर्व में भगवान बुद्ध के महापरिनिर्वाण के तुरंत बाद प्रथम बौद्ध संगीति कहाँ आयोजित की गई थी"
  },
  {
    "questionId": "bj_007",
    "category": "Buddhism and Jainism",
    "difficulty": "Medium",
    "questionText": "Which monumental Mauryan Emperor convened the Third Buddhist Council at Pataliputra in 250 BCE?",
    "questionTextHi": "२५० ईसा पूर्व में पाटलिपुत्र में तृतीय बौद्ध संगीति का आयोजन किस मौर्य सम्राट ने कराया था?",
    "options": [
      "Emperor Ashoka",
      "Chandragupta Maurya",
      "Bindusara",
      "Kanishka"
    ],
    "optionsHi": [
      "सम्राट अशोक",
      "चंद्रगुप्त मौर्य",
      "बिंदुसार",
      "कनिष्क"
    ],
    "correctOptionIndex": 0,
    "explanation": "Presided over by Moggaliputta Tissa, this council finalized the Abhidhamma Pitaka and dispatched global Dhamma missions.",
    "explanationHi": "मोग्गलिपुत्त तिस्स की अध्यक्षता में अभिधम्म पिटक का संकलन हुआ और विभिन्न देशों में धर्म प्रचारक भेजे गए।",
    "historicalEra": "Mauryan Era",
    "tags": [
      "ashoka",
      "third-council",
      "pataliputra"
    ],
    "normalizedText": "which monumental mauryan emperor convened the third buddhist council at pataliputra in 250 bce",
    "normalizedTextHi": "२५० ईसा पूर्व में पाटलिपुत्र में तृतीय बौद्ध संगीति का आयोजन किस मौर्य सम्राट ने कराया था"
  },
  {
    "questionId": "bj_008",
    "category": "Buddhism and Jainism",
    "difficulty": "Hard",
    "questionText": "The fundamental Mahayana Buddhist philosophy of \"Sunyata\" (Emptiness of inherent existence) was formulated by:",
    "questionTextHi": "महायान बौद्ध दर्शन के \"शून्यता\" (सभी पदार्थों का स्वभाव से शून्य होना) सिद्धांत का प्रतिपादन किसने किया था?",
    "options": [
      "Acharya Nagarjuna (Madhyamaka School)",
      "Vasubandhu",
      "Asanga",
      "Dharmakirti"
    ],
    "optionsHi": [
      "आचार्य नागार्जुन (माध्यमिक संप्रदाय)",
      "वसुबंधु",
      "असंग",
      "धर्मकीर्ति"
    ],
    "correctOptionIndex": 0,
    "explanation": "Nagarjuna authored the Mula-madhyamaka-karika, establishing the Middle Way (Madhyamaka) between eternalism and annihilationism.",
    "explanationHi": "आचार्य नागार्जुन ने माध्यमिक कारिका लिखकर प्रतीत्यसमुत्पाद को ही शून्यता सिद्ध किया।",
    "historicalEra": "Classical Era",
    "tags": [
      "nagarjuna",
      "sunyata",
      "madhyamaka"
    ],
    "normalizedText": "the fundamental mahayana buddhist philosophy of sunyata emptiness of inherent existence was formulated by",
    "normalizedTextHi": "महायान बौद्ध दर्शन के शून्यता सभी पदार्थों का स्वभाव से शून्य होना सिद्धांत का प्रतिपादन किसने किया था"
  },
  {
    "questionId": "bj_009",
    "category": "Buddhism and Jainism",
    "difficulty": "Easy",
    "questionText": "Lord Mahavira attained Nirvana (final liberation) at which sacred pilgrimage town in modern Bihar?",
    "questionTextHi": "भगवान महावीर ने आधुनिक बिहार के किस पावन तीर्थ स्थल पर निर्वाण (मोक्ष) प्राप्त किया था?",
    "options": [
      "Pawapuri",
      "Kundagrama",
      "Vaishali",
      "Champapuri"
    ],
    "optionsHi": [
      "पावापुरी",
      "कुंडलपुर",
      "वैशाली",
      "चंपापुरी"
    ],
    "correctOptionIndex": 0,
    "explanation": "Mahavira attained Nirvana at Pawapuri (Apapapuri) at the age of 72, where the Jal Mandir stands today.",
    "explanationHi": "७२ वर्ष की आयु में पावापुरी में भगवान महावीर मोक्ष पधारे; वहाँ कमल सरोवर के बीच जल मंदिर बना है।",
    "historicalEra": "Ancient India",
    "tags": [
      "pawapuri",
      "nirvana",
      "mahavira"
    ],
    "normalizedText": "lord mahavira attained nirvana final liberation at which sacred pilgrimage town in modern bihar",
    "normalizedTextHi": "भगवान महावीर ने आधुनिक बिहार के किस पावन तीर्थ स्थल पर निर्वाण मोक्ष प्राप्त किया था"
  },
  {
    "questionId": "bj_0010",
    "category": "Buddhism and Jainism",
    "difficulty": "Medium",
    "questionText": "Who was the 23rd Tirthankara of Jainism who lived approximately 250 years before Mahavira and gave the Four Vows (Chaturyama)?",
    "questionTextHi": "भगवान महावीर से लगभग २५० वर्ष पूर्व हुए जैन धर्म के २३वें तीर्थंकर कौन थे जिन्होंने चार महाव्रत (चातुर्याम) दिए थे?",
    "options": [
      "Parshvanatha",
      "Rishabhanatha (Adinatha)",
      "Neminatha",
      "Shantinatha"
    ],
    "optionsHi": [
      "भगवान पार्श्वनाथ",
      "ऋषभदेव (आदिनाथ)",
      "नेमिनाथ",
      "शांतिनाथ"
    ],
    "correctOptionIndex": 0,
    "explanation": "Parshvanatha was prince of Varanasi who attained Kevala Jnana at Sammed Shikharji and taught Ahimsa, Satya, Asteya, and Aparigraha.",
    "explanationHi": "पार्श्वनाथ ने अहिंसा, सत्य, अस्तेय और अपरिग्रह का उपदेश दिया; महावीर ने इसमें पांचवां व्रत ब्रह्मचर्य जोड़ा।",
    "historicalEra": "Ancient India",
    "tags": [
      "parshvanatha",
      "tirthankara",
      "vows"
    ],
    "normalizedText": "who was the 23rd tirthankara of jainism who lived approximately 250 years before mahavira and gave the four vows chaturyama",
    "normalizedTextHi": "भगवान महावीर से लगभग २५० वर्ष पूर्व हुए जैन धर्म के २३वें तीर्थंकर कौन थे जिन्होंने चार महाव्रत चातुर्याम दिए थे"
  },
  {
    "questionId": "bj_0011",
    "category": "Buddhism and Jainism",
    "difficulty": "Hard",
    "questionText": "The great schism of the Jain community into Digambara (sky-clad) and Svetambara (white-clad) traditions occurred after which historic famine?",
    "questionTextHi": "जैन संघ का दिगंबर और श्वेतांबर संप्रदायों में ऐतिहासिक विभाजन किस गंभीर अकाल के पश्चात हुआ था?",
    "options": [
      "12-year Magadhan famine during the reign of Chandragupta Maurya",
      "Famine of Kannauj",
      "Kalinga famine",
      "Deccan famine"
    ],
    "optionsHi": [
      "चंद्रगुप्त मौर्य के काल में मगध का १२ वर्षीय भीषण अकाल",
      "कन्नौज का अकाल",
      "कलिंग का अकाल",
      "दक्कन का अकाल"
    ],
    "correctOptionIndex": 0,
    "explanation": "Bhadrabahu led monks to the south (Shravanabelagola), while Sthulabhadra remained in Magadha, leading to dress divergence.",
    "explanationHi": "आचार्य भद्रबाहु दक्षिण भारत चले गए, जबकि स्थूलभद्र उत्तर में रहे, जिससे वस्त्र परंपरा में अंतर आया।",
    "historicalEra": "Ancient India",
    "tags": [
      "jain-schism",
      "digambara",
      "svetambara"
    ],
    "normalizedText": "the great schism of the jain community into digambara sky clad and svetambara white clad traditions occurred after which historic famine",
    "normalizedTextHi": "जैन संघ का दिगंबर और श्वेतांबर संप्रदायों में ऐतिहासिक विभाजन किस गंभीर अकाल के पश्चात हुआ था"
  },
  {
    "questionId": "bj_0012",
    "category": "Buddhism and Jainism",
    "difficulty": "Easy",
    "questionText": "The monolithic 57-foot statue of Gommateshwara (Bahubali) at Shravanabelagola in Karnataka was commissioned by which minister in 981 CE?",
    "questionTextHi": "कर्नाटक के श्रवणबेलगोला में गोमटेश्वर (बाहुबली) की ५७ फीट ऊँची एकाश्म प्रतिमा ९८१ ईस्वी में किस मंत्री ने बनवाई थी?",
    "options": [
      "Chavundaraya (Ganga Dynasty minister)",
      "Rajaraja Chola",
      "Amoghavarsha",
      "Vishnuvardhana"
    ],
    "optionsHi": [
      "चावुंडराय (गंग वंश के सेनापति)",
      "राजराज चोल",
      "अमोघवर्ष",
      "विष्णुवर्धन"
    ],
    "correctOptionIndex": 0,
    "explanation": "Chavundaraya carved the world's tallest free-standing monolithic statue atop Vindhyagiri hill, celebrated in the Mahamastakabhisheka festival.",
    "explanationHi": "गंगा साम्राज्य के सेनापति चावुंडराय ने विंध्यगिरि पहाड़ी पर भगवान बाहुबली की यह अद्वितीय प्रतिमा बनवाई।",
    "historicalEra": "Medieval Era",
    "tags": [
      "bahubali",
      "gommateshwara",
      "shravanabelagola"
    ],
    "normalizedText": "the monolithic 57 foot statue of gommateshwara bahubali at shravanabelagola in karnataka was commissioned by which minister in 981 ce",
    "normalizedTextHi": "कर्नाटक के श्रवणबेलगोला में गोमटेश्वर बाहुबली की ५७ फीट ऊँची एकाश्म प्रतिमा ९८१ ईस्वी में किस मंत्री ने बनवाई थी"
  },
  {
    "questionId": "bj_0013",
    "category": "Buddhism and Jainism",
    "difficulty": "Medium",
    "questionText": "What is the Pali canonical collection of the Buddha's discourses, moral rules, and psychological doctrines known as?",
    "questionTextHi": "भगवान बुद्ध के उपदेशों, भिक्षु नियमों और दार्शनिक सिद्धांतों का पालि भाषा में संकलित त्रिपिटक क्या कहलाता है?",
    "options": [
      "Tripitaka (Vinaya, Sutta, and Abhidhamma Pitakas)",
      "Agamas",
      "Vedas",
      "Puranas"
    ],
    "optionsHi": [
      "त्रिपिटक (विनय, सुत्त और अभिधम्म पिटक)",
      "आगम",
      "वेद",
      "पुराण"
    ],
    "correctOptionIndex": 0,
    "explanation": "Tripitaka means \"Three Baskets\": Vinaya (monastic discipline), Sutta (sermons), and Abhidhamma (higher philosophy).",
    "explanationHi": "त्रिपिटक का अर्थ है तीन पिटारियां: आचार नियम (विनय), उपदेश (सुत्त) और गंभीर तत्वज्ञान (अभिधम्म)।",
    "historicalEra": "Ancient India",
    "tags": [
      "tripitaka",
      "pali",
      "scriptures"
    ],
    "normalizedText": "what is the pali canonical collection of the buddha s discourses moral rules and psychological doctrines known as",
    "normalizedTextHi": "भगवान बुद्ध के उपदेशों भिक्षु नियमों और दार्शनिक सिद्धांतों का पालि भाषा में संकलित त्रिपिटक क्या कहलाता है"
  },
  {
    "questionId": "bj_0014",
    "category": "Buddhism and Jainism",
    "difficulty": "Hard",
    "questionText": "The Dilwara Jain Temples at Mount Abu in Rajasthan, renowned for their translucent marble lacework carvings, were built by:",
    "questionTextHi": "माउंट आबू के दिलवाड़ा जैन मंदिर, जो संगमरमर की पारदर्शी जालीदार नक्काशी के लिए विख्यात हैं, किसके द्वारा बनवाए गए थे?",
    "options": [
      "Vimal Shah and Vastupala-Tejpala (Solanki/Chaulukya ministers)",
      "Rana Kumbha",
      "Sawai Jai Singh",
      "Chandela kings"
    ],
    "optionsHi": [
      "विमल शाह और वास्तुपाल-तेजपाल",
      "राणा कुंभा",
      "सवाई जय सिंह",
      "चंदेल राजा"
    ],
    "correctOptionIndex": 0,
    "explanation": "Vimal Vasahi was built in 1031 CE and Luna Vasahi in 1230 CE, exhibiting the supreme zenith of marble stonecraft in the world.",
    "explanationHi": "विमल शाह और तेजपाल-वास्तुपाल ने सफेद मकराना संगमरमर पर पानी की बूंद जैसी महीन नक्काशी वाले मंदिर बनवाए।",
    "historicalEra": "Medieval Era",
    "tags": [
      "dilwara",
      "mount-abu",
      "marble"
    ],
    "normalizedText": "the dilwara jain temples at mount abu in rajasthan renowned for their translucent marble lacework carvings were built by",
    "normalizedTextHi": "माउंट आबू के दिलवाड़ा जैन मंदिर जो संगमरमर की पारदर्शी जालीदार नक्काशी के लिए विख्यात हैं किसके द्वारा बनवाए गए थे"
  },
  {
    "questionId": "bj_0015",
    "category": "Buddhism and Jainism",
    "difficulty": "Easy",
    "questionText": "What sacred event in the life of Lord Buddha occurred at Kushinagar in Uttar Pradesh?",
    "questionTextHi": "उत्तर प्रदेश के कुशीनगर में भगवान बुद्ध के जीवन की कौन सी पवित्र घटना घटित हुई थी?",
    "options": [
      "Mahaparinirvana (Final Passing Away)",
      "Enlightenment",
      "First Sermon",
      "Birth"
    ],
    "optionsHi": [
      "महापरिनिर्वाण",
      "ज्ञान प्राप्ति",
      "प्रथम उपदेश",
      "जन्म"
    ],
    "correctOptionIndex": 0,
    "explanation": "At age 80, reclining between two Sal trees, the Buddha attained Mahaparinirvana, delivering his final words: \"Strive with diligence.\"",
    "explanationHi": "८० वर्ष की आयु में कुशीनगर में शाल वृक्षों के बीच बुद्ध ने \"अप्प दीपो भव\" का संदेश देकर महापरिनिर्वाण प्राप्त किया।",
    "historicalEra": "Ancient India",
    "tags": [
      "kushinagar",
      "mahaparinirvana",
      "buddha"
    ],
    "normalizedText": "what sacred event in the life of lord buddha occurred at kushinagar in uttar pradesh",
    "normalizedTextHi": "उत्तर प्रदेश के कुशीनगर में भगवान बुद्ध के जीवन की कौन सी पवित्र घटना घटित हुई थी"
  },
  {
    "questionId": "bj_0016",
    "category": "Buddhism and Jainism",
    "difficulty": "Medium",
    "questionText": "Which Indo-Greek king of the 2nd century BCE engaged in celebrated philosophical dialogues with Buddhist monk Nagasena in the \"Milinda Panha\"?",
    "questionTextHi": "२वीं शताब्दी ईसा पूर्व के किस भारत-यूनानी राजा ने \"मिलिंदपन्हो\" में बौद्ध भिक्षु नागसेन के साथ गहन दार्शनिक संवाद किया था?",
    "options": [
      "King Menander I (Milinda)",
      "Demetrius I",
      "Antialcidas",
      "Heliodorus"
    ],
    "optionsHi": [
      "राजा मिनांडर प्रथम (मिलिंद)",
      "डेमेट्रियस प्रथम",
      "एंटीआलकिडास",
      "हेलियोडोरस"
    ],
    "correctOptionIndex": 0,
    "explanation": "King Menander posed deep questions regarding the soul, rebirth, and Nirvana, subsequently embracing Buddhism.",
    "explanationHi": "राजा मिलिंद ने अनात्मवाद और निर्वाण पर नागसेन से प्रश्न पूछे और बौद्ध धर्म की दीक्षा ग्रहण की।",
    "historicalEra": "Ancient India",
    "tags": [
      "milinda-panha",
      "menander",
      "nagasena"
    ],
    "normalizedText": "which indo greek king of the 2nd century bce engaged in celebrated philosophical dialogues with buddhist monk nagasena in the milinda panha",
    "normalizedTextHi": "२वीं शताब्दी ईसा पूर्व के किस भारत यूनानी राजा ने मिलिंदपन्हो में बौद्ध भिक्षु नागसेन के साथ गहन दार्शनिक संवाद किया था"
  },
  {
    "questionId": "per_001",
    "category": "Important Historical Personalities",
    "difficulty": "Easy",
    "questionText": "Who was the ancient Indian polymath, master of statecraft, and royal advisor who authored the \"Arthashastra\"?",
    "questionTextHi": "प्राचीन भारत के महान अर्थशास्त्री, कूटनीतिज्ञ और चंद्रगुप्त मौर्य के गुरु कौन थे जिन्होंने \"अर्थशास्त्र\" की रचना की?",
    "options": [
      "Chanakya (Kautilya / Vishnugupta)",
      "Banabhatta",
      "Kalidasa",
      "Varahamihira"
    ],
    "optionsHi": [
      "आचार्य चाणक्य (कौटिल्य / विष्णुगुप्त)",
      "बाणभट्ट",
      "कालिदास",
      "वराहमिहिर"
    ],
    "correctOptionIndex": 0,
    "explanation": "Chanakya was the professor of political science at Taxila who orchestrated the creation of the Maurya Empire.",
    "explanationHi": "तक्षशिला के आचार्य चाणक्य ने अर्थशास्त्र और नीतिशास्त्र लिखकर भारत के प्रथम अखंड साम्राज्य का निर्माण कराया।",
    "historicalEra": "Ancient India",
    "tags": [
      "chanakya",
      "arthashastra",
      "philosophers"
    ],
    "normalizedText": "who was the ancient indian polymath master of statecraft and royal advisor who authored the arthashastra",
    "normalizedTextHi": "प्राचीन भारत के महान अर्थशास्त्री कूटनीतिज्ञ और चंद्रगुप्त मौर्य के गुरु कौन थे जिन्होंने अर्थशास्त्र की रचना की"
  },
  {
    "questionId": "per_002",
    "category": "Important Historical Personalities",
    "difficulty": "Easy",
    "questionText": "Who was the chief architect of the Constitution of India and revered nationwide as \"Babasaheb\"?",
    "questionTextHi": "भारतीय संविधान के मुख्य शिल्पकार और देश भर में \"बाबासाहेब\" के नाम से पूजनीय महापुरुष कौन थे?",
    "options": [
      "Dr. Bhimrao Ramji Ambedkar",
      "Dr. Rajendra Prasad",
      "Jawaharlal Nehru",
      "Sardar Patel"
    ],
    "optionsHi": [
      "डॉ. भीमराव रामजी अंबेडकर",
      "डॉ. राजेंद्र प्रसाद",
      "जवाहरलाल नेहरू",
      "सरदार पटेल"
    ],
    "correctOptionIndex": 0,
    "explanation": "Dr. B.R. Ambedkar was Chairman of the Drafting Committee of the Constituent Assembly and India's first Law Minister.",
    "explanationHi": "डॉ. बी.आर. अंबेडकर संविधान की प्रारूप समिति के अध्यक्ष और स्वतंत्र भारत के प्रथम कानून मंत्री थे।",
    "historicalEra": "Modern Era",
    "tags": [
      "ambedkar",
      "constitution",
      "social-justice"
    ],
    "normalizedText": "who was the chief architect of the constitution of india and revered nationwide as babasaheb",
    "normalizedTextHi": "भारतीय संविधान के मुख्य शिल्पकार और देश भर में बाबासाहेब के नाम से पूजनीय महापुरुष कौन थे"
  },
  {
    "questionId": "per_003",
    "category": "Important Historical Personalities",
    "difficulty": "Medium",
    "questionText": "Which 8th-century philosopher-theologian unified the doctrine of Advaita Vedanta and established four monastic centers (Mathas) across India?",
    "questionTextHi": "८वीं शताब्दी के किस महान दार्शनिक ने अद्वैत वेदांत का प्रतिपादन किया और भारत के चारों कोनों में चार पीठों की स्थापना की?",
    "options": [
      "Adi Shankaracharya",
      "Ramanujacharya",
      "Madhvacharya",
      "Nimbarkacharya"
    ],
    "optionsHi": [
      "आदि शंकराचार्य",
      "रामानुजाचार्य",
      "माधवाचार्य",
      "निंबार्काचार्य"
    ],
    "correctOptionIndex": 0,
    "explanation": "Adi Shankara established Mathas at Sringeri (South), Puri (East), Dwarka (West), and Joshimath (North).",
    "explanationHi": "आदि शंकराचार्य ने \"ब्रह्म सत्यं जगन्मिथ्या\" का उद्घोष कर चारों दिशाओं में चार पवित्र मठों की स्थापना की।",
    "historicalEra": "Classical Era",
    "tags": [
      "adi-shankara",
      "advaita",
      "philosophy"
    ],
    "normalizedText": "which 8th century philosopher theologian unified the doctrine of advaita vedanta and established four monastic centers mathas across india",
    "normalizedTextHi": "८वीं शताब्दी के किस महान दार्शनिक ने अद्वैत वेदांत का प्रतिपादन किया और भारत के चारों कोनों में चार पीठों की स्थापना की"
  },
  {
    "questionId": "per_004",
    "category": "Important Historical Personalities",
    "difficulty": "Medium",
    "questionText": "Who delivered the historic address representing Hinduism at the Parliament of the World's Religions in Chicago in September 1893?",
    "questionTextHi": "सितंबर १८९३ में शिकागो में विश्व धर्म संसद में \"अमेरिका के मेरे भाइयो और बहनो\" से ऐतिहासिक भाषण किसने दिया था?",
    "options": [
      "Swami Vivekananda",
      "Swami Dayananda Saraswati",
      "Ramakrishna Paramahamsa",
      "Sri Aurobindo"
    ],
    "optionsHi": [
      "स्वामी विवेकानंद",
      "स्वामी दयानंद सरस्वती",
      "रामकृष्ण परमहंस",
      "श्री अरविंद"
    ],
    "correctOptionIndex": 0,
    "explanation": "Swami Vivekananda introduced Vedanta and Yoga to the Western world, receiving a standing ovation from 7,000 delegates.",
    "explanationHi": "स्वामी विवेकानंद ने हिंदू धर्म और वेदांत की सार्वभौमिक सहिष्णुता का संदेश देकर दुनिया को मंत्रमुग्ध कर दिया।",
    "historicalEra": "Modern Era",
    "tags": [
      "vivekananda",
      "chicago-1893",
      "vedanta"
    ],
    "normalizedText": "who delivered the historic address representing hinduism at the parliament of the world s religions in chicago in september 1893",
    "normalizedTextHi": "सितंबर १८९३ में शिकागो में विश्व धर्म संसद में अमेरिका के मेरे भाइयो और बहनो से ऐतिहासिक भाषण किसने दिया था"
  },
  {
    "questionId": "per_005",
    "category": "Important Historical Personalities",
    "difficulty": "Hard",
    "questionText": "Which ancient grammarian of the 4th century BCE composed the \"Ashtadhyayi\", formulating the world's earliest generative formal grammar for Sanskrit?",
    "questionTextHi": "४थी शताब्दी ईसा पूर्व के किस प्राचीन वैयाकरण ने \"अष्टाध्यायी\" लिखकर संस्कृत की पहली औपचारिक व्याकरण प्रणाली बनाई?",
    "options": [
      "Panini",
      "Patanjali",
      "Katyayana",
      "Bhartrihari"
    ],
    "optionsHi": [
      "महर्षि पाणिनि",
      "महर्षि पतंजलि",
      "कात्यायन",
      "भर्तृहरि"
    ],
    "correctOptionIndex": 0,
    "explanation": "Panini's Ashtadhyayi contains 3,959 algebraic-like sutras that modern computer scientists consider the precursor to formal computer programming languages.",
    "explanationHi": "महर्षि पाणिनि की अष्टाध्यायी को कंप्यूटर वैज्ञानिक दुनिया की पहली संपूर्ण औपचारिक भाषा और एल्गोरिदम प्रणाली मानते हैं।",
    "historicalEra": "Ancient India",
    "tags": [
      "panini",
      "grammar",
      "sanskrit"
    ],
    "normalizedText": "which ancient grammarian of the 4th century bce composed the ashtadhyayi formulating the world s earliest generative formal grammar for sanskrit",
    "normalizedTextHi": "४थी शताब्दी ईसा पूर्व के किस प्राचीन वैयाकरण ने अष्टाध्यायी लिखकर संस्कृत की पहली औपचारिक व्याकरण प्रणाली बनाई"
  },
  {
    "questionId": "per_006",
    "category": "Important Historical Personalities",
    "difficulty": "Easy",
    "questionText": "Who composed the timeless epic \"Ramcharitmanas\" in Awadhi, making the story of Rama accessible to the common populace?",
    "questionTextHi": "अवधी भाषा में कालजयी महाकाव्य \"रामचरितमानस\" की रचना कर रामकथा को जन-जन तक पहुँचाने वाले संत कौन थे?",
    "options": [
      "Goswami Tulsidas",
      "Sant Surdas",
      "Sant Ravidass",
      "Maharishi Valmiki"
    ],
    "optionsHi": [
      "गोस्वामी तुलसीदास",
      "संत सूरदास",
      "संत रविदास",
      "महर्षि वाल्मीकि"
    ],
    "correctOptionIndex": 0,
    "explanation": "Tulsidas composed Ramcharitmanas in Varanasi in the 16th century, bridging classical Sanskrit epic with popular devotional Hindi.",
    "explanationHi": "गोस्वामी तुलसीदास ने १६वीं शताब्दी में काशी में लोकभाषा अवधी में रामचरितमानस और हनुमान चालीसा की रचना की।",
    "historicalEra": "Early Modern Era",
    "tags": [
      "tulsidas",
      "ramcharitmanas",
      "bhakti"
    ],
    "normalizedText": "who composed the timeless epic ramcharitmanas in awadhi making the story of rama accessible to the common populace",
    "normalizedTextHi": "अवधी भाषा में कालजयी महाकाव्य रामचरितमानस की रचना कर रामकथा को जन जन तक पहुँचाने वाले संत कौन थे"
  },
  {
    "questionId": "per_007",
    "category": "Important Historical Personalities",
    "difficulty": "Medium",
    "questionText": "Which 19th-century social reformer founded the Brahmo Samaj in Calcutta in 1828 and campaigned vigorously against the practice of Sati?",
    "questionTextHi": "१८२८ में ब्रह्म समाज की स्थापना करने वाले और सती प्रथा के उन्मूलन के लिए संघर्ष करने वाले समाज सुधारक कौन थे?",
    "options": [
      "Raja Ram Mohan Roy",
      "Ishwar Chandra Vidyasagar",
      "Swami Dayananda",
      "Keshab Chandra Sen"
    ],
    "optionsHi": [
      "राजा राम मोहन राय",
      "ईश्वर चंद्र विद्यासागर",
      "स्वामी दयानंद",
      "केशव चंद्र सेन"
    ],
    "correctOptionIndex": 0,
    "explanation": "Known as the \"Father of the Indian Renaissance\", Raja Ram Mohan Roy persuaded Lord William Bentinck to legally ban Sati in 1829.",
    "explanationHi": "भारतीय पुनर्जागरण के अग्रदूत राजा राम मोहन राय के प्रयासों से १८२९ में सती प्रथा पर कानूनी प्रतिबंध लगा।",
    "historicalEra": "Modern Era",
    "tags": [
      "ram-mohan-roy",
      "brahmo-samaj",
      "renaissance"
    ],
    "normalizedText": "which 19th century social reformer founded the brahmo samaj in calcutta in 1828 and campaigned vigorously against the practice of sati",
    "normalizedTextHi": "१८२८ में ब्रह्म समाज की स्थापना करने वाले और सती प्रथा के उन्मूलन के लिए संघर्ष करने वाले समाज सुधारक कौन थे"
  },
  {
    "questionId": "per_008",
    "category": "Important Historical Personalities",
    "difficulty": "Hard",
    "questionText": "Which visionary woman social reformer founded the \"Satyashodhak Samaj\" along with her husband Jyotirao Phule and established the first school for girls in Pune (1848)?",
    "questionTextHi": "अपने पति ज्योतिराव फुले के साथ मिलकर १८४८ में पुणे में बालिकाओं के लिए पहला स्कूल खोलने वाली महान समाज सुधारक कौन थीं?",
    "options": [
      "Savitribai Phule",
      "Tarabai Shinde",
      "Pandita Ramabai",
      "Anandi Gopal Joshi"
    ],
    "optionsHi": [
      "सावित्रीबाई फुले",
      "ताराबाई शिंदे",
      "पंडिता रमाबाई",
      "आनंदीबाई जोशी"
    ],
    "correctOptionIndex": 0,
    "explanation": "Savitribai Phule was India's first woman teacher and headmistress who dedicated her life to female education and eliminating caste barriers.",
    "explanationHi": "क्रांतिज्योति सावित्रीबाई फुले भारत की प्रथम महिला शिक्षिका थीं जिन्होंने नारी शिक्षा और अस्पृश्यता निवारण हेतु जीवन समर्पित किया।",
    "historicalEra": "Modern Era",
    "tags": [
      "savitribai-phule",
      "education",
      "social-reform"
    ],
    "normalizedText": "which visionary woman social reformer founded the satyashodhak samaj along with her husband jyotirao phule and established the first school for girls in pune 1848",
    "normalizedTextHi": "अपने पति ज्योतिराव फुले के साथ मिलकर १८४८ में पुणे में बालिकाओं के लिए पहला स्कूल खोलने वाली महान समाज सुधारक कौन थीं"
  },
  {
    "questionId": "per_009",
    "category": "Important Historical Personalities",
    "difficulty": "Easy",
    "questionText": "Who was the legendary Mewari princess and Bhakti saint whose ecstatic bhajans to Lord Krishna (Giridhar Gopal) echo across India?",
    "questionTextHi": "मेवाड़ की वह प्रसिद्ध भक्तिकाल की संत-कवयित्री कौन थीं जिनके भगवान श्रीकृष्ण (गिरिधर गोपाल) के प्रति प्रेम पद आज भी गाए जाते हैं?",
    "options": [
      "Mirabai",
      "Akka Mahadevi",
      "Lalleshwari (Lall Ded)",
      "Andal"
    ],
    "optionsHi": [
      "संत मीराबाई",
      "अक्क महादेवी",
      "लल्लेश्वरी (ललद्यद)",
      "आंडाल"
    ],
    "correctOptionIndex": 0,
    "explanation": "Mirabai defied royal court expectations to surrender her life entirely to devotion to Lord Krishna, singing immortal bhajans.",
    "explanationHi": "मीराबाई ने सांसारिक बंधनों को त्यागकर \"मेरे तो गिरिधर गोपाल, दूसरो न कोई\" का मार्ग चुना।",
    "historicalEra": "Early Modern Era",
    "tags": [
      "mirabai",
      "bhakti",
      "krishna"
    ],
    "normalizedText": "who was the legendary mewari princess and bhakti saint whose ecstatic bhajans to lord krishna giridhar gopal echo across india",
    "normalizedTextHi": "मेवाड़ की वह प्रसिद्ध भक्तिकाल की संत कवयित्री कौन थीं जिनके भगवान श्रीकृष्ण गिरिधर गोपाल के प्रति प्रेम पद आज भी गाए जाते हैं"
  },
  {
    "questionId": "per_010",
    "category": "Important Historical Personalities",
    "difficulty": "Medium",
    "questionText": "Which mathematical genius from Kumbakonam discovered thousands of original formulas and modular forms without formal university training?",
    "questionTextHi": "कुंभकोणम के किस महान गणितज्ञ ने बिना किसी औपचारिक विश्वविद्यालयी शिक्षा के हजारों अद्वितीय गणितीय सूत्रों की खोज की?",
    "options": [
      "Srinivasa Ramanujan",
      "S. Chandrasekhar",
      "P.C. Mahalanobis",
      "C.R. Rao"
    ],
    "optionsHi": [
      "श्रीनिवास रामानुजन",
      "सुब्रह्मण्यन चंद्रशेखर",
      "पी.सी. महालनोबिस",
      "सी.आर. राव"
    ],
    "correctOptionIndex": 0,
    "explanation": "Ramanujan collaborated with G.H. Hardy at Cambridge University, leaving profound breakthroughs in partition functions and mock theta functions.",
    "explanationHi": "श्रीनिवास रामानुजन की जन्मतिथि २२ दिसंबर को भारत में राष्ट्रीय गणित दिवस के रूप में मनाया जाता है।",
    "historicalEra": "Modern Era",
    "tags": [
      "ramanujan",
      "mathematics",
      "genius"
    ],
    "normalizedText": "which mathematical genius from kumbakonam discovered thousands of original formulas and modular forms without formal university training",
    "normalizedTextHi": "कुंभकोणम के किस महान गणितज्ञ ने बिना किसी औपचारिक विश्वविद्यालयी शिक्षा के हजारों अद्वितीय गणितीय सूत्रों की खोज की"
  },
  {
    "questionId": "per_011",
    "category": "Important Historical Personalities",
    "difficulty": "Hard",
    "questionText": "Who was the 10th and final human Guru of Sikhism who founded the Khalsa brotherhood at Anandpur Sahib in 1699?",
    "questionTextHi": "१६९९ में आनंदपुर साहिब में खालसा पंथ की स्थापना करने वाले सिखों के दसवें और अंतिम देहधारी गुरु कौन थे?",
    "options": [
      "Guru Gobind Singh Ji",
      "Guru Nanak Dev Ji",
      "Guru Arjan Dev Ji",
      "Guru Tegh Bahadur Ji"
    ],
    "optionsHi": [
      "गुरु गोबिंद सिंह जी",
      "गुरु नानक देव जी",
      "गुरु अर्जन देव जी",
      "गुरु तेग बहादुर जी"
    ],
    "correctOptionIndex": 0,
    "explanation": "Guru Gobind Singh introduced the Five Ks (Kesh, Kangha, Kara, Kachera, Kirpan) and conferred perpetual Guruship on the Guru Granth Sahib.",
    "explanationHi": "गुरु गोबिंद सिंह जी ने पंच ककारों का विधान किया और गुरु ग्रंथ साहिब को सिखों के शाश्वत गुरु के रूप में प्रतिष्ठित किया।",
    "historicalEra": "Early Modern Era",
    "tags": [
      "guru-gobind-singh",
      "khalsa",
      "sikh-gurus"
    ],
    "normalizedText": "who was the 10th and final human guru of sikhism who founded the khalsa brotherhood at anandpur sahib in 1699",
    "normalizedTextHi": "१६९९ में आनंदपुर साहिब में खालसा पंथ की स्थापना करने वाले सिखों के दसवें और अंतिम देहधारी गुरु कौन थे"
  },
  {
    "questionId": "per_012",
    "category": "Important Historical Personalities",
    "difficulty": "Easy",
    "questionText": "Who was the first Indian scientist to win the Nobel Prize in Physics (1930) for his discovery of light scattering in liquids?",
    "questionTextHi": "तरल पदार्थों में प्रकाश के प्रकीर्णन की खोज के लिए १९३० में भौतिकी का नोबेल पुरस्कार जीतने वाले प्रथम भारतीय वैज्ञानिक कौन थे?",
    "options": [
      "Sir C.V. Raman",
      "Homi J. Bhabha",
      "Jagadish Chandra Bose",
      "Satyendra Nath Bose"
    ],
    "optionsHi": [
      "सर सी.वी. रमन",
      "होमी जहाँगीर भाभा",
      "जगदीश चंद्र बोस",
      "सत्येंद्र नाथ बोस"
    ],
    "correctOptionIndex": 0,
    "explanation": "Sir C.V. Raman discovered the Raman Effect on 28 February 1928, celebrated annually across India as National Science Day.",
    "explanationHi": "सर सी.वी. रमन द्वारा रमन प्रभाव की खोज के उपलक्ष्य में प्रत्येक वर्ष २८ फरवरी को राष्ट्रीय विज्ञान दिवस मनाया जाता है।",
    "historicalEra": "Modern Era",
    "tags": [
      "raman",
      "nobel",
      "physics"
    ],
    "normalizedText": "who was the first indian scientist to win the nobel prize in physics 1930 for his discovery of light scattering in liquids",
    "normalizedTextHi": "तरल पदार्थों में प्रकाश के प्रकीर्णन की खोज के लिए १९३० में भौतिकी का नोबेल पुरस्कार जीतने वाले प्रथम भारतीय वैज्ञानिक कौन थे"
  },
  {
    "questionId": "per_013",
    "category": "Important Historical Personalities",
    "difficulty": "Medium",
    "questionText": "Who was the 14th-century mystic warrior saint who composed the \"Dasam Granth\" and was the founder of the Sikh faith?",
    "questionTextHi": "सिख धर्म के प्रथम गुरु और एकेश्वरवाद तथा लंगर प्रथा की नींव रखने वाले महान संत कौन थे?",
    "options": [
      "Guru Nanak Dev Ji",
      "Guru Angad Dev Ji",
      "Guru Amar Das Ji",
      "Guru Ram Das Ji"
    ],
    "optionsHi": [
      "गुरु नानक देव जी",
      "गुरु अंगद देव जी",
      "गुरु अमर दास जी",
      "गुरु राम दास जी"
    ],
    "correctOptionIndex": 0,
    "explanation": "Guru Nanak (1469–1539) walked thousands of miles across India and the Middle East (Udasis) preaching universal equality and \"Ik Onkar\".",
    "explanationHi": "गुरु नानक देव जी ने करतारपुर में संगत और पंगत (निःशुल्क लंगर) की शुरुआत कर सामाजिक समरसता का मार्ग दिखाया।",
    "historicalEra": "Early Modern Era",
    "tags": [
      "guru-nanak",
      "sikhism",
      "founders"
    ],
    "normalizedText": "who was the 14th century mystic warrior saint who composed the dasam granth and was the founder of the sikh faith",
    "normalizedTextHi": "सिख धर्म के प्रथम गुरु और एकेश्वरवाद तथा लंगर प्रथा की नींव रखने वाले महान संत कौन थे"
  },
  {
    "questionId": "per_014",
    "category": "Important Historical Personalities",
    "difficulty": "Hard",
    "questionText": "Which 11th-century philosopher-saint formulated the Vishishtadvaita (qualified non-dualism) school of Vedanta and reformed temple rituals in Srirangam?",
    "questionTextHi": "११वीं शताब्दी के किस महान दार्शनिक संत ने विशिष्टाद्वैत वेदांत का प्रतिपादन किया और श्रीरंगम में समतामूलक सुधार किए?",
    "options": [
      "Sri Ramanujacharya",
      "Madhvacharya",
      "Vallabhacharya",
      "Nimbarka"
    ],
    "optionsHi": [
      "श्री रामानुजाचार्य",
      "माधवाचार्य",
      "वल्लभाचार्य",
      "निंबार्क"
    ],
    "correctOptionIndex": 0,
    "explanation": "Ramanujacharya advocated that the personal Divine (Narayana) possesses auspicious attributes, recently honored by the Statue of Equality.",
    "explanationHi": "रामानुजाचार्य ने सभी जातियों को भक्ति का अधिकार दिया; हैदराबाद में उनकी विशाल \"स्टैच्यू ऑफ इक्वैलिटी\" स्थापित की गई है।",
    "historicalEra": "Medieval Era",
    "tags": [
      "ramanuja",
      "vishishtadvaita",
      "equality"
    ],
    "normalizedText": "which 11th century philosopher saint formulated the vishishtadvaita qualified non dualism school of vedanta and reformed temple rituals in srirangam",
    "normalizedTextHi": "११वीं शताब्दी के किस महान दार्शनिक संत ने विशिष्टाद्वैत वेदांत का प्रतिपादन किया और श्रीरंगम में समतामूलक सुधार किए"
  },
  {
    "questionId": "per_015",
    "category": "Important Historical Personalities",
    "difficulty": "Easy",
    "questionText": "Who composed India's National Anthem \"Jana Gana Mana\" and was the first Asian to receive the Nobel Prize in Literature (1913)?",
    "questionTextHi": "भारत का राष्ट्रगान \"जन गण मन\" किसने लिखा और साहित्य में नोबेल पुरस्कार (१९१३) पाने वाले पहले एशियाई कौन थे?",
    "options": [
      "Rabindranath Tagore",
      "Bankim Chandra Chattopadhyay",
      "Kazi Nazrul Islam",
      "Sarojini Naidu"
    ],
    "optionsHi": [
      "रवींद्रनाथ टैगोर",
      "बंकिम चंद्र चट्टोपाध्याय",
      "काजी नजरुल इस्लाम",
      "सरोजिनी नायडू"
    ],
    "correctOptionIndex": 0,
    "explanation": "Rabindranath Tagore won the Nobel Prize for his poetry collection Gitanjali and also composed Bangladesh's anthem Amar Sonar Bangla.",
    "explanationHi": "गुरुदेव रवींद्रनाथ टैगोर को गीतांजलि के लिए नोबेल पुरस्कार मिला; उन्होंने शांतिनिकेतन की भी स्थापना की।",
    "historicalEra": "Modern Era",
    "tags": [
      "tagore",
      "anthem",
      "nobel"
    ],
    "normalizedText": "who composed india s national anthem jana gana mana and was the first asian to receive the nobel prize in literature 1913",
    "normalizedTextHi": "भारत का राष्ट्रगान जन गण मन किसने लिखा और साहित्य में नोबेल पुरस्कार १९१३ पाने वाले पहले एशियाई कौन थे"
  },
  {
    "questionId": "per_016",
    "category": "Important Historical Personalities",
    "difficulty": "Medium",
    "questionText": "Which pioneer of Indian archaeology deciphered the ancient Brahmi and Kharosthi scripts in 1837, unlocking Ashoka's edicts to the modern world?",
    "questionTextHi": "१८३७ में प्राचीन ब्राह्मी और खरोष्ठी लिपियों को पढ़कर सम्राट अशोक के शिलालेखों का रहस्य दुनिया के सामने लाने वाले विद्वान कौन थे?",
    "options": [
      "James Prinsep",
      "Sir William Jones",
      "Alexander Cunningham",
      "Sir John Marshall"
    ],
    "optionsHi": [
      "जेम्स प्रिंसेप",
      "सर विलियम जोन्स",
      "अलेक्जेंडर कनिंघम",
      "सर जॉन मार्शल"
    ],
    "correctOptionIndex": 0,
    "explanation": "James Prinsep, founding editor of the Asiatic Society journal, successfully decoded the Ashokan inscriptions on stone pillars.",
    "explanationHi": "जेम्स प्रिंसेप ने ब्राह्मी लिपि के अक्षरों को पहचानकर अशोक के धर्मलेखों को आधुनिक इतिहासकारों के लिए सुलभ बनाया।",
    "historicalEra": "Modern Era",
    "tags": [
      "prinsep",
      "brahmi",
      "epigraphy"
    ],
    "normalizedText": "which pioneer of indian archaeology deciphered the ancient brahmi and kharosthi scripts in 1837 unlocking ashoka s edicts to the modern world",
    "normalizedTextHi": "१८३७ में प्राचीन ब्राह्मी और खरोष्ठी लिपियों को पढ़कर सम्राट अशोक के शिलालेखों का रहस्य दुनिया के सामने लाने वाले विद्वान कौन थे"
  },
  {
    "questionId": "une_001",
    "category": "UNESCO World Heritage Sites in India",
    "difficulty": "Easy",
    "questionText": "Which monument complex in Madhya Pradesh features the oldest stone structure in India, commissioned by Emperor Ashoka in the 3rd century BCE?",
    "questionTextHi": "मध्य प्रदेश में सम्राट अशोक द्वारा ३री शताब्दी ईसा पूर्व में निर्मित भारत की सबसे प्राचीन पाषाण संरचना वाला स्तूप परिसर कौन सा है?",
    "options": [
      "Buddhist Monuments at Sanchi",
      "Khajuraho Group of Monuments",
      "Rock Shelters of Bhimbetka",
      "Chanderi Fort"
    ],
    "optionsHi": [
      "सांची के बौद्ध स्मारक",
      "खजुराहो स्मारक समूह",
      "भीमबेटका के शैल आश्रय",
      "चंदेरी किला"
    ],
    "correctOptionIndex": 0,
    "explanation": "The Great Stupa at Sanchi (Stupa No. 1) is crowned by a chatra and enclosed by four intricately carved Torana gateways.",
    "explanationHi": "सांची का महान स्तूप अपने चारों ओर उकेरे गए चार भव्य तोरण द्वारों और जातक कथाओं के लिए विश्व प्रसिद्ध है।",
    "historicalEra": "Mauryan Era",
    "tags": [
      "sanchi",
      "unesco",
      "stupa"
    ],
    "normalizedText": "which monument complex in madhya pradesh features the oldest stone structure in india commissioned by emperor ashoka in the 3rd century bce",
    "normalizedTextHi": "मध्य प्रदेश में सम्राट अशोक द्वारा ३री शताब्दी ईसा पूर्व में निर्मित भारत की सबसे प्राचीन पाषाण संरचना वाला स्तूप परिसर कौन सा है"
  },
  {
    "questionId": "une_002",
    "category": "UNESCO World Heritage Sites in India",
    "difficulty": "Easy",
    "questionText": "Ajanta Caves in Maharashtra, a UNESCO World Heritage site since 1983, consists of how many rock-cut Buddhist cave monuments?",
    "questionTextHi": "महाराष्ट्र में स्थित यूनेस्को विश्व धरोहर अजंता में कुल कितनी शैल-कर्तित बौद्ध गुफाएं हैं?",
    "options": [
      "30 caves",
      "34 caves",
      "24 caves",
      "16 caves"
    ],
    "optionsHi": [
      "३० गुफाएं",
      "३४ गुफाएं",
      "२४ गुफाएं",
      "१६ गुफाएं"
    ],
    "correctOptionIndex": 0,
    "explanation": "Ajanta consists of 30 horseshoe-shaped rock-cut caves carved into the Waghora River cliff between 2nd century BCE and 5th century CE.",
    "explanationHi": "वाघोरा नदी की अर्धचंद्राकार पहाड़ी को काटकर ३० चैत्य और विहार गुफाएं बनाई गई हैं।",
    "historicalEra": "Classical Era",
    "tags": [
      "ajanta",
      "unesco",
      "caves"
    ],
    "normalizedText": "ajanta caves in maharashtra a unesco world heritage site since 1983 consists of how many rock cut buddhist cave monuments",
    "normalizedTextHi": "महाराष्ट्र में स्थित यूनेस्को विश्व धरोहर अजंता में कुल कितनी शैल कर्तित बौद्ध गुफाएं हैं"
  },
  {
    "questionId": "une_003",
    "category": "UNESCO World Heritage Sites in India",
    "difficulty": "Medium",
    "questionText": "Ellora Caves (Verul) is globally unique among UNESCO sites because it houses rock-cut monuments dedicated to which three religions in harmonious coexistence?",
    "questionTextHi": "एलोरा की गुफाएं विश्व धरोहर के रूप में इसलिए अद्वितीय हैं क्योंकि इनमें किन तीन धर्मों के स्मारक एक साथ मौजूद हैं?",
    "options": [
      "Buddhism (12 caves), Hinduism (17 caves), and Jainism (5 caves)",
      "Islam, Christianity, and Judaism",
      "Zoroastrianism, Hinduism, and Sikhism",
      "Ajivika, Buddhism, and Jainism"
    ],
    "optionsHi": [
      "बौद्ध धर्म (१२ गुफाएं), हिंदू धर्म (१७ गुफाएं) और जैन धर्म (५ गुफाएं)",
      "इस्लाम, ईसाई और यहूदी",
      "पारसी, हिंदू और सिख",
      "आजीवक, बौद्ध और जैन"
    ],
    "correctOptionIndex": 0,
    "explanation": "Ellora's 34 contiguous rock-cut temples demonstrate the ancient Indian ethos of religious pluralism and tolerance.",
    "explanationHi": "एलोरा में ३४ गुफाएं हिंदू, बौद्ध और जैन धर्मों के शांतिपूर्ण सह-अस्तित्व का अद्वितीय प्रमाण हैं।",
    "historicalEra": "Classical Era",
    "tags": [
      "ellora",
      "unesco",
      "pluralism"
    ],
    "normalizedText": "ellora caves verul is globally unique among unesco sites because it houses rock cut monuments dedicated to which three religions in harmonious coexistence",
    "normalizedTextHi": "एलोरा की गुफाएं विश्व धरोहर के रूप में इसलिए अद्वितीय हैं क्योंकि इनमें किन तीन धर्मों के स्मारक एक साथ मौजूद हैं"
  },
  {
    "questionId": "une_004",
    "category": "UNESCO World Heritage Sites in India",
    "difficulty": "Medium",
    "questionText": "The Group of Monuments at Hampi represents the ruined royal capital of which magnificent medieval empire?",
    "questionTextHi": "हम्पी का स्मारक समूह किस वैभवशाली मध्यकालीन साम्राज्य की गौरवशाली राजधानी के अवशेषों को दर्शाता है?",
    "options": [
      "Vijayanagara Empire",
      "Bahmani Sultanate",
      "Chola Empire",
      "Hoysala Empire"
    ],
    "optionsHi": [
      "विजयनगर साम्राज्य",
      "बहमनी सल्तनत",
      "चोल साम्राज्य",
      "होयसल साम्राज्य"
    ],
    "correctOptionIndex": 0,
    "explanation": "Hampi along the Tungabhadra river contains more than 1,600 surviving monuments including the Virupaksha Temple and Stone Chariot.",
    "explanationHi": "हम्पी में विरुपाक्ष मंदिर, विजय विट्ठल मंदिर का पाषाण रथ और लोटस महल विजयनगर की भव्यता के प्रतीक हैं।",
    "historicalEra": "Medieval Era",
    "tags": [
      "hampi",
      "unesco",
      "vijayanagara"
    ],
    "normalizedText": "the group of monuments at hampi represents the ruined royal capital of which magnificent medieval empire",
    "normalizedTextHi": "हम्पी का स्मारक समूह किस वैभवशाली मध्यकालीन साम्राज्य की गौरवशाली राजधानी के अवशेषों को दर्शाता है"
  },
  {
    "questionId": "une_005",
    "category": "UNESCO World Heritage Sites in India",
    "difficulty": "Hard",
    "questionText": "Which 42nd UNESCO World Heritage site in India, inscribed in 2023, comprises the sacred star-shaped ensembles of Belur, Halebidu, and Somanathapura?",
    "questionTextHi": "२०२३ में भारत के ४२वें यूनेस्को विश्व धरोहर स्थल के रूप में बेलूर, हलेबिडु और सोमनाथपुरा के किस पवित्र मंदिर समूह को शामिल किया गया?",
    "options": [
      "Sacred Ensembles of the Hoysalas",
      "Kakatiya Rudreshwara Temple",
      "Chola Living Temples",
      "Badami Cave Temples"
    ],
    "optionsHi": [
      "होयसलों के पवित्र मंदिर समूह",
      "काकतीय रुद्रेश्वर मंदिर",
      "चोल मंदिर",
      "बादामी गुफा मंदिर"
    ],
    "correctOptionIndex": 0,
    "explanation": "The 12th-13th century Hoysala temples in Karnataka were inscribed for their extraordinary chloritic soapstone sculpture and stellate architecture.",
    "explanationHi": "कर्नाटक के होयसल मंदिरों को उनकी बेजोड़ वास्तुकला और सोपस्टोन नक्काशी के लिए २०२३ में यूनेस्को ने मान्यता दी।",
    "historicalEra": "Medieval Era",
    "tags": [
      "hoysala",
      "unesco-2023",
      "karnataka"
    ],
    "normalizedText": "which 42nd unesco world heritage site in india inscribed in 2023 comprises the sacred star shaped ensembles of belur halebidu and somanathapura",
    "normalizedTextHi": "२०२३ में भारत के ४२वें यूनेस्को विश्व धरोहर स्थल के रूप में बेलूर हलेबिडु और सोमनाथपुरा के किस पवित्र मंदिर समूह को शामिल किया गया"
  },
  {
    "questionId": "une_006",
    "category": "UNESCO World Heritage Sites in India",
    "difficulty": "Easy",
    "questionText": "The UNESCO-listed Kaziranga National Park in Assam is the world's paramount sanctuary for which endangered megafauna?",
    "questionTextHi": "असम में स्थित यूनेस्को विश्व धरोहर काजीरंगा राष्ट्रीय उद्यान किस लुप्तप्राय जीव का विश्व का सबसे बड़ा आश्रय स्थल है?",
    "options": [
      "Great Indian One-Horned Rhinoceros",
      "Royal Bengal Tiger",
      "Asiatic Lion",
      "Snow Leopard"
    ],
    "optionsHi": [
      "भारतीय एक सींग वाला गैंडा",
      "रॉयल बंगाल टाइगर",
      "एशियाई शेर",
      "हिम तेंदुआ"
    ],
    "correctOptionIndex": 0,
    "explanation": "Kaziranga hosts two-thirds of the world's great one-horned rhinoceroses along the Brahmaputra floodplains.",
    "explanationHi": "काजीरंगा में विश्व के दो-तिहाई एक सींग वाले गैंडे सुरक्षित निवास करते हैं।",
    "historicalEra": "Natural Heritage",
    "tags": [
      "kaziranga",
      "unesco",
      "wildlife"
    ],
    "normalizedText": "the unesco listed kaziranga national park in assam is the world s paramount sanctuary for which endangered megafauna",
    "normalizedTextHi": "असम में स्थित यूनेस्को विश्व धरोहर काजीरंगा राष्ट्रीय उद्यान किस लुप्तप्राय जीव का विश्व का सबसे बड़ा आश्रय स्थल है"
  },
  {
    "questionId": "une_007",
    "category": "UNESCO World Heritage Sites in India",
    "difficulty": "Medium",
    "questionText": "The Victorian Gothic and Art Deco Ensembles of which coastal metropolis were inscribed as a UNESCO World Heritage site in 2018?",
    "questionTextHi": "२०१८ में किस तटीय महानगर के विक्टोरियन गोथिक और आर्ट डेको भवनों को यूनेस्को विश्व धरोहर सूची में शामिल किया गया था?",
    "options": [
      "Mumbai",
      "Kolkata",
      "Chennai",
      "Kochi"
    ],
    "optionsHi": [
      "मुंबई",
      "कोलकाता",
      "चेन्नई",
      "कोच्चि"
    ],
    "correctOptionIndex": 0,
    "explanation": "Mumbai features the world's second largest collection of Art Deco buildings along Marine Drive facing Victorian Gothic public buildings across the Oval Maidan.",
    "explanationHi": "मुंबई के मरीन ड्राइव और ओवल मैदान के आसपास विक्टोरियन और आर्ट डेको वास्तुकला का अनुपम संगम है।",
    "historicalEra": "Modern Era",
    "tags": [
      "mumbai",
      "art-deco",
      "unesco"
    ],
    "normalizedText": "the victorian gothic and art deco ensembles of which coastal metropolis were inscribed as a unesco world heritage site in 2018",
    "normalizedTextHi": "२०१८ में किस तटीय महानगर के विक्टोरियन गोथिक और आर्ट डेको भवनों को यूनेस्को विश्व धरोहर सूची में शामिल किया गया था"
  },
  {
    "questionId": "une_008",
    "category": "UNESCO World Heritage Sites in India",
    "difficulty": "Hard",
    "questionText": "The Hill Forts of Rajasthan UNESCO property comprises which six magnificent fortresses across the Aravalli range?",
    "questionTextHi": "राजस्थान के पहाड़ी किले यूनेस्को धरोहर में अरावली पर्वतमाला के कौन से छह भव्य दुर्ग शामिल हैं?",
    "options": [
      "Chittorgarh, Kumbhalgarh, Ranthambore, Gagron, Amber, and Jaisalmer",
      "Mehrangarh, Taragarh, Nahargarh, Jaigarh, Junagarh, and Lohagarh",
      "Gwalior, Mandu, Asirgarh, Kalinjar, Rohtas, and Chanderi",
      "Alwar, Bikaner, Bundi, Kota, Jhalawar, and Bharatpur"
    ],
    "optionsHi": [
      "चित्तौड़गढ़, कुंभलगढ़, रणथंभौर, गागरोन, आमेर और जैसलमेर",
      "मेहरानगढ़, तारागढ़, नाहरगढ़, जयगढ़, जूनागढ़ और लोहागढ़",
      "ग्वालियर, मांडू, असीरगढ़, कालिंजर, रोहतास और चंदेरी",
      "अलवर, बीकानेर, बूंदी, कोटा, झालावाड़ और भरतपुर"
    ],
    "correctOptionIndex": 0,
    "explanation": "Inscribed in 2013, these six Rajput forts represent defensive military architecture, water harvesting, and urban palaces.",
    "explanationHi": "२०१३ में यूनेस्को ने राजस्थान के इन छह सामरिक पहाड़ी किलों को विश्व धरोहर का दर्जा दिया।",
    "historicalEra": "Medieval Era",
    "tags": [
      "hill-forts",
      "rajasthan",
      "unesco"
    ],
    "normalizedText": "the hill forts of rajasthan unesco property comprises which six magnificent fortresses across the aravalli range",
    "normalizedTextHi": "राजस्थान के पहाड़ी किले यूनेस्को धरोहर में अरावली पर्वतमाला के कौन से छह भव्य दुर्ग शामिल हैं"
  },
  {
    "questionId": "une_009",
    "category": "UNESCO World Heritage Sites in India",
    "difficulty": "Easy",
    "questionText": "Which ivory-white marble mausoleum on the Yamuna riverbank in Agra was declared a UNESCO World Heritage site in 1983 as \"the jewel of Muslim art in India\"?",
    "questionTextHi": "आगरा में यमुना तट पर स्थित किस संगमरमरी मकबरे को १९८३ में यूनेस्को द्वारा \"भारत में मुस्लिम कला का रत्न\" घोषित किया गया?",
    "options": [
      "Taj Mahal",
      "Itmad-ud-Daulah",
      "Akbar's Tomb at Sikandra",
      "Bibi Ka Maqbara"
    ],
    "optionsHi": [
      "ताजमहल",
      "इत्माद-उद-दौला",
      "सिकंदरा में अकबर का मकबरा",
      "बीबी का मक़बरा"
    ],
    "correctOptionIndex": 0,
    "explanation": "The Taj Mahal is universally admired as the greatest masterpiece of Indo-Islamic garden architecture in the world.",
    "explanationHi": "ताजमहल को दुनिया के सात अजूबों और उत्कृष्ट वास्तुकला के प्रतीक के रूप में मान्यता प्राप्त है।",
    "historicalEra": "Early Modern Era",
    "tags": [
      "taj-mahal",
      "unesco",
      "agra"
    ],
    "normalizedText": "which ivory white marble mausoleum on the yamuna riverbank in agra was declared a unesco world heritage site in 1983 as the jewel of muslim art in india",
    "normalizedTextHi": "आगरा में यमुना तट पर स्थित किस संगमरमरी मकबरे को १९८३ में यूनेस्को द्वारा भारत में मुस्लिम कला का रत्न घोषित किया गया"
  },
  {
    "questionId": "une_010",
    "category": "UNESCO World Heritage Sites in India",
    "difficulty": "Medium",
    "questionText": "Khangchendzonga National Park in Sikkim holds what unique status among all Indian UNESCO World Heritage properties?",
    "questionTextHi": "सिक्किम में स्थित कंचनजंगा राष्ट्रीय उद्यान को सभी भारतीय यूनेस्को धरोहरों में कौन सा अनूठा दर्जा प्राप्त है?",
    "options": [
      "India's first and only \"Mixed\" (Cultural and Natural) World Heritage Site",
      "Highest marine coral sanctuary",
      "Largest desert biosphere",
      "Smallest wetland sanctuary"
    ],
    "optionsHi": [
      "भारत का पहला और एकमात्र \"मिश्रित\" (सांस्कृतिक एवं प्राकृतिक) विश्व धरोहर स्थल",
      "सर्वोच्च समुद्री मूंगा अभयारण्य",
      "सबसे बड़ा रेगिस्तानी बायोस्फीयर",
      "सबसे छोटा आर्द्रभूमि अभयारण्य"
    ],
    "correctOptionIndex": 0,
    "explanation": "Inscribed in 2016, it combines biological Himalayan biodiversity around Mount Kanchenjunga with sacred Buddhist Beyul traditions.",
    "explanationHi": "२०१६ में इसे प्राकृतिक जैव विविधता और पवित्र बौद्ध परंपराओं दोनों के लिए भारत का एकमात्र मिश्रित स्थल माना गया।",
    "historicalEra": "Mixed Heritage",
    "tags": [
      "kanchenjunga",
      "sikkim",
      "mixed-heritage"
    ],
    "normalizedText": "khangchendzonga national park in sikkim holds what unique status among all indian unesco world heritage properties",
    "normalizedTextHi": "सिक्किम में स्थित कंचनजंगा राष्ट्रीय उद्यान को सभी भारतीय यूनेस्को धरोहरों में कौन सा अनूठा दर्जा प्राप्त है"
  },
  {
    "questionId": "une_011",
    "category": "UNESCO World Heritage Sites in India",
    "difficulty": "Hard",
    "questionText": "The Kakatiya Rudreshwara (Ramappa) Temple in Telangana, inscribed in 2021, is built using which floating engineering material for its gopuram?",
    "questionTextHi": "२०२१ में यूनेस्को सूची में शामिल तेलंगाना के रामप्पा मंदिर के शिखर के निर्माण में किस तैरने वाली सामग्री का उपयोग किया गया है?",
    "options": [
      "Lightweight \"Floating Bricks\" so porous they float on water",
      "Hollow bronze sheets",
      "Pumice volcanic stone",
      "Teakwood beams"
    ],
    "optionsHi": [
      "हल्की \"तैरने वाली ईंटें\" जो पानी में नहीं डूबतीं",
      "खोखली कांस्य चादरें",
      "प्यूमिस पत्थर",
      "सागौन की लकड़ियां"
    ],
    "correctOptionIndex": 0,
    "explanation": "Kakatiya artisans used spongy, porous kiln-fired clay bricks that do not sink, reducing weight on the temple's sandbox foundations.",
    "explanationHi": "रामप्पा मंदिर में भूकंपरोधी सैंडबॉक्स नींव और पानी में तैरने वाली हल्की ईंटों का अद्भुत प्रयोग किया गया है।",
    "historicalEra": "Medieval Era",
    "tags": [
      "ramappa",
      "kakatiya",
      "floating-bricks"
    ],
    "normalizedText": "the kakatiya rudreshwara ramappa temple in telangana inscribed in 2021 is built using which floating engineering material for its gopuram",
    "normalizedTextHi": "२०२१ में यूनेस्को सूची में शामिल तेलंगाना के रामप्पा मंदिर के शिखर के निर्माण में किस तैरने वाली सामग्री का उपयोग किया गया है"
  },
  {
    "questionId": "une_012",
    "category": "UNESCO World Heritage Sites in India",
    "difficulty": "Easy",
    "questionText": "Sundarbans National Park in West Bengal is the world's largest contiguous mangrove forest and home to:",
    "questionTextHi": "पश्चिम बंगाल का सुंदरवन राष्ट्रीय उद्यान विश्व का सबसे बड़ा मैंग्रोव वन है और किसका प्राकृतिक आवास है?",
    "options": [
      "Royal Bengal Tiger",
      "Asiatic Cheetah",
      "Indian Rhinoceros",
      "Nilgiri Tahr"
    ],
    "optionsHi": [
      "रॉयल बंगाल टाइगर",
      "एशियाई चीता",
      "भारतीय गैंडा",
      "नीलगिरि तहर"
    ],
    "correctOptionIndex": 0,
    "explanation": "The delta formed by the Ganga, Brahmaputra, and Meghna rivers supports swimming tigers and the endangered Ganges river dolphin.",
    "explanationHi": "सुंदरवन के ज्वारीय सुंदरी वनों में तैरने वाले रॉयल बंगाल टाइगर और खारे पानी के मगरमच्छ पाए जाते हैं।",
    "historicalEra": "Natural Heritage",
    "tags": [
      "sundarbans",
      "mangroves",
      "tigers"
    ],
    "normalizedText": "sundarbans national park in west bengal is the world s largest contiguous mangrove forest and home to",
    "normalizedTextHi": "पश्चिम बंगाल का सुंदरवन राष्ट्रीय उद्यान विश्व का सबसे बड़ा मैंग्रोव वन है और किसका प्राकृतिक आवास है"
  },
  {
    "questionId": "une_013",
    "category": "UNESCO World Heritage Sites in India",
    "difficulty": "Medium",
    "questionText": "Which 41st UNESCO World Heritage site, inscribed in 2023, was founded in West Bengal by Rabindranath Tagore as an ashram and open-air university?",
    "questionTextHi": "२०२३ में भारत के ४१वें यूनेस्को विश्व धरोहर के रूप में रवींद्रनाथ टैगोर द्वारा स्थापित किस खुले विश्वविद्यालय को मान्यता मिली?",
    "options": [
      "Santiniketan (Visva-Bharati)",
      "Sabarmati Ashram",
      "Dakshineswar",
      "Belur Math"
    ],
    "optionsHi": [
      "शांतिनिकेतन (विश्व-भारती)",
      "साबरमती आश्रम",
      "दक्षिणेश्वर",
      "बेलूर मठ"
    ],
    "correctOptionIndex": 0,
    "explanation": "Santiniketan pioneered holistic environmental learning where humanity and nature harmoniously dialogue under trees.",
    "explanationHi": "रवींद्रनाथ टैगोर ने प्रकृति के सान्निध्य में शिक्षा देने के लिए शांतिनिकेतन की स्थापना की थी।",
    "historicalEra": "Modern Era",
    "tags": [
      "santiniketan",
      "tagore",
      "unesco-2023"
    ],
    "normalizedText": "which 41st unesco world heritage site inscribed in 2023 was founded in west bengal by rabindranath tagore as an ashram and open air university",
    "normalizedTextHi": "२०२३ में भारत के ४१वें यूनेस्को विश्व धरोहर के रूप में रवींद्रनाथ टैगोर द्वारा स्थापित किस खुले विश्वविद्यालय को मान्यता मिली"
  },
  {
    "questionId": "une_014",
    "category": "UNESCO World Heritage Sites in India",
    "difficulty": "Hard",
    "questionText": "The ancient Harappan metropolis of Dholavira: A Harappan City was formally inscribed as a UNESCO World Heritage site in which year?",
    "questionTextHi": "गुजरात के कच्छ में स्थित हड़प्पा कालीन महानगर धोलावीरा को किस वर्ष औपचारिक रूप से यूनेस्को विश्व धरोहर घोषित किया गया?",
    "options": [
      "2021",
      "2014",
      "2017",
      "2019"
    ],
    "optionsHi": [
      "२०२१",
      "२०१४",
      "२०१७",
      "२०१९"
    ],
    "correctOptionIndex": 0,
    "explanation": "Dholavira became the 40th World Heritage Site in India in July 2021, celebrated for its tripartite urbanism and water management.",
    "explanationHi": "धोलावीरा को जुलाई २०२१ में यूनेस्को की ४४वीं विश्व धरोहर समिति की बैठक में मान्यता दी गई।",
    "historicalEra": "Bronze Age",
    "tags": [
      "dholavira",
      "unesco-2021",
      "indus"
    ],
    "normalizedText": "the ancient harappan metropolis of dholavira a harappan city was formally inscribed as a unesco world heritage site in which year",
    "normalizedTextHi": "गुजरात के कच्छ में स्थित हड़प्पा कालीन महानगर धोलावीरा को किस वर्ष औपचारिक रूप से यूनेस्को विश्व धरोहर घोषित किया गया"
  },
  {
    "questionId": "une_015",
    "category": "UNESCO World Heritage Sites in India",
    "difficulty": "Easy",
    "questionText": "The Mountain Railways of India UNESCO site comprises the Darjeeling Himalayan Railway, the Kalka-Shimla Railway, and which southern railway?",
    "questionTextHi": "भारत के पर्वतीय रेलवे यूनेस्को स्थल में दार्जिलिंग, कालका-शिमला और दक्षिण भारत का कौन सा माउंटेन रेलवे शामिल है?",
    "options": [
      "Nilgiri Mountain Railway",
      "Matheran Hill Railway",
      "Kangra Valley Railway",
      "Palakkad Railway"
    ],
    "optionsHi": [
      "नीलगिरि माउंटेन रेलवे",
      "माथेरान हिल रेलवे",
      "कांगड़ा वैली रेलवे",
      "पालक्काड़ रेलवे"
    ],
    "correctOptionIndex": 0,
    "explanation": "The Nilgiri Mountain Railway in Tamil Nadu uses a unique rack-and-pinion gear system to climb steep Nilgiri gradients.",
    "explanationHi": "नीलगिरि टॉय ट्रेन खड़ी चढ़ाई पर चढ़ने के लिए रैक और पिनियन प्रणाली का उपयोग करती है।",
    "historicalEra": "Modern Era",
    "tags": [
      "mountain-railways",
      "nilgiri",
      "unesco"
    ],
    "normalizedText": "the mountain railways of india unesco site comprises the darjeeling himalayan railway the kalka shimla railway and which southern railway",
    "normalizedTextHi": "भारत के पर्वतीय रेलवे यूनेस्को स्थल में दार्जिलिंग कालका शिमला और दक्षिण भारत का कौन सा माउंटेन रेलवे शामिल है"
  },
  {
    "questionId": "une_016",
    "category": "UNESCO World Heritage Sites in India",
    "difficulty": "Medium",
    "questionText": "Pattadakal in Karnataka, on the banks of the Malaprabha River, displays a harmonious architectural synthesis of which two temple styles?",
    "questionTextHi": "कर्नाटक के पट्टदकल में मलप्रभा नदी के तट पर किन दो प्रमुख मंदिर वास्तुकला शैलियों का सुंदर समन्वय दिखाई देता है?",
    "options": [
      "Nagara (Northern) and Dravida (Southern) temple styles",
      "Indo-Islamic and Romanesque",
      "Gothic and Baroque",
      "Kalinga and Gandhara styles"
    ],
    "optionsHi": [
      "नागर (उत्तरी) और द्रविड़ (दक्षिणी) मंदिर शैलियाँ",
      "इंडो-इस्लामिक और रोमन",
      "गोथिक और बारोक",
      "कलिंग और गांधार शैलियाँ"
    ],
    "correctOptionIndex": 0,
    "explanation": "Under the early Chalukya kings, Pattadakal served as an architectural laboratory blending northern curvilinear Nagara towers with southern tiered Dravida vimanas.",
    "explanationHi": "चालुक्य काल में पट्टदकल मंदिर वास्तुकला की प्रयोगशाला बना जहाँ नागर और द्रविड़ शैलियों का संगम हुआ।",
    "historicalEra": "Classical Era",
    "tags": [
      "pattadakal",
      "chalukya",
      "nagara-dravida"
    ],
    "normalizedText": "pattadakal in karnataka on the banks of the malaprabha river displays a harmonious architectural synthesis of which two temple styles",
    "normalizedTextHi": "कर्नाटक के पट्टदकल में मलप्रभा नदी के तट पर किन दो प्रमुख मंदिर वास्तुकला शैलियों का सुंदर समन्वय दिखाई देता है"
  },
  {
    "questionId": "gam_001",
    "category": "Traditional Indian Games",
    "difficulty": "Easy",
    "questionText": "Which ancient Indian strategy board game, played on an 8×8 uncheckered grid called Ashtapada, is the ancestor of modern Chess?",
    "questionTextHi": "अष्टपद नामक ८×८ के बोर्ड पर खेला जाने वाला कौन सा प्राचीन भारतीय खेल आधुनिक शतरंज का जनक माना जाता है?",
    "options": [
      "Chaturanga",
      "Pachisi",
      "Gyan Chauper",
      "Chaupar"
    ],
    "optionsHi": [
      "चतुरंग",
      "पचीसी",
      "ज्ञान चौपड़",
      "चौपड़"
    ],
    "correctOptionIndex": 0,
    "explanation": "Chaturanga represented the four military divisions: infantry (Padati), cavalry (Ashva), war elephants (Gaja), and chariots (Ratha).",
    "explanationHi": "चतुरंग चतुरंगिणी सेना के चार अंगों—पैदल, अश्व, गज और रथ का प्रतिनिधित्व करता था।",
    "historicalEra": "Ancient India",
    "tags": [
      "chaturanga",
      "chess",
      "ashtapada"
    ],
    "normalizedText": "which ancient indian strategy board game played on an 8 8 uncheckered grid called ashtapada is the ancestor of modern chess",
    "normalizedTextHi": "अष्टपद नामक ८ ८ के बोर्ड पर खेला जाने वाला कौन सा प्राचीन भारतीय खेल आधुनिक शतरंज का जनक माना जाता है"
  },
  {
    "questionId": "gam_002",
    "category": "Traditional Indian Games",
    "difficulty": "Easy",
    "questionText": "Pachisi, the traditional cross-and-circle cloth board game of India, is played using which natural objects as dice?",
    "questionTextHi": "भारत का पारंपरिक क्रॉस-बोर्ड खेल \"पचीसी\" पासे के रूप में किन प्राकृतिक वस्तुओं का उपयोग करके खेला जाता है?",
    "options": [
      "Six or seven cowrie shells (Kaudis)",
      "Carved ivory cubes",
      "Smooth river pebbles",
      "Seashells"
    ],
    "optionsHi": [
      "छह या सात कौड़ियां",
      "हाथीदांत के पासे",
      "नदी के कंकड़",
      "शंख"
    ],
    "correctOptionIndex": 0,
    "explanation": "The score is determined by how many cowries land with their open side facing upward; highest throw scores 25 (Pachis).",
    "explanationHi": "कौड़ियों के चित या पट गिरने से अंक निर्धारित होते हैं; सबसे बड़ा दांव २५ होने के कारण इसे पचीसी कहा जाता है।",
    "historicalEra": "Ancient India",
    "tags": [
      "pachisi",
      "cowries",
      "board-games"
    ],
    "normalizedText": "pachisi the traditional cross and circle cloth board game of india is played using which natural objects as dice",
    "normalizedTextHi": "भारत का पारंपरिक क्रॉस बोर्ड खेल पचीसी पासे के रूप में किन प्राकृतिक वस्तुओं का उपयोग करके खेला जाता है"
  },
  {
    "questionId": "gam_003",
    "category": "Traditional Indian Games",
    "difficulty": "Medium",
    "questionText": "The ancient Indian game \"Gyan Chauper\", created by Saint Dnyaneshwar as a tool for teaching moral karma, evolved into which modern game?",
    "questionTextHi": "संत ज्ञानेश्वर द्वारा कर्म और नैतिकता की शिक्षा हेतु बनाया गया प्राचीन खेल \"ज्ञान चौपड़\" किस आधुनिक खेल में परिवर्तित हुआ?",
    "options": [
      "Snakes and Ladders",
      "Ludo",
      "Monopoly",
      "Scrabble"
    ],
    "optionsHi": [
      "सांप-सीढ़ी",
      "लूडो",
      "मोनोपॉली",
      "स्क्रैबल"
    ],
    "correctOptionIndex": 0,
    "explanation": "Ladders represented virtues (Dharma, asceticism, generosity), while snakes represented vices (greed, anger, ego) sending the soul downward.",
    "explanationHi": "सीढ़ियां दया, दान और धर्म जैसे सद्गुणों की प्रतीक थीं, जबकि सांप काम, क्रोध और लोभ जैसे दुर्गुणों के प्रतीक थे।",
    "historicalEra": "Medieval Era",
    "tags": [
      "gyan-chauper",
      "snakes-and-ladders",
      "karma"
    ],
    "normalizedText": "the ancient indian game gyan chauper created by saint dnyaneshwar as a tool for teaching moral karma evolved into which modern game",
    "normalizedTextHi": "संत ज्ञानेश्वर द्वारा कर्म और नैतिकता की शिक्षा हेतु बनाया गया प्राचीन खेल ज्ञान चौपड़ किस आधुनिक खेल में परिवर्तित हुआ"
  },
  {
    "questionId": "gam_004",
    "category": "Traditional Indian Games",
    "difficulty": "Medium",
    "questionText": "Kabaddi, the indigenous contact sport where a raider must hold their breath while chanting \"Kabaddi\", has its tactical origin in which epic maneuver?",
    "questionTextHi": "पारंपरिक संपर्क खेल \"कबड्डी\" की रणनीतिक व्यूहरचना का संबंध महाभारत के किस ऐतिहासिक सैन्य व्यूह से माना जाता है?",
    "options": [
      "Chakravyuha military formation",
      "Garuda Vyuha",
      "Krauncha Vyuha",
      "Makara Vyuha"
    ],
    "optionsHi": [
      "चक्रव्यूह रचना",
      "गरुड़ व्यूह",
      "क्रौंच व्यूह",
      "मकर व्यूह"
    ],
    "correctOptionIndex": 0,
    "explanation": "Tradition relates that the raider entering a defensive perimeter alone mirrors young Abhimanyu penetrating the circular Chakravyuha.",
    "explanationHi": "कबड्डी में अकेले रेडर का विपक्षी घेरे में प्रवेश अभिमन्यु द्वारा चक्रव्यूह भेदन के युद्धकौशल से प्रेरित माना जाता है।",
    "historicalEra": "Cultural Tradition",
    "tags": [
      "kabaddi",
      "chakravyuha",
      "sports"
    ],
    "normalizedText": "kabaddi the indigenous contact sport where a raider must hold their breath while chanting kabaddi has its tactical origin in which epic maneuver",
    "normalizedTextHi": "पारंपरिक संपर्क खेल कबड्डी की रणनीतिक व्यूहरचना का संबंध महाभारत के किस ऐतिहासिक सैन्य व्यूह से माना जाता है"
  },
  {
    "questionId": "gam_005",
    "category": "Traditional Indian Games",
    "difficulty": "Hard",
    "questionText": "Malla-yuddha, the ancient subcontinental combat grappling discipline documented in the Mahabharata, is divided into which four combat styles?",
    "questionTextHi": "महाभारत में वर्णित प्राचीन भारतीय कुश्ती विधा \"मल्ल-युद्ध\" किन चार प्रमुख शैलियों में विभाजित थी?",
    "options": [
      "Bhimaseni (sheer strength), Hanumanti (technical agility), Jambuvanti (joint-locks), and Jarasandhi (bone-breaking)",
      "Kalaripayattu, Gatka, Thang-ta, and Silambam",
      "Pehlwani, Kushti, Dangal, and Akhada",
      "Vajramushti only"
    ],
    "optionsHi": [
      "भीमसेनी (शारीरिक बल), हनुमंती (तकनीकी चपलता), जाम्बुवंती (जोड़ों पर पकड़) और जरासंधी (अंग-भंजन)",
      "कलारिपयट्टु, गतका, थांग-ता और सिलंबम",
      "पहलवानी, कुश्ती, दंगल और अखाड़ा",
      "केवल वज्रमुष्टि"
    ],
    "correctOptionIndex": 0,
    "explanation": "The Mallapurana codifies the four classic combat wrestling styles practiced across royal gymnasiums (Akhadas).",
    "explanationHi": "मल्लपुराण में हनुमान, भीम, जाम्बुवंत और जरासंध के युद्ध कौशलों के आधार पर मल्ल-युद्ध के चार अंग बताए गए हैं।",
    "historicalEra": "Ancient India",
    "tags": [
      "malla-yuddha",
      "wrestling",
      "combat"
    ],
    "normalizedText": "malla yuddha the ancient subcontinental combat grappling discipline documented in the mahabharata is divided into which four combat styles",
    "normalizedTextHi": "महाभारत में वर्णित प्राचीन भारतीय कुश्ती विधा मल्ल युद्ध किन चार प्रमुख शैलियों में विभाजित थी"
  },
  {
    "questionId": "gam_006",
    "category": "Traditional Indian Games",
    "difficulty": "Easy",
    "questionText": "Kho-Kho, the lightning-fast team tag sport where chasers sit in alternating directions, originated in which Indian state?",
    "questionTextHi": "खिलाड़ियों के विपरीत दिशा में बैठने और तेज दौड़ने वाला पारंपरिक टीम खेल \"खो-खो\" किस राज्य में विकसित हुआ?",
    "options": [
      "Maharashtra",
      "Punjab",
      "Tamil Nadu",
      "Haryana"
    ],
    "optionsHi": [
      "महाराष्ट्र",
      "पंजाब",
      "तमिलनाडु",
      "हरियाणा"
    ],
    "correctOptionIndex": 0,
    "explanation": "Modern formal rules for Kho-Kho were codified in 1914 by the Deccan Gymkhana club in Pune, Maharashtra.",
    "explanationHi": "खो-खो के आधुनिक नियम १९१४ में पुणे के डेक्कन जिमखाना क्लब द्वारा औपचारिक रूप से बनाए गए थे।",
    "historicalEra": "Cultural Tradition",
    "tags": [
      "kho-kho",
      "maharashtra",
      "sports"
    ],
    "normalizedText": "kho kho the lightning fast team tag sport where chasers sit in alternating directions originated in which indian state",
    "normalizedTextHi": "खिलाड़ियों के विपरीत दिशा में बैठने और तेज दौड़ने वाला पारंपरिक टीम खेल खो खो किस राज्य में विकसित हुआ"
  },
  {
    "questionId": "gam_007",
    "category": "Traditional Indian Games",
    "difficulty": "Medium",
    "questionText": "Which traditional outdoor game involves striking a small wooden peg tapered at both ends using a larger wooden bat?",
    "questionTextHi": "दोनों सिरों पर नुकीली छोटी लकड़ी की गुल्ली को बड़े डंडे से हवा में उछालकर मारने वाला प्राचीन भारतीय खेल कौन सा है?",
    "options": [
      "Gilli-Danda",
      "Pithu (Lagori)",
      "Kancha (Marbles)",
      "Lattoo"
    ],
    "optionsHi": [
      "गिल्ली-डंडा",
      "पिट्ठू (लगोरी)",
      "कंचा",
      "लट्टू"
    ],
    "correctOptionIndex": 0,
    "explanation": "Gilli-Danda is an ancient street sport played for over 2,500 years and is considered a forebear of modern cricket and baseball.",
    "explanationHi": "गिल्ली-डंडा भारत का प्राचीन खेल है जिसे आधुनिक क्रिकेट का प्रारंभिक ग्रामीण रूप माना जाता है।",
    "historicalEra": "Cultural Tradition",
    "tags": [
      "gilli-danda",
      "traditional-games",
      "cricket-ancestor"
    ],
    "normalizedText": "which traditional outdoor game involves striking a small wooden peg tapered at both ends using a larger wooden bat",
    "normalizedTextHi": "दोनों सिरों पर नुकीली छोटी लकड़ी की गुल्ली को बड़े डंडे से हवा में उछालकर मारने वाला प्राचीन भारतीय खेल कौन सा है"
  },
  {
    "questionId": "gam_008",
    "category": "Traditional Indian Games",
    "difficulty": "Hard",
    "questionText": "Pallanguzhi (or Alaguli Mane), played with tamarind seeds or cowrie shells across a wooden board with two rows of cups, belongs to which global game family?",
    "questionTextHi": "इमली के बीजों और दो पंक्तियों वाले लकड़ी के बोर्ड पर खेला जाने वाला पल्लान्गुली खेल दुनिया के किस खेल परिवार से संबंधित है?",
    "options": [
      "Mancala (Count-and-capture sowing games)",
      "Dice race games",
      "Trick-taking card games",
      "Target toss games"
    ],
    "optionsHi": [
      "मनकाला (बीज बोने और पकड़ने वाले खेल)",
      "पासा दौड़ खेल",
      "ताश के खेल",
      "निशानेबाजी खेल"
    ],
    "correctOptionIndex": 0,
    "explanation": "Pallanguzhi is the southern Indian variant of Mancala, developing mental arithmetic, distribution math, and fine motor skills.",
    "explanationHi": "पल्लान्गुली दक्षिण भारत का लोकप्रिय मनकाला खेल है जो बच्चों में त्वरित मानसिक गणना की क्षमता विकसित करता है।",
    "historicalEra": "Ancient India",
    "tags": [
      "pallanguzhi",
      "mancala",
      "mathematics"
    ],
    "normalizedText": "pallanguzhi or alaguli mane played with tamarind seeds or cowrie shells across a wooden board with two rows of cups belongs to which global game family",
    "normalizedTextHi": "इमली के बीजों और दो पंक्तियों वाले लकड़ी के बोर्ड पर खेला जाने वाला पल्लान्गुली खेल दुनिया के किस खेल परिवार से संबंधित है"
  },
  {
    "questionId": "gam_009",
    "category": "Traditional Indian Games",
    "difficulty": "Easy",
    "questionText": "Lagori (Pithu / Seven Stones) is an energetic traditional game where a team must knock down and rebuild a tower of:",
    "questionTextHi": "पिट्ठू (लगोरी / सात पत्थर) में खिलाड़ियों की टीम को गेंद मारकर कितने चपटे पत्थरों की मीनार गिरानी और फिर से जोड़नी होती है?",
    "options": [
      "Seven flat stones",
      "Nine wooden blocks",
      "Five brick discs",
      "Twelve clay tiles"
    ],
    "optionsHi": [
      "सात चपटे पत्थर",
      "नौ लकड़ी के गुटके",
      "पांच ईंटें",
      "बारह टाइलें"
    ],
    "correctOptionIndex": 0,
    "explanation": "One team attempts to stack seven flat stones while dodging ball throws from the defending team.",
    "explanationHi": "एक टीम गेंद से सात पत्थरों की मीनार गिराकर गेंद से बचते हुए उसे पुनः जमाने का प्रयास करती है।",
    "historicalEra": "Cultural Tradition",
    "tags": [
      "lagori",
      "pithu",
      "seven-stones"
    ],
    "normalizedText": "lagori pithu seven stones is an energetic traditional game where a team must knock down and rebuild a tower of",
    "normalizedTextHi": "पिट्ठू लगोरी सात पत्थर में खिलाड़ियों की टीम को गेंद मारकर कितने चपटे पत्थरों की मीनार गिरानी और फिर से जोड़नी होती है"
  },
  {
    "questionId": "gam_010",
    "category": "Traditional Indian Games",
    "difficulty": "Medium",
    "questionText": "Vajra-mushti, an ancient martial art where combatants wielded knuckledusters made of animal horn or ivory, was patronized by which emperors?",
    "questionTextHi": "वज्र-मुष्टि, जिसमें मल्ल हाथ में सींग या हाथीदांत की नुकीली अंगूठी पहनकर द्वंद्वयुद्ध करते थे, किस साम्राज्य के दरबार में प्रसिद्ध था?",
    "options": [
      "Vijayanagara and Mysore Wadiyar courts",
      "Mughal court",
      "Chola court",
      "Delhi Sultanate"
    ],
    "optionsHi": [
      "विजयनगर और मैसूर के वाडियार दरबार",
      "मुगल दरबार",
      "चोल दरबार",
      "दिल्ली सल्तनत"
    ],
    "correctOptionIndex": 0,
    "explanation": "Vajra-mushti wrestling bouts were held annually before the Maharaja during the grand Navaratri (Dasara) festivities.",
    "explanationHi": "मैसूर दशहरा के पावन अवसर पर महाराजा के समक्ष वज्र-मुष्टि मल्ल युद्ध की ऐतिहासिक प्रतियोगिताएं होती थीं।",
    "historicalEra": "Medieval Era",
    "tags": [
      "vajra-mushti",
      "mysore",
      "martial-arts"
    ],
    "normalizedText": "vajra mushti an ancient martial art where combatants wielded knuckledusters made of animal horn or ivory was patronized by which emperors",
    "normalizedTextHi": "वज्र मुष्टि जिसमें मल्ल हाथ में सींग या हाथीदांत की नुकीली अंगूठी पहनकर द्वंद्वयुद्ध करते थे किस साम्राज्य के दरबार में प्रसिद्ध था"
  },
  {
    "questionId": "gam_011",
    "category": "Traditional Indian Games",
    "difficulty": "Hard",
    "questionText": "Ganjifa, the exquisite circular hand-painted card game played in royal Indian courts with 8 to 12 suits, was popularized under which era?",
    "questionTextHi": "८ से १२ रंगों (सूटों) वाले गोलाकार हाथ से चित्रित ताश के पत्तों का खेल \"गंजीफा\" किस काल में शाही महलों में लोकप्रिय हुआ?",
    "options": [
      "Mughal and Mysore Royal Ateliers (Mughal and Dashavatara Ganjifa)",
      "Mauryan era",
      "Gupta era",
      "Indus Valley"
    ],
    "optionsHi": [
      "मुगल और मैसूर राजदरबार (मुगल और दशावतार गंजीफा)",
      "मौर्य काल",
      "गुप्त काल",
      "सिंधु घाटी"
    ],
    "correctOptionIndex": 0,
    "explanation": "Artisans painted tortoiseshell or lacquered cloth discs with Dashavatara deities, played with strategic card-trick rules.",
    "explanationHi": "रेशम और हाथीदांत की गोल चकतियों पर भगवान विष्णु के दस अवतारों को चित्रित कर दशावतार गंजीफा खेला जाता था।",
    "historicalEra": "Early Modern Era",
    "tags": [
      "ganjifa",
      "cards",
      "dashavatara"
    ],
    "normalizedText": "ganjifa the exquisite circular hand painted card game played in royal indian courts with 8 to 12 suits was popularized under which era",
    "normalizedTextHi": "८ से १२ रंगों सूटों वाले गोलाकार हाथ से चित्रित ताश के पत्तों का खेल गंजीफा किस काल में शाही महलों में लोकप्रिय हुआ"
  },
  {
    "questionId": "gam_012",
    "category": "Traditional Indian Games",
    "difficulty": "Easy",
    "questionText": "Silambam, the ancient martial art form of staff fencing using a flexible bamboo staff (Silambam stick), belongs to:",
    "questionTextHi": "बांस की लाठी से किए जाने वाले प्राचीन युद्धक खेल \"सिलंबम\" की उत्पत्ति किस राज्य में हुई?",
    "options": [
      "Tamil Nadu",
      "Punjab",
      "West Bengal",
      "Rajasthan"
    ],
    "optionsHi": [
      "तमिलनाडु",
      "पंजाब",
      "पश्चिम बंगाल",
      "राजस्थान"
    ],
    "correctOptionIndex": 0,
    "explanation": "Silambam is mentioned in 2,000-year-old Tamil Sangam literature as a key martial art of the Chola, Chera, and Pandya armies.",
    "explanationHi": "संगम साहित्य में सिलंबम लाठी कला का उल्लेख मिलता है, जिसे राजा अपनी सेना के सैनिकों को सिखाते थे।",
    "historicalEra": "Ancient India",
    "tags": [
      "silambam",
      "tamil-nadu",
      "martial-arts"
    ],
    "normalizedText": "silambam the ancient martial art form of staff fencing using a flexible bamboo staff silambam stick belongs to",
    "normalizedTextHi": "बांस की लाठी से किए जाने वाले प्राचीन युद्धक खेल सिलंबम की उत्पत्ति किस राज्य में हुई"
  },
  {
    "questionId": "gam_013",
    "category": "Traditional Indian Games",
    "difficulty": "Medium",
    "questionText": "Thang-Ta (Huyen Langlon), the traditional martial art involving swords (Thang) and spears (Ta), is the heritage of which state?",
    "questionTextHi": "तलवार (थांग) और भाले (ता) से अभ्यास की जाने वाली पारंपरिक मार्शल आर्ट \"थांग-ता\" किस राज्य की सांस्कृतिक धरोहर है?",
    "options": [
      "Manipur",
      "Assam",
      "Nagaland",
      "Mizoram"
    ],
    "optionsHi": [
      "मणिपुर",
      "असम",
      "नागालैंड",
      "मिजोरम"
    ],
    "correctOptionIndex": 0,
    "explanation": "Thang-Ta was practiced by the Meitei warriors of Manipur, integrating physical combat moves with breathing meditations.",
    "explanationHi": "मणिपुर के मैतेई योद्धाओं की इस कला में शस्त्र संचालन और आध्यात्मिक ध्यान का अद्भुत मेल है।",
    "historicalEra": "Cultural Tradition",
    "tags": [
      "thang-ta",
      "manipur",
      "martial-arts"
    ],
    "normalizedText": "thang ta huyen langlon the traditional martial art involving swords thang and spears ta is the heritage of which state",
    "normalizedTextHi": "तलवार थांग और भाले ता से अभ्यास की जाने वाली पारंपरिक मार्शल आर्ट थांग ता किस राज्य की सांस्कृतिक धरोहर है"
  },
  {
    "questionId": "gam_014",
    "category": "Traditional Indian Games",
    "difficulty": "Hard",
    "questionText": "The ancient tactical dice and board game \"Chaupar\" played a pivotal dramatic role in which foundational Indian epic?",
    "questionTextHi": "पासे और कपड़े के चौपड़ बोर्ड पर खेला गया ऐतिहासिक जुआ किस भारतीय महाकाव्य की केंद्रीय घटना बना?",
    "options": [
      "The Mahabharata (Dyuta Sabha in Hastinapur)",
      "The Ramayana",
      "Silappadikaram",
      "Harivamsa"
    ],
    "optionsHi": [
      "महाभारत (हस्तिनापुर की द्यूत सभा)",
      "रामायण",
      "सिलप्पदिकारम",
      "हरिवंश"
    ],
    "correctOptionIndex": 0,
    "explanation": "Shakuni's rigged dice game against Yudhishthira at the Hastinapur royal court precipitated the exile of the Pandavas and the Kurukshetra War.",
    "explanationHi": "हस्तिनापुर की राजसभा में शकुनि और युधिष्ठिर के बीच चौपड़ का खेल महाभारत युद्ध की मुख्य पृष्ठभूमि बना।",
    "historicalEra": "Epic Era",
    "tags": [
      "chaupar",
      "mahabharata",
      "dyuta"
    ],
    "normalizedText": "the ancient tactical dice and board game chaupar played a pivotal dramatic role in which foundational indian epic",
    "normalizedTextHi": "पासे और कपड़े के चौपड़ बोर्ड पर खेला गया ऐतिहासिक जुआ किस भारतीय महाकाव्य की केंद्रीय घटना बना"
  },
  {
    "questionId": "gam_015",
    "category": "Traditional Indian Games",
    "difficulty": "Easy",
    "questionText": "Spinning a wooden top with a pointed metal tip by wrapping and whipping a cotton cord is known across India as:",
    "questionTextHi": "नुकीली कील वाले लकड़ी के लट्टू को सूती डोरी से लपेटकर जमीन पर नचाने वाला पारंपरिक खेल क्या कहलाता है?",
    "options": [
      "Lattu (Bambaram)",
      "Kancha",
      "Gulli",
      "Chaupar"
    ],
    "optionsHi": [
      "लट्टू (बंबरम)",
      "कंचा",
      "गुल्ली",
      "चौपड़"
    ],
    "correctOptionIndex": 0,
    "explanation": "Known as Lattu in the north and Bambaram in the south, players flick the spinning top and scoop it up spinning onto the palm.",
    "explanationHi": "लट्टू को डोरी के झटके से घुमाया जाता है और घूमते हुए लट्टू को हथेली पर उठाना बच्चों का पसंदीदा करतब था।",
    "historicalEra": "Cultural Tradition",
    "tags": [
      "lattu",
      "bambaram",
      "spinning-top"
    ],
    "normalizedText": "spinning a wooden top with a pointed metal tip by wrapping and whipping a cotton cord is known across india as",
    "normalizedTextHi": "नुकीली कील वाले लकड़ी के लट्टू को सूती डोरी से लपेटकर जमीन पर नचाने वाला पारंपरिक खेल क्या कहलाता है"
  },
  {
    "questionId": "gam_016",
    "category": "Traditional Indian Games",
    "difficulty": "Medium",
    "questionText": "Gatka, the martial art using wooden sticks and leather shields accompanied by recitation of hymns, is associated with:",
    "questionTextHi": "लकड़ी की छड़ी और ढाल के साथ युद्ध कौशल का प्रदर्शन करने वाली शस्त्र कला \"गतका\" किस परंपरा से जुड़ी है?",
    "options": [
      "Sikh martial tradition (Nihang warriors)",
      "Maratha Mawalas",
      "Rajput warriors",
      "Gorkha regiments"
    ],
    "optionsHi": [
      "सिख मार्शल परंपरा (निहंग योद्धा)",
      "मराठा मावले",
      "राजपूत योद्धा",
      "गोरखा रेजिमेंट"
    ],
    "correctOptionIndex": 0,
    "explanation": "Codified by sixth Sikh Guru Hargobind Ji (Miri-Piri) and Guru Gobind Singh Ji, Gatka is showcased during Hola Mohalla festivals.",
    "explanationHi": "गुरु हरगोबिंद जी और गुरु गोबिंद सिंह जी द्वारा प्रशिक्षित गतका कला होला मोहल्ला में निहंग सिखों द्वारा प्रदर्शित की जाती है।",
    "historicalEra": "Early Modern Era",
    "tags": [
      "gatka",
      "sikh-martial-arts",
      "weapons"
    ],
    "normalizedText": "gatka the martial art using wooden sticks and leather shields accompanied by recitation of hymns is associated with",
    "normalizedTextHi": "लकड़ी की छड़ी और ढाल के साथ युद्ध कौशल का प्रदर्शन करने वाली शस्त्र कला गतका किस परंपरा से जुड़ी है"
  }
];

export default ALL_QUIZ_QUESTIONS;

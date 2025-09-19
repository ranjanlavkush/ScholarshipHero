import { Translation } from "@/types";

export const SUPPORTED_LANGUAGES = [
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिंदी' },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்' },
];

export const translations: Translation = {
  // Navigation
  'nav.home': {
    en: 'Home',
    hi: 'मुख्य',
    te: 'హోమ్',
    ta: 'முகப்பு'
  },
  'nav.compare': {
    en: 'Compare',
    hi: 'तुलना',
    te: 'పోల్చండి',
    ta: 'ஒப்பிடவும்'
  },
  'nav.guide': {
    en: 'Guide',
    hi: 'गाइड',
    te: 'గైడ్',
    ta: 'வழிகாட்டி'
  },
  'nav.tools': {
    en: 'Tools',
    hi: 'उपकरण',
    te: 'టూల్స్',
    ta: 'கருவிகள்'
  },

  // Hero Section
  'hero.title': {
    en: 'Unlock Your Scholarship',
    hi: 'अपनी छात्रवृत्ति खोलें',
    te: 'మీ స్కాలర్‌షిప్‌ను అన్‌లాక్ చేయండి',
    ta: 'உங்கள் உதவித்தொகையை திறக்கவும்'
  },
  'hero.subtitle': {
    en: 'Learn the critical difference between Aadhaar-linked and DBT-enabled accounts to ensure smooth scholarship disbursement.',
    hi: 'छात्रवृत्ति के सुचारू वितरण को सुनिश्चित करने के लिए आधार-लिंक्ड और डीबीटी-सक्षम खातों के बीच महत्वपूर्ण अंतर जानें।',
    te: 'స్కాలర్‌షిప్ పంపిణీని సులభతరం చేయడానికి ఆధార్-లింక్డ్ మరియు DBT-ఎనేబుల్డ్ ఖాతాల మధ్య కీలకమైన తేడాను తెలుసుకోండి।',
    ta: 'உதவித்தொகை வழங்கலை சுமூகமாக்க ஆதார்-இணைக்கப்பட்ட மற்றும் DBT-செயல்படுத்தப்பட்ட கணக்குகளுக்கு இடையிலான முக்கியமான வேறுபாட்டை அறிக.'
  },
  'hero.learnDBT': {
    en: 'Learn About DBT',
    hi: 'डीबीटी के बारे में जानें',
    te: 'DBT గురించి తెలుసుకోండి',
    ta: 'DBT பற்றி அறிக'
  },
  'hero.checkStatus': {
    en: 'Check Account Status',
    hi: 'खाता स्थिति जांचें',
    te: 'ఖాతా స్థితిని తనిఖీ చేయండి',
    ta: 'கணக்கு நிலையை சரிபார்க்கவும்'
  },

  // Problem Statement
  'problem.title': {
    en: 'Why Students Miss Scholarships',
    hi: 'छात्र छात्रवृत्ति क्यों चूकते हैं',
    te: 'విద్యార్థులు స్కాలర్‌షిప్‌లను ఎందుకు కోల్పోతారు',
    ta: 'மாணவர்கள் ஏன் உதவித்தொகையை இழக்கிறார்கள்'
  },
  'problem.subtitle': {
    en: 'Many students lose scholarships due to confusion between regular Aadhaar-linked accounts and DBT-enabled accounts required for government disbursements.',
    hi: 'कई छात्र नियमित आधार-लिंक्ड खातों और सरकारी वितरण के लिए आवश्यक डीबीटी-सक्षम खातों के बीच भ्रम के कारण छात्रवृत्ति खो देते हैं।',
    te: 'చాలా విద్యార్థులు సాధారణ ఆధార్-లింక్డ్ ఖాతాలు మరియు ప్రభుత్వ పంపిణీలకు అవసరమైన DBT-ఎనేబుల్డ్ ఖాతాల మధ్య గందరగోళం కారణంగా స్కాలర్‌షిప్‌లను కోల్పోతున్నారు।',
    ta: 'பல மாணவர்கள் வழக்கமான ஆதார்-இணைக்கப்பட்ட கணக்குகள் மற்றும் அரசு வழங்கல்களுக்குத் தேவையான DBT-செயல்படுத்தப்பட்ட கணக்குகள் இடையே ஏற்படும் குழப்பம் காரணமாக உதவித்தொகையை இழக்கிறார்கள்.'
  },

  // Comparison
  'comparison.title': {
    en: 'Know the Difference',
    hi: 'अंतर जानें',
    te: 'తేడాను తెలుసుకోండి',
    ta: 'வேறுபாட்டை அறிக'
  },

  // Tools
  'tools.statusChecker': {
    en: 'Account Status Checker',
    hi: 'खाता स्थिति जांचकर्ता',
    te: 'ఖాతా స్థితి తనిఖీ',
    ta: 'கணக்கு நிலை சரிபார்ப்பு'
  },
  'tools.bankLocator': {
    en: 'Bank Branch Locator',
    hi: 'बैंक शाखा खोजकर्ता',
    te: 'బ్యాంక్ బ్రాంచ్ లోకేటర్',
    ta: 'வங்கி கிளை கண்டறிதல்'
  },

  // Buttons
  'button.watchNow': {
    en: 'Watch Now',
    hi: 'अभी देखें',
    te: 'ఇప్పుడే చూడండి',
    ta: 'இப்போது பார்க்கவும்'
  },
  'button.checkStatus': {
    en: 'Check Status',
    hi: 'स्थिति जांचें',
    te: 'స్థితిని తనిఖీ చేయండి',
    ta: 'நிலையை சரிபார்க்கவும்'
  }
};

export function t(key: string, language: string = 'en'): string {
  return translations[key]?.[language] || translations[key]?.['en'] || key;
}

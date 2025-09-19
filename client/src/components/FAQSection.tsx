import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useQuery } from '@tanstack/react-query';
import { ChevronDown, ChevronUp } from 'lucide-react';
import type { Faq } from '@/types';

export function FAQSection() {
  const { language } = useLanguage();
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({});

  const { data: faqs = [] } = useQuery<Faq[]>({
    queryKey: ['/api/faqs'],
  });

  // Mock FAQ data for demonstration (following the design reference structure)
  const mockFaqs = [
    {
      id: '1',
      question: {
        en: 'What is the difference between Aadhaar-linked and DBT-enabled accounts?',
        hi: 'आधार-लिंक्ड और डीबीटी-सक्षम खातों के बीच क्या अंतर है?',
        te: 'ఆధార్-లింక్డ్ మరియు DBT-ఎనేబుల్డ్ ఖాతాల మధ్య తేడా ఏమిటి?',
        ta: 'ஆதார்-இணைக்கப்பட்ட மற்றும் DBT-செயல்படுத்தப்பட்ட கணக்குகளுக்கு இடையிலான வேறுபாடு என்ன?'
      },
      answer: {
        en: 'Aadhaar-linked accounts have your Aadhaar number associated but may not be configured for Direct Benefit Transfer (DBT). DBT-enabled accounts are specially configured to receive government payments directly and automatically, ensuring faster and more reliable scholarship disbursements.',
        hi: 'आधार-लिंक्ड खातों में आपका आधार नंबर जुड़ा होता है लेकिन वे प्रत्यक्ष लाभ स्थानांतरण (डीबीटी) के लिए कॉन्फ़िगर नहीं हो सकते हैं। डीबीटी-सक्षम खाते सरकारी भुगतान प्राप्त करने के लिए विशेष रूप से कॉन्फ़िगर किए गए हैं।',
        te: 'ఆధార్-లింక్డ్ ఖాతాలలో మీ ఆధార్ నంబర్ అనుబంధించబడి ఉంటుంది కానీ డైరెక్ట్ బెనిఫిట్ ట్రాన్స్‌ఫర్ (DBT) కోసం కాన్ఫిగర్ చేయబడకపోవచ్చు।',
        ta: 'ஆதார்-இணைக்கப்பட்ட கணக்குகளில் உங்கள் ஆதார் எண் இணைக்கப்பட்டிருக்கும் ஆனால் நேரடி நன்மை பரிமாற்றத்திற்கு (DBT) கட்டமைக்கப்படாமல் இருக்கலாம்।'
      },
      category: 'general',
      order: 1,
      isActive: true,
      createdAt: new Date()
    },
    {
      id: '2',
      question: {
        en: 'Which banks support DBT-enabled accounts?',
        hi: 'कौन से बैंक डीबीटी-सक्षम खातों का समर्थन करते हैं?',
        te: 'ఏ బ్యాంకులు DBT-ఎనేబుల్డ్ ఖాతాలకు మద్దతు ఇస్తాయి?',
        ta: 'எந்த வங்கிகள் DBT-செயல்படுத்தப்பட்ட கணக்குகளை ஆதரிக்கின்றன?'
      },
      answer: {
        en: 'Most public sector banks including State Bank of India, Bank of India, Canara Bank, Punjab National Bank, and many private banks support DBT. You can use our bank locator tool to find participating branches near you.',
        hi: 'भारतीय स्टेट बैंक, बैंक ऑफ इंडिया, केनरा बैंक, पंजाब नेशनल बैंक सहित अधिकांश सार्वजनिक क्षेत्र के बैंक और कई निजी बैंक डीबीटी का समर्थन करते हैं।',
        te: 'స్టేట్ బ్యాంక్ ఆఫ్ ఇండియా, బ్యాంక్ ఆఫ్ ఇండియా, కెనరా బ్యాంక్, పంజాబ్ నేషనల్ బ్యాంక్‌తో సహా చాలా ప్రభుత్వ రంగ బ్యాంకులు DBTకి మద్దతు ఇస్తాయి।',
        ta: 'இந்திய ஸ்டேட் வங்கி, இந்திய வங்கி, கனரா வங்கி, பஞ்சாப் நேஷனல் வங்கி உட்பட பெரும்பாலான பொதுத்துறை வங்கிகள் DBT ஆதரிக்கின்றன.'
      },
      category: 'banks',
      order: 2,
      isActive: true,
      createdAt: new Date()
    },
    {
      id: '3',
      question: {
        en: 'How long does it take to enable DBT on my existing account?',
        hi: 'मेरे मौजूदा खाते पर डीबीटी सक्षम करने में कितना समय लगता है?',
        te: 'నా ప్రస్తుత ఖాతాలో DBTని ఎనేబుల్ చేయడానికి ఎంత సమయం పడుతుంది?',
        ta: 'எனது தற்போதைய கணக்கில் DBT ஐ செயல்படுத்த எவ்வளவு நேரம் ஆகும்?'
      },
      answer: {
        en: 'If your Aadhaar is already seeded, DBT can be enabled within 2-3 business days. If Aadhaar seeding is required, the complete process may take up to 7-10 business days. We recommend completing this process before applying for scholarships.',
        hi: 'यदि आपका आधार पहले से ही सीड किया गया है, तो डीबीटी 2-3 व्यावसायिक दिनों के भीतर सक्षम हो सकता है। यदि आधार सीडिंग की आवश्यकता है, तो पूरी प्रक्रिया में 7-10 व्यावसायिक दिन लग सकते हैं।',
        te: 'మీ ఆధార్ ఇప్పటికే సీడ్ చేయబడి ఉంటే, DBT 2-3 వ్యాపార దినాలలో ఎనేబుల్ చేయబడవచ్చు। ఆధార్ సీడింగ్ అవసరమైతే, పూర్తి ప్రక్రియకు 7-10 వ్యాపార దినాలు పట్టవచ్చు।',
        ta: 'உங்கள் ஆதார் ஏற்கனவே விதைக்கப்பட்டிருந்தால், DBT 2-3 வணிக நாட்களில் செயல்படுத்தப்படலாம். ஆதார் விதைப்பு தேவைப்பட்டால், முழு செயல்முறை 7-10 வணிக நாட்கள் ஆகலாம்.'
      },
      category: 'process',
      order: 3,
      isActive: true,
      createdAt: new Date()
    },
    {
      id: '4',
      question: {
        en: 'Is there any charge for opening a DBT-enabled account?',
        hi: 'क्या डीबीटी-सक्षम खाता खोलने के लिए कोई शुल्क है?',
        te: 'DBT-ఎనేబుల్డ్ ఖాతా తెరవడానికి ఏదైనా ఛార్జ్ ఉందా?',
        ta: 'DBT-செயல்படுத்தப்பட்ட கணக்கைத் திறப்பதற்கு ஏதேனும் கட்டணம் உள்ளதா?'
      },
      answer: {
        en: 'Most banks offer zero-balance DBT accounts for scholarship recipients. There are typically no charges for account opening, maintenance, or DBT services. Some banks may have minimal documentation charges, but these are usually waived for students.',
        hi: 'अधिकांश बैंक छात्रवृत्ति प्राप्तकर्ताओं के लिए शून्य-शेष डीबीटी खाते प्रदान करते हैं। आमतौर पर खाता खोलने, रखरखाव या डीबीटी सेवाओं के लिए कोई शुल्क नहीं है।',
        te: 'చాలా బ్యాంకులు స్కాలర్‌షిప్ గ్రహీతలకు జీరో-బ్యాలెన్స్ DBT ఖాతాలను అందిస్తాయి। సాధారణంగా ఖాతా తెరవడం, నిర్వహణ లేదా DBT సేవలకు ఎటువంటి ఛార్జీలు ఉండవు।',
        ta: 'பெரும்பாலான வங்கிகள் உதவித்தொகை பெறுபவர்களுக்கு பூஜ்ய-இருப்பு DBT கணக்குகளை வழங்குகின்றன. பொதுவாக கணக்கு திறப்பு, பராமரிப்பு அல்லது DBT சேவைகளுக்கு எந்த கட்டணமும் இல்லை.'
      },
      category: 'charges',
      order: 4,
      isActive: true,
      createdAt: new Date()
    },
    {
      id: '5',
      question: {
        en: 'What happens if my scholarship is rejected due to account issues?',
        hi: 'यदि खाता समस्याओं के कारण मेरी छात्रवृत्ति अस्वीकार हो जाती है तो क्या होगा?',
        te: 'ఖాతా సమస్యల కారణంగా నా స్కాలర్‌షిప్ తిరస్కరించబడితే ఏమి జరుగుతుంది?',
        ta: 'கணக்கு சிக்கல்களால் எனது உதவித்தொகை நிராகரிக்கப்பட்டால் என்ன நடக்கும்?'
      },
      answer: {
        en: 'If your scholarship is rejected due to account-related issues, you can rectify the problem and reapply in the next cycle. Use our status checker tool to identify and fix account issues. Most problems can be resolved by enabling DBT or completing Aadhaar seeding.',
        hi: 'यदि खाता संबंधी समस्याओं के कारण आपकी छात्रवृत्ति अस्वीकार हो जाती है, तो आप समस्या को ठीक कर सकते हैं और अगले चक्र में फिर से आवेदन कर सकते हैं।',
        te: 'ఖాతా సంబంధిత సమస్యల కారణంగా మీ స్కాలర్‌షిప్ తిరస్కరించబడితే, మీరు సమస్యను సరిదిద్దవచ్చు మరియు తదుపరి చక్రంలో మళ్లీ దరఖాస్తు చేసుకోవచ్చు।',
        ta: 'கணக்கு தொடர்பான சிக்கல்களால் உங்கள் உதவித்தொகை நிராகரிக்கப்பட்டால், நீங்கள் சிக்கலைச் சரிசெய்து அடுத்த சுழற்சியில் மீண்டும் விண்ணப்பிக்கலாம்.'
      },
      category: 'troubleshooting',
      order: 5,
      isActive: true,
      createdAt: new Date()
    }
  ];

  const faqsToShow: Faq[] = faqs.length > 0 ? faqs : mockFaqs;

  const toggleFAQ = (id: string) => {
    setOpenItems(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <section className="py-16 bg-muted dark:bg-muted" data-testid="faq-section">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground dark:text-foreground mb-4 font-serif" data-testid="faq-title">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-muted-foreground dark:text-muted-foreground">
            Find answers to the most common questions about DBT accounts and scholarships.
          </p>
        </div>

        <div className="space-y-4">
          {faqsToShow.map((faq) => (
            <div key={faq.id} className="bg-card dark:bg-card rounded-xl border border-border dark:border-border overflow-hidden" data-testid={`faq-item-${faq.id}`}>
              <button
                className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-muted/50 dark:hover:bg-muted/50 transition-colors"
                onClick={() => toggleFAQ(faq.id)}
                data-testid={`faq-toggle-${faq.id}`}
              >
                <span className="font-semibold text-foreground dark:text-foreground">
                  {typeof faq.question === 'object' ? faq.question[language] || faq.question.en : faq.question}
                </span>
                {openItems[faq.id] ? (
                  <ChevronUp className="text-muted-foreground dark:text-muted-foreground" size={20} />
                ) : (
                  <ChevronDown className="text-muted-foreground dark:text-muted-foreground" size={20} />
                )}
              </button>
              {openItems[faq.id] && (
                <div className="px-6 pb-4 text-muted-foreground dark:text-muted-foreground" data-testid={`faq-answer-${faq.id}`}>
                  <p>
                    {typeof faq.answer === 'object' ? faq.answer[language] || faq.answer.en : faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

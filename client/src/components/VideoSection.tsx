import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { t } from '@/lib/i18n';
import { useQuery } from '@tanstack/react-query';
import { Play, Clock } from 'lucide-react';
import type { VideoData } from '@/types';

export function VideoSection() {
  const { language } = useLanguage();
  const [selectedVideo, setSelectedVideo] = useState<VideoData | null>(null);

  const { data: videos = [] } = useQuery<VideoData[]>({
    queryKey: ['/api/videos'],
  });

  // Mock video data for demonstration
  const mockVideos: VideoData[] = [
    {
      id: '1',
      title: {
        en: 'How to Open DBT Account',
        hi: 'डीबीटी खाता कैसे खोलें',
        te: 'DBT ఖాతాను ఎలా తెరవాలి',
        ta: 'DBT கணக்கை எவ்வாறு திறப்பது'
      },
      description: {
        en: 'Step-by-step guide to opening a DBT-enabled bank account for scholarship eligibility.',
        hi: 'छात्रवृत्ति पात्रता के लिए डीबीटी-सक्षम बैंक खाता खोलने के लिए चरण-दर-चरण गाइड।',
        te: 'స్కాలర్‌షిప్ అర్హత కోసం DBT-ఎనేబుల్డ్ బ్యాంక్ ఖాతాను తెరవడానికి దశల వారీ గైడ్.',
        ta: 'உதவித்தொகை தகுதிக்காக DBT-இயக்கப்பட்ட வங்கிக் கணக்கைத் திறப்பதற்கான படிப்படியான வழிகாட்டி.'
      },
      videoUrl: 'https://example.com/video1',
      thumbnailUrl: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=450',
      duration: '5:30',
      category: 'tutorial',
      languages: ['hi', 'en']
    },
    {
      id: '2',
      title: {
        en: 'Aadhaar Seeding Guide',
        hi: 'आधार सीडिंग गाइड',
        te: 'ఆధార్ సీడింగ్ గైడ్',
        ta: 'ஆதார் விதைப்பு வழிகாட்டி'
      },
      description: {
        en: 'Complete tutorial on linking your Aadhaar with your bank account for DBT activation.',
        hi: 'डीबीटी सक्रियण के लिए अपने आधार को अपने बैंक खाते से लिंक करने पर पूर्ण ट्यूटोरियल।',
        te: 'DBT యాక్టివేషన్ కోసం మీ ఆధార్‌ను మీ బ్యాంక్ ఖాతతో లింక్ చేయడంపై పూర్తి ట్యుటోరియల్.',
        ta: 'DBT செயல்படுத்துவதற்கு உங்கள் ஆதாரை உங்கள் வங்கிக் கணக்குடன் இணைப்பது பற்றிய முழுமையான பயிற்சி.'
      },
      videoUrl: 'https://example.com/video2',
      thumbnailUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=450',
      duration: '4:15',
      category: 'tutorial',
      languages: ['te', 'en']
    },
    {
      id: '3',
      title: {
        en: 'Apply for Scholarships',
        hi: 'छात्रवृत्ति के लिए आवेदन करें',
        te: 'స్కాలర్‌షిప్‌లకు దరఖాస్తు చేసుకోండి',
        ta: 'உதவித்தொகைக்கு விண்ணப்பிக்கவும்'
      },
      description: {
        en: 'End-to-end process of applying for various government scholarship schemes.',
        hi: 'विभिन्न सरकारी छात्रवृत्ति योजनाओं के लिए आवेदन करने की संपूर्ण प्रक्रिया।',
        te: 'వివిధ ప్రభుత్వ స్కాలర్‌షిప్ స్కీమ్‌లకు దరఖాస్తు చేసే మొత్తం ప్రక్రియ.',
        ta: 'பல்வேறு அரசு உதவித்தொகை திட்டங்களுக்கு விண்ణப்பிக்கும் முழு செயல்முறை.'
      },
      videoUrl: 'https://example.com/video3',
      thumbnailUrl: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=450',
      duration: '7:20',
      category: 'application',
      languages: ['ta', 'en']
    }
  ];

  const videosToShow: VideoData[] = videos.length > 0 ? videos : mockVideos;

  const handlePlayVideo = (video: VideoData) => {
    setSelectedVideo(video);
    // In a real implementation, this would open a video player modal
  };

  return (
    <section className="py-16 bg-background dark:bg-background" data-testid="video-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground dark:text-foreground mb-4 font-serif" data-testid="video-section-title">
            Video Tutorials
          </h2>
          <p className="text-xl text-muted-foreground dark:text-muted-foreground max-w-3xl mx-auto">
            Watch our comprehensive video guides with subtitles available in multiple languages.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {videosToShow.map((video, index) => (
            <div key={video.id} className="bg-card dark:bg-card rounded-xl overflow-hidden shadow-sm border border-border dark:border-border" data-testid={`video-card-${index}`}>
              <div className="relative">
                <img
                  src={video.thumbnailUrl || `https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=450`}
                  alt={video.title[language] || video.title.en}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                  <Button
                    size="sm"
                    className="bg-primary/80 hover:bg-primary text-primary-foreground"
                    onClick={() => handlePlayVideo(video)}
                  >
                    <Play size={16} />
                  </Button>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-foreground dark:text-foreground mb-2">
                  {video.title[language] || video.title.en}
                </h3>
                <p className="text-muted-foreground dark:text-muted-foreground text-sm mb-4">
                  {video.description[language] || video.description.en}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground dark:text-muted-foreground">
                    <Clock size={14} />
                    <span>{video.duration}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    {video.languages.includes(language) && (
                      <span className="text-xs bg-muted dark:bg-muted text-muted-foreground dark:text-muted-foreground px-2 py-1 rounded">
                        {language.toUpperCase()}
                      </span>
                    )}
                    <span className="text-xs bg-muted dark:bg-muted text-muted-foreground dark:text-muted-foreground px-2 py-1 rounded">
                      Subtitles
                    </span>
                  </div>
                </div>
                <Button
                  className="w-full mt-4 bg-primary hover:bg-primary/90 text-primary-foreground"
                  onClick={() => handlePlayVideo(video)}
                  data-testid={`button-watch-video-${index}`}
                >
                  <Play className="mr-2" size={16} />
                  {t('button.watchNow', language)}
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Success Stories */}
        <div className="mt-16" data-testid="success-stories">
          <h3 className="text-2xl font-bold text-foreground dark:text-foreground text-center mb-8">
            Student Success Stories
          </h3>
          <div className="bg-card dark:bg-card rounded-xl p-8 shadow-sm border border-border dark:border-border">
            <img
              src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=400"
              alt="Students sharing their scholarship success stories"
              className="w-full h-64 object-cover rounded-lg mb-6"
            />
            <div className="text-center">
              <h4 className="text-xl font-semibold text-foreground dark:text-foreground mb-2">Real Stories, Real Impact</h4>
              <p className="text-muted-foreground dark:text-muted-foreground mb-6">
                Watch how proper DBT account setup helped thousands of students receive their scholarships on time.
              </p>
              <Button
                className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-3 shadow-sm"
                data-testid="button-watch-success-stories"
              >
                <Play className="mr-2" size={16} />
                Watch Success Stories
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

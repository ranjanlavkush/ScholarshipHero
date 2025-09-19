import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { t } from '@/lib/i18n';
import { Play, Search, Users, Languages } from 'lucide-react';

export function HeroSection() {
  const { language } = useLanguage();

  const handleLearnDBT = () => {
    document.querySelector('#compare')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCheckStatus = () => {
    document.querySelector('#tools')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero-gradient text-primary-foreground py-20" data-testid="hero-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-bold leading-tight font-serif" data-testid="hero-title">
                <span>{t('hero.title', language)}</span>{' '}
                <span className="text-accent">Potential</span>
              </h1>
              <p className="text-xl text-primary-foreground/90 max-w-lg" data-testid="hero-subtitle">
                {t('hero.subtitle', language)}
              </p>
              
              {/* Multilingual taglines */}
              <div className="text-sm text-primary-foreground/80 space-y-1">
                <p>🇮🇳 छात्रवृत्ति के लिए सही खाता खोलें</p>
                <p>🇮🇳 స్కాలర్‌షిప్ కోసం సరైన ఖాతా తెరవండి</p>
                <p>🇮🇳 உதவித்தொகைக்கு சரியான கணக்கை திறக்கவும்</p>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                onClick={handleLearnDBT}
                className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-4 text-lg shadow-lg transition-all transform hover:scale-105"
                data-testid="button-learn-dbt"
              >
                <Play className="mr-2" size={20} />
                {t('hero.learnDBT', language)}
              </Button>
              <Button
                size="lg"
                onClick={handleCheckStatus}
                className="bg-secondary hover:bg-secondary/90 text-secondary-foreground px-8 py-4 text-lg shadow-lg transition-all"
                data-testid="button-check-status"
              >
                <Search className="mr-2" size={20} />
                {t('hero.checkStatus', language)}
              </Button>
            </div>
            
            <div className="flex items-center space-x-6 text-primary-foreground/80">
              <div className="flex items-center space-x-2" data-testid="stat-users">
                <Users className="text-accent" size={20} />
                <span className="font-semibold">50,000+</span>
                <span className="text-sm">Students Helped</span>
              </div>
              <div className="flex items-center space-x-2" data-testid="stat-languages">
                <Languages className="text-accent" size={20} />
                <span>4 Languages</span>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600"
              alt="Students learning about digital banking"
              className="rounded-2xl shadow-2xl w-full h-auto"
              data-testid="hero-image"
            />
            <div className="absolute -bottom-4 -right-4 bg-card dark:bg-card text-card-foreground dark:text-card-foreground p-6 rounded-xl shadow-lg border border-border dark:border-border">
              <div className="text-2xl font-bold text-secondary dark:text-secondary" data-testid="success-rate">98%</div>
              <div className="text-sm text-muted-foreground dark:text-muted-foreground">Success Rate</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

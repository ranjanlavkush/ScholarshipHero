import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { t } from '@/lib/i18n';
import { Rocket, Calculator, Shield } from 'lucide-react';

export function CallToAction() {
  const { language } = useLanguage();

  const handleStartGuide = () => {
    document.querySelector('#guide')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCheckEligibility = () => {
    document.querySelector('#tools')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-16 hero-gradient text-primary-foreground" data-testid="cta-section">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold mb-4 font-serif" data-testid="cta-title">
          Ready to Secure Your Scholarship?
        </h2>
        <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto" data-testid="cta-subtitle">
          Don't let technical barriers prevent you from accessing the education support you deserve. 
          Take action today and ensure your scholarship applications are successful.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            size="lg"
            onClick={handleStartGuide}
            className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-4 text-lg shadow-lg transition-all transform hover:scale-105"
            data-testid="button-start-guide"
          >
            <Rocket className="mr-2" size={20} />
            Start Account Setup
          </Button>
          <Button
            size="lg"
            onClick={handleCheckEligibility}
            className="bg-secondary hover:bg-secondary/90 text-secondary-foreground px-8 py-4 text-lg shadow-lg transition-all"
            data-testid="button-check-eligibility"
          >
            <Calculator className="mr-2" size={20} />
            Check Eligibility
          </Button>
        </div>
        <div className="mt-8 text-primary-foreground/80" data-testid="cta-trust">
          <p className="text-sm flex items-center justify-center">
            <Shield className="mr-2" size={16} />
            Secure • Trusted by 50,000+ students • Government approved information
          </p>
        </div>
      </div>
    </section>
  );
}

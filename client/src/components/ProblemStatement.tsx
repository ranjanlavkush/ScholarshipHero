import { useLanguage } from '@/contexts/LanguageContext';
import { t } from '@/lib/i18n';
import { AlertTriangle, Clock, Ban } from 'lucide-react';

export function ProblemStatement() {
  const { language } = useLanguage();

  const problems = [
    {
      icon: AlertTriangle,
      title: 'Account Confusion',
      description: 'Students open wrong account types, causing scholarship rejections',
      testId: 'problem-confusion'
    },
    {
      icon: Clock,
      title: 'Processing Delays',
      description: 'Non-DBT accounts cause months of delays in scholarship processing',
      testId: 'problem-delays'
    },
    {
      icon: Ban,
      title: 'Missed Opportunities',
      description: 'Critical financial support lost due to technical requirements',
      testId: 'problem-missing'
    }
  ];

  return (
    <section className="py-16 bg-muted dark:bg-muted" data-testid="problem-statement-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground dark:text-foreground mb-4 font-serif" data-testid="problem-title">
            {t('problem.title', language)}
          </h2>
          <p className="text-xl text-muted-foreground dark:text-muted-foreground max-w-3xl mx-auto" data-testid="problem-subtitle">
            {t('problem.subtitle', language)}
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {problems.map((problem, index) => {
            const IconComponent = problem.icon;
            return (
              <div
                key={index}
                className="bg-card dark:bg-card rounded-xl p-6 shadow-sm border border-border dark:border-border text-center"
                data-testid={problem.testId}
              >
                <div className="w-16 h-16 bg-destructive/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <IconComponent className="text-destructive dark:text-destructive" size={24} />
                </div>
                <h3 className="text-lg font-semibold text-foreground dark:text-foreground mb-2">
                  {problem.title}
                </h3>
                <p className="text-muted-foreground dark:text-muted-foreground">
                  {problem.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { useLanguage } from '@/contexts/LanguageContext';
import { t } from '@/lib/i18n';
import { CheckCircle, XCircle, Check, X } from 'lucide-react';

export function ComparisonTable() {
  const { language } = useLanguage();

  const comparisonData = [
    {
      feature: 'Scholarship Disbursement',
      aadhaarLinked: { status: 'May Face Delays', type: 'negative' },
      dbtEnabled: { status: 'Direct & Fast', type: 'positive' }
    },
    {
      feature: 'Government Verification',
      aadhaarLinked: { status: 'Additional Steps Required', type: 'negative' },
      dbtEnabled: { status: 'Pre-verified', type: 'positive' }
    },
    {
      feature: 'Processing Time',
      aadhaarLinked: { status: '2-6 months', type: 'neutral' },
      dbtEnabled: { status: '1-2 weeks', type: 'positive' }
    },
    {
      feature: 'Success Rate',
      aadhaarLinked: { status: '60-70%', type: 'neutral' },
      dbtEnabled: { status: '95-98%', type: 'positive' }
    },
    {
      feature: 'Setup Complexity',
      aadhaarLinked: { status: 'Simple', type: 'neutral' },
      dbtEnabled: { status: 'One-time setup', type: 'positive' }
    }
  ];

  const processSteps = {
    aadhaar: [
      'Open bank account with Aadhaar',
      'Apply for scholarship',
      'Wait for manual verification (2-6 months)',
      'Possible rejection or delay'
    ],
    dbt: [
      'Open DBT-enabled account',
      'Apply for scholarship',
      'Automatic verification (1-2 weeks)',
      'Direct scholarship transfer'
    ]
  };

  return (
    <section id="compare" className="py-16 bg-background dark:bg-background" data-testid="comparison-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground dark:text-foreground mb-4 font-serif" data-testid="comparison-title">
            {t('comparison.title', language)}
          </h2>
          <p className="text-xl text-muted-foreground dark:text-muted-foreground max-w-3xl mx-auto">
            Understanding the key differences between account types will help you make the right choice for scholarship eligibility.
          </p>
        </div>
        
        {/* Comparison Table */}
        <div className="bg-card dark:bg-card rounded-xl shadow-lg border border-border dark:border-border overflow-hidden mb-12" data-testid="comparison-table">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-muted dark:bg-muted">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground dark:text-foreground">Feature</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-foreground dark:text-foreground">
                    <div className="flex items-center justify-center space-x-2">
                      <XCircle className="text-destructive dark:text-destructive" size={16} />
                      <span>Aadhaar-linked Account</span>
                    </div>
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-foreground dark:text-foreground">
                    <div className="flex items-center justify-center space-x-2">
                      <CheckCircle className="text-secondary dark:text-secondary" size={16} />
                      <span>DBT-enabled Account</span>
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border dark:divide-border">
                {comparisonData.map((row, index) => (
                  <tr key={index} className="hover:bg-muted/50 dark:hover:bg-muted/50 transition-colors" data-testid={`comparison-row-${index}`}>
                    <td className="px-6 py-4 text-sm font-medium text-foreground dark:text-foreground">{row.feature}</td>
                    <td className="px-6 py-4 text-center">
                      {row.aadhaarLinked.type === 'negative' ? (
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-destructive/10 text-destructive dark:bg-destructive/10 dark:text-destructive">
                          <X className="mr-1" size={12} />
                          {row.aadhaarLinked.status}
                        </span>
                      ) : (
                        <span className="text-sm text-muted-foreground dark:text-muted-foreground">{row.aadhaarLinked.status}</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-center">
                      {row.dbtEnabled.type === 'positive' ? (
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-secondary/10 text-secondary dark:bg-secondary/10 dark:text-secondary">
                          <Check className="mr-1" size={12} />
                          {row.dbtEnabled.status}
                        </span>
                      ) : (
                        <span className="text-sm text-secondary dark:text-secondary font-semibold">{row.dbtEnabled.status}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Visual Infographic */}
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-card dark:bg-card rounded-xl p-8 shadow-sm border border-border dark:border-border" data-testid="aadhaar-process">
            <h3 className="text-xl font-semibold text-foreground dark:text-foreground mb-6 flex items-center">
              <XCircle className="text-destructive dark:text-destructive mr-3" size={24} />
              Regular Aadhaar-linked Process
            </h3>
            <div className="space-y-4">
              {processSteps.aadhaar.map((step, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                    index < 2 ? 'bg-muted dark:bg-muted text-muted-foreground dark:text-muted-foreground' : 
                    'bg-destructive/10 text-destructive dark:bg-destructive/10 dark:text-destructive'
                  }`}>
                    {index + 1}
                  </div>
                  <p className="text-muted-foreground dark:text-muted-foreground">{step}</p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-card dark:bg-card rounded-xl p-8 shadow-sm border border-border dark:border-border" data-testid="dbt-process">
            <h3 className="text-xl font-semibold text-foreground dark:text-foreground mb-6 flex items-center">
              <CheckCircle className="text-secondary dark:text-secondary mr-3" size={24} />
              DBT-enabled Process
            </h3>
            <div className="space-y-4">
              {processSteps.dbt.map((step, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-secondary/10 rounded-full flex items-center justify-center text-sm font-semibold text-secondary dark:bg-secondary/10 dark:text-secondary">
                    {index + 1}
                  </div>
                  <p className="text-muted-foreground dark:text-muted-foreground">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { useLanguage } from '@/contexts/LanguageContext';
import { ClipboardList, IdCard, GraduationCap, FileText, Image, Home, Phone, Info, Dock, Building, Search, Download } from 'lucide-react';

export function StepByStepGuide() {
  const { language } = useLanguage();
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  const documents = [
    { id: 'aadhaar', label: 'Original Aadhaar Card', icon: IdCard },
    { id: 'education', label: 'Educational Certificates', icon: GraduationCap },
    { id: 'income', label: 'Income Certificate', icon: FileText },
    { id: 'photos', label: 'Passport-size Photos', icon: Image },
    { id: 'address', label: 'Address Proof', icon: Home },
    { id: 'mobile', label: 'Active Mobile Number', icon: Phone },
  ];

  const handleCheckChange = (id: string, checked: boolean) => {
    setCheckedItems(prev => ({ ...prev, [id]: checked }));
  };

  const handleOpenStatusChecker = () => {
    document.querySelector('#tools')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="guide" className="py-16 bg-muted dark:bg-muted" data-testid="guide-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground dark:text-foreground mb-4 font-serif" data-testid="guide-title">
            Complete Setup Guide
          </h2>
          <p className="text-xl text-muted-foreground dark:text-muted-foreground max-w-3xl mx-auto">
            Follow our comprehensive step-by-step process to open a DBT-enabled account and ensure smooth scholarship disbursement.
          </p>
        </div>

        {/* Document Checklist */}
        <div className="bg-card dark:bg-card rounded-xl p-8 shadow-sm border border-border dark:border-border mb-12" data-testid="document-checklist">
          <h3 className="text-xl font-semibold text-foreground dark:text-foreground mb-6 flex items-center">
            <ClipboardList className="text-primary dark:text-primary mr-3" size={24} />
            Required Documents Checklist
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              {documents.slice(0, 3).map((doc) => {
                const IconComponent = doc.icon;
                return (
                  <div key={doc.id} className="flex items-center space-x-3">
                    <Checkbox
                      id={doc.id}
                      checked={checkedItems[doc.id] || false}
                      onCheckedChange={(checked) => handleCheckChange(doc.id, checked as boolean)}
                      className="border-border dark:border-border"
                      data-testid={`checkbox-${doc.id}`}
                    />
                    <label htmlFor={doc.id} className="flex items-center space-x-2 text-muted-foreground dark:text-muted-foreground hover:text-foreground dark:hover:text-foreground transition-colors cursor-pointer">
                      <IconComponent className="text-primary dark:text-primary" size={16} />
                      <span>{doc.label}</span>
                    </label>
                  </div>
                );
              })}
            </div>
            <div className="space-y-4">
              {documents.slice(3).map((doc) => {
                const IconComponent = doc.icon;
                return (
                  <div key={doc.id} className="flex items-center space-x-3">
                    <Checkbox
                      id={doc.id}
                      checked={checkedItems[doc.id] || false}
                      onCheckedChange={(checked) => handleCheckChange(doc.id, checked as boolean)}
                      className="border-border dark:border-border"
                      data-testid={`checkbox-${doc.id}`}
                    />
                    <label htmlFor={doc.id} className="flex items-center space-x-2 text-muted-foreground dark:text-muted-foreground hover:text-foreground dark:hover:text-foreground transition-colors cursor-pointer">
                      <IconComponent className="text-primary dark:text-primary" size={16} />
                      <span>{doc.label}</span>
                    </label>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="mt-6 p-4 bg-accent/10 rounded-lg border border-accent/20">
            <p className="text-sm text-accent-foreground dark:text-accent-foreground flex items-start">
              <Info className="text-accent dark:text-accent mr-2 mt-0.5" size={16} />
              All documents should be recent and clearly legible. Photocopies should be self-attested.
            </p>
          </div>
        </div>

        {/* Process Steps */}
        <div className="space-y-8">
          {/* Step 1 */}
          <div className="bg-card dark:bg-card rounded-xl p-8 shadow-sm border border-border dark:border-border" data-testid="step-1">
            <div className="flex items-start space-x-6">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-primary dark:bg-primary rounded-full flex items-center justify-center">
                  <span className="text-primary-foreground dark:text-primary-foreground font-bold text-lg">1</span>
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-foreground dark:text-foreground mb-3">Visit Participating Bank</h3>
                <p className="text-muted-foreground dark:text-muted-foreground mb-4">
                  Choose from DBT-participating banks like SBI, Bank of India, Canara Bank, or other government-recognized institutions.
                </p>
                <div className="bg-muted/50 dark:bg-muted/50 rounded-lg p-4">
                  <h4 className="font-semibold text-foreground dark:text-foreground mb-2">What to do:</h4>
                  <ul className="list-disc list-inside text-muted-foreground dark:text-muted-foreground space-y-1 text-sm">
                    <li>Ask specifically for a "DBT-enabled Zero Balance account"</li>
                    <li>Mention it's for scholarship disbursement</li>
                    <li>Ensure Aadhaar seeding is completed during account opening</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Step 2 */}
          <div className="bg-card dark:bg-card rounded-xl p-8 shadow-sm border border-border dark:border-border" data-testid="step-2">
            <div className="flex items-start space-x-6">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-primary dark:bg-primary rounded-full flex items-center justify-center">
                  <span className="text-primary-foreground dark:text-primary-foreground font-bold text-lg">2</span>
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-foreground dark:text-foreground mb-3">Complete Aadhaar Seeding</h3>
                <p className="text-muted-foreground dark:text-muted-foreground mb-4">
                  Ensure your Aadhaar number is properly linked and verified with your new bank account.
                </p>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-muted/50 dark:bg-muted/50 rounded-lg p-4">
                    <h4 className="font-semibold text-foreground dark:text-foreground mb-2 flex items-center">
                      <Dock className="text-primary dark:text-primary mr-2" size={16} />
                      Online Method
                    </h4>
                    <ul className="list-disc list-inside text-muted-foreground dark:text-muted-foreground space-y-1 text-sm">
                      <li>Use your bank's mobile app or website</li>
                      <li>Navigate to "Aadhaar Seeding" section</li>
                      <li>Enter Aadhaar number and verify with OTP</li>
                    </ul>
                  </div>
                  <div className="bg-muted/50 dark:bg-muted/50 rounded-lg p-4">
                    <h4 className="font-semibold text-foreground dark:text-foreground mb-2 flex items-center">
                      <Building className="text-secondary dark:text-secondary mr-2" size={16} />
                      Branch Method
                    </h4>
                    <ul className="list-disc list-inside text-muted-foreground dark:text-muted-foreground space-y-1 text-sm">
                      <li>Visit bank branch with Aadhaar card</li>
                      <li>Fill Aadhaar seeding form</li>
                      <li>Get acknowledgment receipt</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Step 3 */}
          <div className="bg-card dark:bg-card rounded-xl p-8 shadow-sm border border-border dark:border-border" data-testid="step-3">
            <div className="flex items-start space-x-6">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-primary dark:bg-primary rounded-full flex items-center justify-center">
                  <span className="text-primary-foreground dark:text-primary-foreground font-bold text-lg">3</span>
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-foreground dark:text-foreground mb-3">Verify DBT Status</h3>
                <p className="text-muted-foreground dark:text-muted-foreground mb-4">
                  Confirm that your account is properly enabled for Direct Benefit Transfer (DBT) before applying for scholarships.
                </p>
                <Button
                  onClick={handleOpenStatusChecker}
                  className="bg-secondary hover:bg-secondary/90 text-secondary-foreground px-6 py-3 shadow-sm"
                  data-testid="button-open-status-checker"
                >
                  <Search className="mr-2" size={16} />
                  Check DBT Status Now
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Downloadable Forms */}
        <div className="mt-12 bg-card dark:bg-card rounded-xl p-8 shadow-sm border border-border dark:border-border" data-testid="downloadable-forms">
          <h3 className="text-xl font-semibold text-foreground dark:text-foreground mb-6 flex items-center">
            <Download className="text-primary dark:text-primary mr-3" size={24} />
            Downloadable Forms & Resources
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: 'Account Opening Form', description: 'Pre-filled application' },
              { name: 'Aadhaar Seeding Form', description: 'For branch submission' },
              { name: 'Document Checklist', description: 'Printable reference' }
            ].map((form, index) => (
              <button
                key={index}
                className="block p-4 bg-muted/50 dark:bg-muted/50 rounded-lg hover:bg-muted dark:hover:bg-muted transition-colors group text-left"
                data-testid={`download-form-${index}`}
              >
                <div className="flex items-center space-x-3">
                  <FileText className="text-destructive dark:text-destructive" size={24} />
                  <div>
                    <h4 className="font-semibold text-foreground dark:text-foreground group-hover:text-primary dark:group-hover:text-primary">
                      {form.name}
                    </h4>
                    <p className="text-sm text-muted-foreground dark:text-muted-foreground">
                      {form.description}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

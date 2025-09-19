import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { useLanguage } from '@/contexts/LanguageContext';
import { t } from '@/lib/i18n';
import { apiRequest } from '@/lib/queryClient';
import { Search, MapPin, CheckCircle } from 'lucide-react';
import type { AccountStatus } from '@/types';

export function InteractiveTools() {
  const { language } = useLanguage();
  const { toast } = useToast();
  const [accountForm, setAccountForm] = useState({
    aadhaarNumber: '',
    accountNumber: ''
  });
  const [locationForm, setLocationForm] = useState({
    location: '',
    bank: 'all'
  });
  const [accountStatus, setAccountStatus] = useState<AccountStatus | null>(null);
  const [isChecking, setIsChecking] = useState(false);
  const [isSearching, setIsSearching] = useState(false);

  const handleCheckStatus = async () => {
    if (!accountForm.aadhaarNumber || !accountForm.accountNumber) {
      toast({
        title: "Missing Information",
        description: "Please enter both Aadhaar number and account number",
        variant: "destructive",
      });
      return;
    }

    setIsChecking(true);
    try {
      const response = await apiRequest('POST', '/api/check-account-status', accountForm);
      const result = await response.json();
      setAccountStatus(result);
      
      toast({
        title: "Status Check Complete",
        description: result.message,
        variant: result.isDbtenabled ? "default" : "destructive",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to check account status. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsChecking(false);
    }
  };

  const handleFindBanks = () => {
    if (!locationForm.location) {
      toast({
        title: "Location Required",
        description: "Please enter your location to find nearby banks",
        variant: "destructive",
      });
      return;
    }

    setIsSearching(true);
    // Simulate bank search
    setTimeout(() => {
      setIsSearching(false);
      toast({
        title: "Banks Found",
        description: "Found 5 DBT-participating banks near your location",
      });
    }, 1500);
  };

  return (
    <section id="tools" className="py-16 bg-background dark:bg-background" data-testid="tools-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground dark:text-foreground mb-4 font-serif" data-testid="tools-title">
            Interactive Tools
          </h2>
          <p className="text-xl text-muted-foreground dark:text-muted-foreground max-w-3xl mx-auto">
            Use our tools to check your account status, find nearby banks, and calculate scholarship eligibility.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Account Status Checker */}
          <div className="bg-card dark:bg-card rounded-xl p-8 shadow-sm border border-border dark:border-border" data-testid="status-checker">
            <h3 className="text-xl font-semibold text-foreground dark:text-foreground mb-6 flex items-center">
              <Search className="text-primary dark:text-primary mr-3" size={24} />
              {t('tools.statusChecker', language)}
            </h3>
            <div className="space-y-6">
              <div>
                <Label htmlFor="aadhaar" className="text-foreground dark:text-foreground">Aadhaar Number</Label>
                <Input
                  id="aadhaar"
                  type="text"
                  placeholder="Enter your 12-digit Aadhaar number"
                  value={accountForm.aadhaarNumber}
                  onChange={(e) => setAccountForm(prev => ({ ...prev, aadhaarNumber: e.target.value }))}
                  className="mt-2"
                  data-testid="input-aadhaar"
                />
              </div>
              <div>
                <Label htmlFor="account" className="text-foreground dark:text-foreground">Bank Account Number</Label>
                <Input
                  id="account"
                  type="text"
                  placeholder="Enter your account number"
                  value={accountForm.accountNumber}
                  onChange={(e) => setAccountForm(prev => ({ ...prev, accountNumber: e.target.value }))}
                  className="mt-2"
                  data-testid="input-account"
                />
              </div>
              <Button
                onClick={handleCheckStatus}
                disabled={isChecking}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                data-testid="button-check-status"
              >
                <Search className="mr-2" size={16} />
                {isChecking ? 'Checking...' : t('button.checkStatus', language)}
              </Button>
              
              {/* Sample Results Display */}
              {accountStatus && (
                <div className="bg-secondary/10 border border-secondary/20 rounded-lg p-4" data-testid="status-result">
                  <div className="flex items-center space-x-3 mb-3">
                    <CheckCircle className="text-secondary dark:text-secondary" size={20} />
                    <h4 className="font-semibold text-secondary dark:text-secondary">
                      DBT Status: {accountStatus.isDbtenabled ? 'Active' : 'Inactive'}
                    </h4>
                  </div>
                  <p className="text-sm text-secondary dark:text-secondary mb-2">{accountStatus.message}</p>
                  <ul className="text-sm text-secondary dark:text-secondary space-y-1">
                    {accountStatus.nextSteps.map((step, index) => (
                      <li key={index}>✓ {step}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

          {/* Bank Branch Locator */}
          <div className="bg-card dark:bg-card rounded-xl p-8 shadow-sm border border-border dark:border-border" data-testid="bank-locator">
            <h3 className="text-xl font-semibold text-foreground dark:text-foreground mb-6 flex items-center">
              <MapPin className="text-secondary dark:text-secondary mr-3" size={24} />
              {t('tools.bankLocator', language)}
            </h3>
            <div className="space-y-6">
              <div>
                <Label htmlFor="location" className="text-foreground dark:text-foreground">Your Location</Label>
                <Input
                  id="location"
                  type="text"
                  placeholder="Enter city, pincode, or address"
                  value={locationForm.location}
                  onChange={(e) => setLocationForm(prev => ({ ...prev, location: e.target.value }))}
                  className="mt-2"
                  data-testid="input-location"
                />
              </div>
              <div>
                <Label htmlFor="bank-select" className="text-foreground dark:text-foreground">Preferred Bank</Label>
                <Select value={locationForm.bank} onValueChange={(value) => setLocationForm(prev => ({ ...prev, bank: value }))}>
                  <SelectTrigger className="mt-2" data-testid="select-bank">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All DBT-Participating Banks</SelectItem>
                    <SelectItem value="sbi">State Bank of India</SelectItem>
                    <SelectItem value="boi">Bank of India</SelectItem>
                    <SelectItem value="canara">Canara Bank</SelectItem>
                    <SelectItem value="pnb">Punjab National Bank</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button
                onClick={handleFindBanks}
                disabled={isSearching}
                className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground"
                data-testid="button-find-banks"
              >
                <Search className="mr-2" size={16} />
                {isSearching ? 'Searching...' : 'Find Nearby Banks'}
              </Button>
              
              {/* Sample Map Display */}
              <div className="bg-muted dark:bg-muted rounded-lg h-48 flex items-center justify-center" data-testid="map-placeholder">
                <div className="text-center text-muted-foreground dark:text-muted-foreground">
                  <MapPin className="mx-auto mb-2" size={32} />
                  <p>Interactive Map will appear here</p>
                  <p className="text-sm">Showing nearby DBT-participating banks</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

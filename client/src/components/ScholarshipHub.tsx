import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { apiRequest } from '@/lib/queryClient';
import { Calculator, Calendar, School, University, Award, Clock, HourglassIcon } from 'lucide-react';
import type { EligibilityResult } from '@/types';

export function ScholarshipHub() {
  const { toast } = useToast();
  const [eligibilityForm, setEligibilityForm] = useState({
    educationLevel: '',
    category: '',
    annualIncome: ''
  });
  const [eligibilityResult, setEligibilityResult] = useState<EligibilityResult | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);

  const handleCalculateEligibility = async () => {
    if (!eligibilityForm.educationLevel || !eligibilityForm.category || !eligibilityForm.annualIncome) {
      toast({
        title: "Missing Information",
        description: "Please fill all fields to calculate eligibility",
        variant: "destructive",
      });
      return;
    }

    setIsCalculating(true);
    try {
      const response = await apiRequest('POST', '/api/calculate-eligibility', {
        educationLevel: eligibilityForm.educationLevel,
        category: eligibilityForm.category,
        annualIncome: parseInt(eligibilityForm.annualIncome)
      });
      const result = await response.json();
      setEligibilityResult(result);
      
      toast({
        title: "Eligibility Calculated",
        description: result.eligible 
          ? `You're eligible for ${result.scholarships.length} scholarship(s)`
          : "No scholarships found for your criteria",
        variant: result.eligible ? "default" : "destructive",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to calculate eligibility. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsCalculating(false);
    }
  };

  const timelineItems = [
    {
      title: 'Applications Open',
      period: 'July 1, 2024 - August 31, 2024',
      status: 'completed',
      icon: Award,
      color: 'text-secondary'
    },
    {
      title: 'Document Verification',
      period: 'September 1, 2024 - September 30, 2024',
      status: 'in-progress',
      icon: Clock,
      color: 'text-accent'
    },
    {
      title: 'Results Announcement',
      period: 'October 15, 2024',
      status: 'pending',
      icon: HourglassIcon,
      color: 'text-muted-foreground'
    }
  ];

  const scholarshipTypes = [
    {
      title: 'Pre-Matric Scholarships',
      icon: School,
      classes: '1st to 10th',
      amount: '₹3,000 - ₹12,000',
      income: '₹2.5 Lakhs',
      color: 'text-primary'
    },
    {
      title: 'Post-Matric Scholarships',
      icon: University,
      classes: '11th onwards',
      amount: '₹20,000 - ₹80,000',
      income: '₹8 Lakhs',
      color: 'text-secondary'
    }
  ];

  return (
    <section className="py-16 bg-muted dark:bg-muted" data-testid="scholarship-hub-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground dark:text-foreground mb-4 font-serif" data-testid="scholarship-hub-title">
            Scholarship Information Hub
          </h2>
          <p className="text-xl text-muted-foreground dark:text-muted-foreground max-w-3xl mx-auto">
            Explore scholarship opportunities, check your eligibility, and track application timelines.
          </p>
        </div>

        {/* Eligibility Calculator */}
        <div className="bg-card dark:bg-card rounded-xl p-8 shadow-sm border border-border dark:border-border mb-8" data-testid="eligibility-calculator">
          <h3 className="text-xl font-semibold text-foreground dark:text-foreground mb-6 flex items-center">
            <Calculator className="text-primary dark:text-primary mr-3" size={24} />
            Scholarship Eligibility Calculator
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div>
                <Label className="text-foreground dark:text-foreground">Education Level</Label>
                <Select value={eligibilityForm.educationLevel} onValueChange={(value) => setEligibilityForm(prev => ({ ...prev, educationLevel: value }))}>
                  <SelectTrigger className="mt-2" data-testid="select-education-level">
                    <SelectValue placeholder="Select education level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pre-matric">Pre-Matric (Class 1-10)</SelectItem>
                    <SelectItem value="post-matric">Post-Matric (Class 11-12)</SelectItem>
                    <SelectItem value="higher">Higher Education (Graduation)</SelectItem>
                    <SelectItem value="post-graduate">Post Graduate</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-foreground dark:text-foreground">Category</Label>
                <Select value={eligibilityForm.category} onValueChange={(value) => setEligibilityForm(prev => ({ ...prev, category: value }))}>
                  <SelectTrigger className="mt-2" data-testid="select-category">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="SC">SC</SelectItem>
                    <SelectItem value="ST">ST</SelectItem>
                    <SelectItem value="OBC">OBC</SelectItem>
                    <SelectItem value="General">General</SelectItem>
                    <SelectItem value="EWS">EWS</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-foreground dark:text-foreground">Annual Family Income (₹)</Label>
                <Input
                  type="number"
                  placeholder="Enter annual income"
                  value={eligibilityForm.annualIncome}
                  onChange={(e) => setEligibilityForm(prev => ({ ...prev, annualIncome: e.target.value }))}
                  className="mt-2"
                  data-testid="input-annual-income"
                />
              </div>
              <Button
                onClick={handleCalculateEligibility}
                disabled={isCalculating}
                className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
                data-testid="button-calculate-eligibility"
              >
                <Calculator className="mr-2" size={16} />
                {isCalculating ? 'Calculating...' : 'Check Eligibility'}
              </Button>
            </div>
            <div className="bg-muted/50 dark:bg-muted/50 rounded-lg p-6" data-testid="eligibility-results">
              <h4 className="font-semibold text-foreground dark:text-foreground mb-4 flex items-center">
                <Award className="text-secondary dark:text-secondary mr-2" size={20} />
                Eligible Scholarships
              </h4>
              {eligibilityResult ? (
                <div className="space-y-3">
                  {eligibilityResult.scholarships.length > 0 ? (
                    eligibilityResult.scholarships.map((scholarship, index) => (
                      <div key={index} className="p-3 bg-card dark:bg-card rounded-lg border border-border dark:border-border">
                        <h5 className="font-semibold text-foreground dark:text-foreground text-sm">
                          {scholarship.name?.en || 'Scholarship'}
                        </h5>
                        <p className="text-xs text-muted-foreground dark:text-muted-foreground">
                          Amount: ₹{scholarship.minAmount?.toLocaleString()} - ₹{scholarship.maxAmount?.toLocaleString()}/year
                        </p>
                        <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-secondary/10 text-secondary dark:bg-secondary/10 dark:text-secondary mt-1">
                          Eligible
                        </span>
                      </div>
                    ))
                  ) : eligibilityResult.eligible === false ? (
                    <p className="text-muted-foreground dark:text-muted-foreground">No scholarships match your criteria</p>
                  ) : (
                    <p className="text-muted-foreground dark:text-muted-foreground">Calculate eligibility to see results</p>
                  )}
                </div>
              ) : (
                <p className="text-muted-foreground dark:text-muted-foreground">Calculate eligibility to see results</p>
              )}
            </div>
          </div>
        </div>

        {/* Application Timeline */}
        <div className="bg-card dark:bg-card rounded-xl p-8 shadow-sm border border-border dark:border-border mb-8" data-testid="application-timeline">
          <h3 className="text-xl font-semibold text-foreground dark:text-foreground mb-6 flex items-center">
            <Calendar className="text-secondary dark:text-secondary mr-3" size={24} />
            Application Timeline 2024-25
          </h3>
          <div className="space-y-6">
            {timelineItems.map((item, index) => {
              const IconComponent = item.icon;
              return (
                <div key={index} className="flex items-start space-x-4" data-testid={`timeline-item-${index}`}>
                  <div className="flex-shrink-0">
                    <div className={`w-10 h-10 ${item.status === 'completed' ? 'bg-secondary' : item.status === 'in-progress' ? 'bg-accent' : 'bg-muted border-2 border-border'} rounded-full flex items-center justify-center`}>
                      <IconComponent className={`${item.status === 'completed' ? 'text-secondary-foreground' : item.status === 'in-progress' ? 'text-accent-foreground' : item.color} dark:${item.color}`} size={16} />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-foreground dark:text-foreground">{item.title}</h4>
                    <p className="text-muted-foreground dark:text-muted-foreground text-sm">{item.period}</p>
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium mt-1 ${
                      item.status === 'completed' ? 'bg-secondary/10 text-secondary' :
                      item.status === 'in-progress' ? 'bg-accent/10 text-accent-foreground' :
                      'bg-muted text-muted-foreground'
                    } dark:${
                      item.status === 'completed' ? 'bg-secondary/10 text-secondary' :
                      item.status === 'in-progress' ? 'bg-accent/10 text-accent-foreground' :
                      'bg-muted text-muted-foreground'
                    }`}>
                      {item.status === 'completed' ? 'Completed' :
                       item.status === 'in-progress' ? 'In Progress' : 'Pending'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Scheme Comparison */}
        <div className="grid md:grid-cols-2 gap-8">
          {scholarshipTypes.map((type, index) => {
            const IconComponent = type.icon;
            return (
              <div key={index} className="bg-card dark:bg-card rounded-xl p-8 shadow-sm border border-border dark:border-border" data-testid={`scheme-${index}`}>
                <h3 className="text-lg font-semibold text-foreground dark:text-foreground mb-4 flex items-center">
                  <IconComponent className={`${type.color} dark:${type.color} mr-3`} size={24} />
                  {type.title}
                </h3>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground dark:text-muted-foreground">Classes</span>
                    <span className="font-medium text-foreground dark:text-foreground">{type.classes}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground dark:text-muted-foreground">Amount Range</span>
                    <span className="font-medium text-foreground dark:text-foreground">{type.amount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground dark:text-muted-foreground">Income Limit</span>
                    <span className="font-medium text-foreground dark:text-foreground">{type.income}</span>
                  </div>
                  <Button
                    variant="outline"
                    className={`w-full ${type.color} hover:${type.color.replace('text-', 'bg-')}/20 dark:${type.color} dark:hover:${type.color.replace('text-', 'bg-')}/20`}
                    data-testid={`button-view-details-${index}`}
                  >
                    View Details
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

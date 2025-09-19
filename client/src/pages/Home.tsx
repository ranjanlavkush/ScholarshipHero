import { HeroSection } from '@/components/HeroSection';
import { ProblemStatement } from '@/components/ProblemStatement';
import { ComparisonTable } from '@/components/ComparisonTable';
import { StepByStepGuide } from '@/components/StepByStepGuide';
import { InteractiveTools } from '@/components/InteractiveTools';
import { ScholarshipHub } from '@/components/ScholarshipHub';
import { VideoSection } from '@/components/VideoSection';
import { FAQSection } from '@/components/FAQSection';
import { CallToAction } from '@/components/CallToAction';

export default function Home() {
  return (
    <div className="min-h-screen" data-testid="home-page">
      <HeroSection />
      <ProblemStatement />
      <ComparisonTable />
      <StepByStepGuide />
      <InteractiveTools />
      <ScholarshipHub />
      <VideoSection />
      <FAQSection />
      <CallToAction />
    </div>
  );
}

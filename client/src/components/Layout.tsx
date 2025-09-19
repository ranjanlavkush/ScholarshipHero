import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-background dark:bg-background text-foreground dark:text-foreground">
      <Navigation />
      <main>{children}</main>
      <Footer />
    </div>
  );
}

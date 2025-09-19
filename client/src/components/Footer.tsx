import { useLanguage } from '@/contexts/LanguageContext';
import { t } from '@/lib/i18n';
import { GraduationCap, Facebook, Twitter, Youtube, Send, Heart } from 'lucide-react';

export function Footer() {
  const { language, setLanguage, availableLanguages } = useLanguage();

  const footerSections = [
    {
      title: 'Quick Links',
      links: [
        { label: 'Account Comparison', href: '#compare' },
        { label: 'Setup Guide', href: '#guide' },
        { label: 'Status Checker', href: '#tools' },
        { label: 'Bank Locator', href: '#tools' }
      ]
    },
    {
      title: 'Support',
      links: [
        { label: 'Help Center', href: '#' },
        { label: 'Live Chat', href: '#' },
        { label: 'Video Call Support', href: '#' },
        { label: 'Contact Us', href: '#' }
      ]
    },
    {
      title: 'Languages',
      links: availableLanguages.map(lang => ({
        label: lang.nativeName,
        href: '#',
        onClick: () => setLanguage(lang.code)
      })) as Array<{label: string; href: string; onClick?: () => void}>
    }
  ];

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Youtube, href: '#', label: 'YouTube' },
    { icon: Send, href: '#', label: 'Telegram' }
  ];

  const handleLinkClick = (href: string, onClick?: () => void) => {
    if (onClick) {
      onClick();
      return;
    }
    
    if (href.startsWith('#')) {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer className="bg-card dark:bg-card border-t border-border dark:border-border" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div data-testid="footer-brand">
            <h3 className="text-lg font-semibold text-foreground dark:text-foreground mb-4 flex items-center">
              <GraduationCap className="mr-2" size={20} />
              Scholarship Hero
            </h3>
            <p className="text-muted-foreground dark:text-muted-foreground text-sm mb-4">
              Empowering students with knowledge to access government scholarships through proper banking setup.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    className="text-muted-foreground dark:text-muted-foreground hover:text-primary dark:hover:text-primary transition-colors"
                    aria-label={social.label}
                    data-testid={`social-link-${social.label.toLowerCase()}`}
                  >
                    <IconComponent size={20} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Footer Sections */}
          {footerSections.map((section, index) => (
            <div key={index} data-testid={`footer-section-${index}`}>
              <h4 className="font-semibold text-foreground dark:text-foreground mb-4">{section.title}</h4>
              <ul className="space-y-2 text-sm">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <button
                      onClick={() => handleLinkClick(link.href, link.onClick)}
                      className="text-muted-foreground dark:text-muted-foreground hover:text-primary dark:hover:text-primary transition-colors text-left"
                      data-testid={`footer-link-${section.title.toLowerCase().replace(' ', '-')}-${linkIndex}`}
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        {/* Footer Bottom */}
        <div className="border-t border-border dark:border-border mt-8 pt-8 flex flex-col md:flex-row justify-between items-center" data-testid="footer-bottom">
          <p className="text-muted-foreground dark:text-muted-foreground text-sm">
            © 2024 Scholarship Hero. All rights reserved. | Privacy Policy | Terms of Service
          </p>
          <p className="text-muted-foreground dark:text-muted-foreground text-sm mt-2 md:mt-0 flex items-center">
            <Heart className="text-destructive dark:text-destructive mr-1" size={14} />
            Made for Indian Students
          </p>
        </div>
      </div>
    </footer>
  );
}

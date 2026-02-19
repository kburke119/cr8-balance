import { Link, useLocation } from "wouter";

const quickLinks = [
  { name: "Benefits", href: "/benefits" },
  { name: "FAQ & Safety", href: "/faq" },
  { name: "Insights", href: "/blog" },
  { name: "Contact", href: "/contact" },
];

export default function Footer() {
  const [location] = useLocation();
  const shopUrl = import.meta.env.VITE_MOSAIC_GREEN_URL || "https://mosaic.green/";

  const handleContactClick = (e: React.MouseEvent) => {
    e.preventDefault();
    
    // If not on home page, navigate to home with hash
    if (location !== '/') {
      window.location.href = '/#contact';
      return;
    }
    
    // If on home page, scroll to contact section
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };


  return (
    <footer className="bg-gradient-to-br from-charcoal via-charcoal/95 to-charcoal text-white py-16 relative overflow-hidden" data-testid="footer">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-secondary to-accent opacity-60"></div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {/* Brand Column */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-4">Cre8 Balance</h3>
            <p className="text-gray-400 mb-4">
              Education-first dispensary guiding you to better sleep, calmer days, and balanced living through intentional cannabis use.
            </p>
            <p className="text-gray-400 text-sm">
              Dispensary • Wellness • Lifestyle
            </p>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-4">Quick Links</h3>
            <nav className="space-y-3">
              {quickLinks.map((link) => (
                link.name === 'Contact' ? (
                  <button
                    key={link.name}
                    onClick={handleContactClick}
                    className="block text-gray-400 hover:text-primary transition-colors text-left"
                    data-testid={`footer-link-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {link.name}
                  </button>
                ) : (
                  <Link key={link.name} href={link.href} data-testid={`footer-link-${link.name.toLowerCase().replace(/\s+/g, '-')}`}>
                    <span className="block text-gray-400 hover:text-primary transition-colors">
                      {link.name}
                    </span>
                  </Link>
                )
              ))}
            </nav>
          </div>

          {/* Legal Column */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-4">Legal & Safety</h3>
            <div className="space-y-3 text-gray-400 text-sm">
              <p>For adults 21+ and qualified medical patients.</p>
              <p>Content is educational, not medical advice.</p>
              <p>Consume responsibly. Do not drive under the influence.</p>
              <p>Keep out of reach of children and pets.</p>
              <div className="pt-4 space-y-2">
                <Link href="/privacy" data-testid="footer-link-privacy">
                  <span className="block hover:text-primary transition-colors">Privacy Policy</span>
                </Link>
                <Link href="/terms" data-testid="footer-link-terms">
                  <span className="block hover:text-primary transition-colors">Terms of Service</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-700">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2024 Cre8 Balance. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a
                href="#"
                className="text-gray-400 hover:text-primary transition-colors"
                aria-label="Instagram"
                data-testid="social-instagram"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987s11.987-5.367 11.987-11.987C24.004 5.367 18.637.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.49-3.321-1.321C4.258 14.795 3.768 13.644 3.768 12.348c0-1.297.49-2.448 1.321-3.321.872-.831 2.024-1.321 3.321-1.321 1.297 0 2.448.49 3.321 1.321.831.872 1.321 2.024 1.321 3.321 0 1.297-.49 2.448-1.321 3.321-.872.831-2.024 1.321-3.321 1.321z"/>
                </svg>
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-primary transition-colors"
                aria-label="Twitter"
                data-testid="social-twitter"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"/>
                </svg>
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-primary transition-colors"
                aria-label="Facebook"
                data-testid="social-facebook"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

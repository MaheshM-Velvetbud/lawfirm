import { Button } from '@/components/ui/button';
import { Scale, Phone, MessageCircle, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'Practice Areas', href: '#services' },
    { name: 'Contact', href: '#contact' }
  ];

  const practiceAreas = [
    'Corporate Law',
    'Arbitration',
    'Litigation',
    'Investment Funds',
    'Intellectual Property'
  ];

  return (
    <footer className="bg-primary text-white">
      <div className="container mx-auto px-4">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Company Info */}
            <div className="lg:col-span-2">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-gradient-gold rounded-lg flex items-center justify-center">
                  <Scale className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-display font-bold">RAK Law Firm</h3>
                  <p className="text-sm opacity-80">Since 1987</p>
                </div>
              </div>
              
              <p className="text-lg opacity-90 leading-relaxed mb-6 max-w-md">
                Your premier legal partner with decades of experience. We serve as trusted advisors, 
                guiding you on business, economic, financial, and administrative matters.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  className="bg-gradient-gold text-white hover:shadow-gold-glow transition-all duration-300"
                  onClick={() => window.open('https://booking.rajbasso.com/', '_blank')}
                >
                  Book Consultation
                </Button>
                <Button 
                  variant="outline"
                  className="border-white/30 text-green-400 hover:bg-white/10"
                  onClick={() => window.open('https://wa.me/+96899507275', '_blank')}
                >
                  <MessageCircle className="mr-2 w-4 h-4" />
                  WhatsApp
                </Button>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-display font-semibold mb-6 text-gold">
                Quick Links
              </h4>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <a 
                      href={link.href}
                      className="opacity-80 hover:opacity-100 hover:text-gold transition-all duration-300"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Practice Areas */}
            <div>
              <h4 className="text-lg font-display font-semibold mb-6 text-gold">
                Practice Areas
              </h4>
              <ul className="space-y-3">
                {practiceAreas.map((area) => (
                  <li key={area} className="opacity-80 hover:opacity-100 transition-opacity duration-300">
                    {area}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact Information */}
          <div className="mt-16 pt-12 border-t border-white/20">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gold/20 rounded-lg flex items-center justify-center">
                  <Phone className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <p className="font-semibold">Call Us</p>
                  <p className="opacity-80">+968 2448848</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gold/20 rounded-lg flex items-center justify-center">
                  <MessageCircle className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <p className="font-semibold text-green-500">WhatsApp</p>
                  <p className="opacity-80">+968 99507275</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gold/20 rounded-lg flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <p className="font-semibold">Location</p>
                  <p className="opacity-80">Sultanate of Oman</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-white/20">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm opacity-70 text-center md:text-left">
              © {currentYear} RAK Law Firm. All rights reserved. | Founded in 1987
            </p>
            <div className="flex items-center space-x-6 text-sm opacity-70">
              <span>Advocacy and judiciary are the wings of justice</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
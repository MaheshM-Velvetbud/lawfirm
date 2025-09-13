import { Button } from '@/components/ui/button';
import { ArrowRight, Scale, Users, Award } from 'lucide-react';
import heroImage from '@/assets/hero-bg.jpg';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-primary/80"></div>
      </div>

      {/* Floating Background Elements */}
      <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-gold/10 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-1/3 left-1/4 w-48 h-48 bg-gold/5 rounded-full blur-2xl animate-float" style={{ animationDelay: '2s' }}></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center text-white">
          {/* Trust Indicators */}
          <div className="flex justify-center items-center space-x-8 mb-8 opacity-90">
            <div className="flex items-center space-x-2">
              <Award className="w-5 h-5 text-gold" />
              <span className="text-sm font-medium">Since 1987</span>
            </div>
            <div className="flex items-center space-x-2">
              <Users className="w-5 h-5 text-gold" />
              <span className="text-sm font-medium">Expert Team</span>
            </div>
            <div className="flex items-center space-x-2">
              <Scale className="w-5 h-5 text-gold" />
              <span className="text-sm font-medium">Trusted Advisors</span>
            </div>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold mb-6 animate-slide-up">
            <span className="block mb-2">Advocacy and</span>
            <span className="block mb-2">Judiciary are</span>
            <span className="block hero-text">the wings of justice</span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl mb-4 max-w-3xl mx-auto leading-relaxed animate-slide-up opacity-90" style={{ animationDelay: '0.2s' }}>
            We are committed to the principles of fairness and credibility
          </p>

          {/* Experience Badge */}
          <div className="inline-flex items-center space-x-4 bg-white/10 backdrop-blur-md rounded-full px-8 py-4 mb-12 animate-slide-up" style={{ animationDelay: '0.4s' }}>
            <div className="text-center">
              <div className="text-4xl font-display font-bold text-gold">37+</div>
              <div className="text-sm opacity-90">Years of Experience</div>
            </div>
          </div>

          {/* Call to Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up" style={{ animationDelay: '0.6s' }}>
            <Button
              size="lg"
              className="bg-gradient-gold text-white hover:shadow-gold-glow transition-all duration-300 text-lg px-8 py-6"
              onClick={() => window.open('https://booking.rajbasso.com/', '_blank')}
            >
              Book Consultation
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/30  bg-black text-white hover:bg-white/10 backdrop-blur-sm text-lg px-8 py-6"
              onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Learn More About Us
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
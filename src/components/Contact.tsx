import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Phone, 
  MessageCircle, 
  Calendar, 
  MapPin, 
  Mail, 
  Clock,
  ArrowRight
} from 'lucide-react';

const Contact = () => {
  const contactMethods = [
    {
      icon: Phone,
      title: "Call Us",
      subtitle: "Speak directly with our team",
      contact: "+968 2448848",
      action: () => window.open('tel:+96824448848', '_self'),
      buttonText: "Call Now",
      primary: true
    },
    {
      icon: MessageCircle,
      title: "WhatsApp",
      subtitle: "Quick messaging support",
      contact: "+968 99507275",
      action: () => window.open('https://wa.me/+96899507275', '_blank'),
      buttonText: "Message Us",
      primary: false
    },
    {
      icon: Calendar,
      title: "Book Appointment",
      subtitle: "Schedule a consultation",
      contact: "Online Booking",
      action: () => window.open('https://booking.rajbasso.com/', '_blank'),
      buttonText: "Book Now",
      primary: true
    }
  ];

  const officeInfo = [
    {
      icon: MapPin,
      title: "Office Location",
      details: "Sultanate of Oman"
    },
    {
      icon: Clock,
      title: "Business Hours",
      details: "Sunday - Thursday\n8:00 AM - 6:00 PM"
    },
    {
      icon: Mail,
      title: "Email",
      details: "info@rajbasso.com"
    }
  ];

  return (
    <section id="contact" className="py-24 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4 text-gold border-gold/30">
              Get In Touch
            </Badge>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-primary mb-6">
              Contact RAK Law Firm
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Ready to discuss your legal needs? Our experienced team is here to provide 
              professional legal advice and services tailored to your specific requirements.
            </p>
          </div>

          {/* Contact Methods */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {contactMethods.map((method, index) => (
              <Card 
                key={index} 
                className={`group hover:shadow-elegant-lg transition-all duration-500 hover:-translate-y-2 ${
                  method.primary ? 'ring-2 ring-gold/20 bg-gradient-to-br from-gold/5 to-transparent' : ''
                }`}
              >
                <CardHeader className="text-center">
                  <div className={`w-16 h-16 mx-auto rounded-2xl flex items-center justify-center mb-4 ${
                    method.primary 
                      ? 'bg-gradient-gold text-white' 
                      : 'bg-gold/10 text-gold group-hover:bg-gradient-gold group-hover:text-white'
                  } transition-all duration-300`}>
                    <method.icon className="w-8 h-8" />
                  </div>
                  <CardTitle className="text-xl font-display text-primary">
                    {method.title}
                  </CardTitle>
                  <p className="text-muted-foreground">{method.subtitle}</p>
                </CardHeader>
                
                <CardContent className="text-center">
                  <p className="font-semibold text-primary mb-6">{method.contact}</p>
                  <Button 
                    className={`w-full ${
                      method.primary 
                        ? 'bg-gradient-gold text-white hover:shadow-gold-glow' 
                        : 'bg-primary text-white hover:bg-primary-dark'
                    } transition-all duration-300`}
                    onClick={method.action}
                  >
                    {method.buttonText}
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Office Information */}
            <div>
              <h3 className="text-2xl font-display font-bold text-primary mb-8">
                Office Information
              </h3>
              <div className="space-y-6">
                {officeInfo.map((info, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gold/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <info.icon className="w-6 h-6 text-gold" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-primary mb-1">{info.title}</h4>
                      <p className="text-muted-foreground whitespace-pre-line">{info.details}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Contact Card */}
            <Card className="bg-primary text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold/10 rounded-full blur-2xl"></div>
              <CardContent className="p-8 relative">
                <h3 className="text-2xl font-display font-bold mb-4">
                  Need Immediate Assistance?
                </h3>
                <p className="text-lg opacity-90 mb-8 leading-relaxed">
                  Our legal experts are available to discuss your case and provide 
                  immediate guidance on urgent legal matters.
                </p>
                
                <div className="space-y-4">
                  <Button 
                    size="lg"
                    className="w-full bg-gradient-gold text-white hover:shadow-gold-glow transition-all duration-300"
                    onClick={() => window.open('tel:+96824448848', '_self')}
                  >
                    <Phone className="mr-2 w-5 h-5" />
                    Call +968 2448848
                  </Button>
                  
                  <Button 
                    size="lg"
                    variant="outline"
                    className="w-full border-white/30 text-white hover:bg-white/10"
                    onClick={() => window.open('https://wa.me/+96899507275', '_blank')}
                  >
                    <MessageCircle className="mr-2 w-5 h-5" />
                    WhatsApp Chat
                  </Button>
                </div>

                <div className="mt-8 pt-6 border-t border-white/20">
                  <p className="text-sm opacity-70 text-center">
                    Available 24/7 for urgent legal matters
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
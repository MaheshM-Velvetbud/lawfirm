import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Building, 
  Gavel, 
  Briefcase, 
  TrendingUp, 
  Copyright,
  ArrowRight,
  CheckCircle
} from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Building,
      title: "Corporate Law",
      description: "Comprehensive corporate legal services including business formation, compliance, contracts, and corporate governance.",
      features: ["Business Formation", "Corporate Compliance", "Contract Drafting", "Mergers & Acquisitions"]
    },
    {
      icon: Gavel,
      title: "Arbitration",
      description: "Expert arbitration services for dispute resolution with efficient, cost-effective alternatives to traditional litigation.",
      features: ["Commercial Arbitration", "International Disputes", "Mediation Services", "Expert Witness"]
    },
    {
      icon: Briefcase,
      title: "Litigation",
      description: "Skilled litigation representation across various courts with a track record of successful outcomes for our clients.",
      features: ["Civil Litigation", "Commercial Disputes", "Court Representation", "Legal Strategy"]
    },
    {
      icon: TrendingUp,
      title: "Investment Funds",
      description: "Specialized legal advice for investment funds, financial regulations, and capital market transactions.",
      features: ["Fund Formation", "Regulatory Compliance", "Securities Law", "Financial Structuring"]
    },
    {
      icon: Copyright,
      title: "Intellectual Property",
      description: "Protect your innovations and creative works with our comprehensive intellectual property legal services.",
      features: ["Patent Protection", "Trademark Registration", "Copyright Law", "IP Litigation"]
    }
  ];

  return (
    <section id="services" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4 text-gold border-gold/30">
              Our Expertise
            </Badge>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-primary mb-6">
              Areas of Practice
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              At our office, you'll find a dedicated team of seasoned lawyers and consultants representing a spectrum of legal institutions and members of bar associations. With a multicultural and multilingual approach, we're attuned to our clients' needs.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {services.map((service, index) => (
              <Card 
                key={index} 
                className="group hover:shadow-elegant-lg transition-all duration-500 hover:-translate-y-2 relative overflow-hidden border-border/50"
              >
                {/* Hover Effect Background */}
                <div className="absolute inset-0 bg-gradient-gold opacity-0 group-hover:opacity-5 transition-opacity duration-500"></div>
                
                <CardHeader className="relative">
                  <div className="w-16 h-16 bg-gold/10 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-gradient-gold transition-all duration-300">
                    <service.icon className="w-8 h-8 text-gold group-hover:text-white transition-colors duration-300" />
                  </div>
                  <CardTitle className="text-xl font-display text-primary group-hover:text-primary-dark transition-colors duration-300">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                
                <CardContent className="relative">
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  
                  <div className="space-y-3 mb-6">
                    {service.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center space-x-3">
                        <CheckCircle className="w-4 h-4 text-gold flex-shrink-0" />
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <Button 
                    variant="ghost" 
                    className="w-full group-hover:bg-gold/10 transition-colors duration-300"
                  >
                    Learn More
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="text-center">
            <Card className="max-w-4xl mx-auto bg-gradient-subtle border-gold/20">
              <CardContent className="p-12">
                <h3 className="text-3xl font-display font-bold text-primary mb-4">
                  Ready to Discuss Your Legal Needs?
                </h3>
                <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                  Our expert legal team is ready to provide you with professional counsel and services rooted in genuine comprehension of the intricacies of both issues and laws.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button 
                    size="lg"
                    className="bg-gradient-gold text-white hover:shadow-gold-glow transition-all duration-300"
                    onClick={() => window.open('https://booking.rajbasso.com/', '_blank')}
                  >
                    Schedule Consultation
                  </Button>
                  <Button 
                    size="lg"
                    variant="outline"
                    className="border-gold/30 text-gold hover:bg-gold/5"
                    onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  >
                    Contact Us Today
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
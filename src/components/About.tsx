import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Building2, Users2, Globe, Shield } from 'lucide-react';
import teamPhoto from '@/assets/team-photo.jpg';

const About = () => {
  const highlights = [
    {
      icon: Building2,
      title: "Founded in 1987",
      description: "Decades of legal excellence and professional service"
    },
    {
      icon: Users2,
      title: "Multicultural Team",
      description: "Diverse legal professionals from various institutions"
    },
    {
      icon: Globe,
      title: "Multilingual Service",
      description: "Serving clients in multiple languages and jurisdictions"
    },
    {
      icon: Shield,
      title: "Trusted Advisors",
      description: "Beyond representation - comprehensive business guidance"
    }
  ];

  return (
    <section id="about" className="py-24 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4 text-gold border-gold/30">
              About RAK Law Firm
            </Badge>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-primary mb-6">
              Welcome to RAK
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Your Premier Legal Partner with Decades of Experience
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-display font-semibold text-primary mb-4">
                  Founded in 1987
                </h3>
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  At RAK, we are your dedicated team of legal professionals with a wealth of experience drawn from diverse legal institutions and bar associations. Our multicultural and multilingual team doesn't just act as legal representatives; we serve as trusted advisors, guiding you on business, economic, financial, and administrative matters.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Our expertise, built over decades, lies in offering professional advice and services rooted in a deep understanding of the laws and issues that matter most to you.
                </p>
              </div>

              {/* Highlights Grid */}
              <div className="grid sm:grid-cols-2 gap-6">
                {highlights.map((highlight, index) => (
                  <Card key={index} className="group hover:shadow-elegant transition-all duration-300 hover:-translate-y-1">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 bg-gold/10 rounded-lg flex items-center justify-center group-hover:bg-gradient-gold transition-all duration-300">
                          <highlight.icon className="w-6 h-6 text-gold group-hover:text-white transition-colors duration-300" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-primary mb-2">{highlight.title}</h4>
                          <p className="text-sm text-muted-foreground leading-relaxed">{highlight.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Team Photo */}
            <div className="relative">
              <div className="relative overflow-hidden rounded-2xl shadow-elegant-lg">
                <img 
                  src={teamPhoto} 
                  alt="RAK Law Firm Team" 
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent"></div>
              </div>
              
              {/* Floating Stats */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-elegant p-6 animate-float">
                <div className="text-center">
                  <div className="text-3xl font-display font-bold text-primary mb-1">37+</div>
                  <div className="text-sm text-muted-foreground">Years of Excellence</div>
                </div>
              </div>
              
              <div className="absolute -top-6 -right-6 bg-gradient-gold rounded-2xl shadow-gold-glow p-6 text-white animate-float" style={{ animationDelay: '2s' }}>
                <div className="text-center">
                  <div className="text-2xl font-display font-bold mb-1">1000+</div>
                  <div className="text-sm opacity-90">Cases Won</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
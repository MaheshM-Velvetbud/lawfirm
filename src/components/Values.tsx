import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Target, Heart, Shield, Scale } from 'lucide-react';

const Values = () => {
  return (
    <section className="py-24 bg-primary text-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-gold/5 rounded-full blur-2xl"></div>

      <div className="container mx-auto px-4 relative">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4 text-gold border-gold/30 bg-gold/10">
              Our Foundation
            </Badge>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
              Goals & Values
            </h2>
            <div className="max-w-4xl mx-auto space-y-8">
              <div className="relative">
                <Scale className="w-12 h-12 text-gold mx-auto mb-6" />
                <p className="text-xl md:text-2xl leading-relaxed font-light">
                  Embracing the Legal Profession as the <span className="text-gold font-medium">Sentinel of Rights</span>, 
                  the <span className="text-gold font-medium">Vanguard of the Rule of Law</span>, and the <span className="text-gold font-medium">Defenders of Justice</span>.
                </p>
              </div>
              
              <p className="text-lg opacity-90 leading-relaxed">
                These Are the Unwavering Pillars of Our Judicial Legacy, Stalwart as Virtue, 
                as Ageless as Justice, and as Essential as a Stronghold.
              </p>
            </div>
          </div>

          {/* Values Cards */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <Card className="bg-white/10 backdrop-blur-md border-white/20 hover:bg-white/15 transition-all duration-300">
              <CardContent className="p-8">
                <div className="flex items-start space-x-4">
                  <div className="w-16 h-16 bg-gold/20 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <Target className="w-8 h-8 text-gold" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-display font-bold mb-4 text-gold">
                      Our Goals
                    </h3>
                    <p className="text-lg text-gray-300 leading-relaxed opacity-90">
                      Embracing the Legal Profession as the Sentinel of Rights, the Vanguard of the Rule of Law, 
                      and the Defenders of Justice. These are the unwavering pillars of our judicial legacy, 
                      stalwart as virtue, as ageless as justice, and as essential as a stronghold.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/10 backdrop-blur-md border-white/20 hover:bg-white/15 transition-all duration-300">
              <CardContent className="p-8">
                <div className="flex items-start space-x-4">
                  <div className="w-16 h-16 bg-gold/20 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <Heart className="w-8 h-8 text-gold" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-display font-bold mb-4 text-gold">
                      Our Values
                    </h3>
                    <p className="text-lg text-gray-300 leading-relaxed opacity-90">
                      Championing the autonomy of the legal profession is the cornerstone of upholding justice. 
                      Drawing from our wealth of legal and professional experience since 1987, 
                      we pave the way for a robust and principled professional journey.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-display font-bold text-gold mb-2">37+</div>
              <div className="text-sm opacity-80">Years of Excellence</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-display font-bold text-gold mb-2">1000+</div>
              <div className="text-sm opacity-80">Cases Handled</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-display font-bold text-gold mb-2">500+</div>
              <div className="text-sm opacity-80">Satisfied Clients</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-display font-bold text-gold mb-2">24/7</div>
              <div className="text-sm opacity-80">Client Support</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Values;
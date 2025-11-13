import { Shield, Clock, Award, Users } from 'lucide-react';

export const WhyMaxlinSection = () => {
  const reasons = [
    {
      icon: Shield,
      title: "Trusted & Reliable",
      description: "18+ years of consistent service delivery with zero compromise on quality and safety standards."
    },
    {
      icon: Clock,
      title: "24/7 Availability",
      description: "Round-the-clock service availability for emergency cleaning and maintenance requirements."
    },
    {
      icon: Award,
      title: "Certified Excellence",
      description: "Professionally trained staff with industry certifications and adherence to international standards."
    },
    {
      icon: Users,
      title: "Customer-First Approach",
      description: "Personalized solutions tailored to meet specific client needs with dedicated account management."
    }
  ];

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="animate-slide-in-left">
            <h2 className="text-base font-semibold text-footer mb-4 tracking-wide uppercase">
              Why Choose Us
            </h2>
            <h3 className="text-5xl md:text-6xl font-bold mb-6">
              Why Maxlin Enterprise Limited Stands Out
            </h3>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              With nearly two decades of experience in the cleaning and hygiene industry, 
              Maxlin Enterprise Limited has established itself as Zambia's most trusted 
              partner for comprehensive cleaning solutions.
            </p>

            <div className="space-y-6">
              {reasons.map((reason, index) => (
                <div key={index} className="flex items-start space-x-4 group">
                  <div className="flex-shrink-0 w-14 h-14 bg-footer/10 rounded-xl flex items-center justify-center group-hover:bg-footer group-hover:text-white transition-all duration-300">
                    <reason.icon className="h-7 w-7" />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold mb-2 group-hover:text-footer transition-colors">
                      {reason.title}
                    </h4>
                    <p className="text-muted-foreground leading-relaxed text-base">
                      {reason.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Images Grid */}
          <div className="animate-slide-in-right">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img 
                  src="/lovable-uploads/7b63e188-3acc-4af3-9e4d-48824983a2ea.png"
                  alt="Maxlin professional with cleaning supplies"
                  className="w-full h-64 object-cover rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300"
                />
                <img 
                  src="/lovable-uploads/ae159f75-394f-4b27-99dd-63cef4db4bfa.png"
                  alt="Maxlin professional floor cleaning service"
                  className="w-full h-72 object-cover object-center rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300"
                />
              </div>
              <div className="space-y-4 pt-8">
                <img 
                  src="/lovable-uploads/c578dd06-5f81-4b11-9bfc-3b243c9e70fd.png"
                  alt="Professional cleaning equipment and cart"
                  className="w-full h-72 object-cover rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300"
                />
                <img 
                  src="/lovable-uploads/e6bce558-d1ed-4796-a2a0-e26528a1ee7a.png"
                  alt="Maxlin Enterprise team in uniform"
                  className="w-full h-64 object-cover rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
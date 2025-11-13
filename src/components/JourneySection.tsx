import { CheckCircle, Heart, Leaf, Users } from 'lucide-react';

export const JourneySection = () => {
  const features = [
    {
      icon: CheckCircle,
      title: "Excellence in Every Service",
      description: "We maintain the highest standards in all our cleaning and hygiene services."
    },
    {
      icon: Users,
      title: "Customer-Centric Approach", 
      description: "Your satisfaction is our priority, with personalized solutions for every client."
    },
    {
      icon: Leaf,
      title: "Environmental Responsibility",
      description: "Committed to eco-friendly practices that protect our environment."
    },
    {
      icon: Heart,
      title: "Dedicated Zambian Ownership",
      description: "Built on dedication, honesty, and passion for transforming spaces."
    }
  ];

  return (
    <section id="about" className="py-16 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in-up">
          <h2 className="text-base font-semibold text-footer mb-4 tracking-wide uppercase">
            Discover Our Journey
          </h2>
          <h3 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-footer to-footer-light bg-clip-text text-transparent">
            Explore the Heart of Maxlin Enterprise Limited
          </h3>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 items-center">
          {/* Content */}
          <div className="animate-slide-in-left flex-1">
            <div className="prose prose-lg max-w-none">
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                Welcome to Maxlin Enterprise Limited, a Zambian-owned company that embarked on its journey 
                in 2006 as Maxlin Enterprise and later evolved into Maxlin Enterprise LTD upon its 
                incorporation in 2010. Our story is a testament to dedication, integrity, and a commitment 
                to excellence that has defined our path since the beginning.
              </p>
              
              {/* Image on Desktop - between paragraphs */}
              <div className="hidden lg:block my-8">
                <div className="relative group">
                  <div className="absolute -inset-6 bg-gradient-to-r from-footer/30 to-footer-light/30 rounded-2xl blur-2xl opacity-90 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                    <img 
                      src="/lovable-uploads/2b219e29-df11-4977-8428-e31ca186b69b.png"
                      alt="Maxlin Enterprise Team"
                      className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-footer/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                </div>
              </div>
              
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                From our humble origins, we have grown into a company that ensures a unique blend of 
                expertise, personalized service, and environmental responsibility. Maxlin Enterprise 
                Limited is more than just a service provider; we are your dedicated partner in creating 
                a clean, safe, and healthy environment.
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-footer/10 rounded-lg flex items-center justify-center">
                    <feature.icon className="h-6 w-6 text-footer" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1 text-base">{feature.title}</h4>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 p-6 bg-footer/5 border border-footer/10 rounded-xl">
              <p className="text-footer font-medium text-lg">
                "At Maxlin, our journey is built on dedication, honesty, and a passion for transforming 
                spaces. We believe in creating not just environments but lasting impressions, reflecting 
                our commitment to excellence and the heart we infuse into every project."
              </p>
            </div>
          </div>

          {/* Image - Mobile only (below content on mobile) */}
          <div className="lg:hidden animate-slide-in-right w-full">
            <div className="relative group">
              <div className="absolute -inset-6 bg-gradient-to-r from-footer/30 to-footer-light/30 rounded-2xl blur-2xl opacity-90 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                <img 
                  src="/lovable-uploads/2b219e29-df11-4977-8428-e31ca186b69b.png"
                  alt="Maxlin Enterprise Team"
                  className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-footer/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
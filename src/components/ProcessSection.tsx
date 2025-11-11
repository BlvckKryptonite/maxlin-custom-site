import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';

const ProcessSection = () => {
  const steps = [
    {
      number: "01",
      title: "Consultation and Needs Assessment",
      description: "Client expresses interest leading to thorough consultation. We understand specific requirements and define project scope for clarity.",
      image: "/lovable-uploads/b0d71794-f433-4d37-b535-666ffaef96b7.png",
    },
    {
      number: "02", 
      title: "Tailored Service Proposal",
      description: "Crafting customized solutions with transparent communication and flexible options tailored to your unique needs.",
      image: "/lovable-uploads/6de9d3f9-4e15-41df-93f7-fbf01444f5fe.png",
    },
    {
      number: "03",
      title: "Service Execution and Quality Assurance", 
      description: "Our skilled team implements approved proposals with precision, conducts regular quality checks, and provides updates.",
      image: "/lovable-uploads/629e17f3-2cb7-4a7c-8e73-7ffffae7ba91.png",
    },
    {
      number: "04",
      title: "Client Satisfaction and Follow-up",
      description: "We gather feedback, address questions, and provide comprehensive post-service support for complete satisfaction.",
      image: "/lovable-uploads/377a18c8-9ca1-4a06-9e00-d1f24d26b5c0.png",
    },
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-primary font-semibold mb-4 tracking-wider">Process</p>
          <h2 className="text-4xl font-bold text-foreground mb-6">How It Works</h2>
        </div>

        {/* Desktop Grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="text-center group">
              <div className="relative mb-6">
                <div className="w-32 h-32 mx-auto bg-primary/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors duration-300 overflow-hidden">
                  <img 
                    src={step.image} 
                    alt={step.title}
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
                <div className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-sm font-bold w-8 h-8 rounded-full flex items-center justify-center">
                  {step.number}
                </div>
              </div>
              
              <h3 className="text-xl font-semibold text-foreground mb-4 leading-tight">
                {step.title}
              </h3>
              
              <p className="text-muted-foreground text-sm leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Mobile Carousel */}
        <div className="md:hidden">
          <Carousel className="w-full">
            <CarouselContent>
              {steps.map((step, index) => (
                <CarouselItem key={index} className="basis-[85%]">
                  <div className="text-center group p-6 bg-card rounded-2xl shadow-md h-full">
                    <div className="relative mb-6 flex justify-center">
                      <div className="w-32 h-32 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300 overflow-hidden">
                        <img 
                          src={step.image} 
                          alt={step.title}
                          className="w-full h-full object-cover rounded-full"
                        />
                      </div>
                      <div className="absolute -top-2 right-[calc(50%-56px)] bg-primary text-primary-foreground text-sm font-bold w-8 h-8 rounded-full flex items-center justify-center">
                        {step.number}
                      </div>
                    </div>
                    
                    <h3 className="text-xl font-semibold text-foreground mb-4 leading-tight">
                      {step.title}
                    </h3>
                    
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-2" />
            <CarouselNext className="right-2" />
          </Carousel>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
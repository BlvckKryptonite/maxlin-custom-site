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
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-footer font-semibold mb-4 tracking-wider text-base">Process</p>
          <h2 className="text-5xl md:text-6xl font-bold text-foreground mb-6">How It Works</h2>
        </div>

        {/* Desktop Grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="text-center group">
              <div className="relative mb-6">
                <div className="w-36 h-36 mx-auto bg-footer/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-footer/20 transition-colors duration-300 overflow-hidden">
                  <img 
                    src={step.image} 
                    alt={step.title}
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
                <div className="absolute -top-2 -right-2 bg-footer text-primary-foreground text-base font-bold w-10 h-10 rounded-full flex items-center justify-center">
                  {step.number}
                </div>
              </div>
              
              <h3 className="text-xl font-semibold text-foreground mb-4 leading-tight">
                {step.title}
              </h3>
              
              <p className="text-muted-foreground text-base leading-relaxed">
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
                      <div className="w-36 h-36 bg-footer/10 rounded-full flex items-center justify-center group-hover:bg-footer/20 transition-colors duration-300 overflow-hidden">
                        <img 
                          src={step.image} 
                          alt={step.title}
                          className="w-full h-full object-cover rounded-full"
                        />
                      </div>
                      <div className="absolute -top-2 right-[calc(50%-64px)] bg-footer text-primary-foreground text-base font-bold w-10 h-10 rounded-full flex items-center justify-center">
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
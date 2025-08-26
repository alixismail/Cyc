import { Award, Clock, HeadphonesIcon, Zap } from 'lucide-react';

const WhyChooseUs = () => {
  const reasons = [
    {
      icon: Zap,
      title: "Creative Ideas",
      description: "Fresh, innovative concepts that break through the noise and capture attention in crowded markets."
    },
    {
      icon: Award,
      title: "Proven Results",
      description: "Track record of delivering measurable outcomes with data-driven strategies and optimization."
    },
    {
      icon: HeadphonesIcon,
      title: "Dedicated Support",
      description: "24/7 communication and support from our team of marketing experts and strategists."
    },
    {
      icon: Clock,
      title: "Fast Execution",
      description: "Agile approach to campaign deployment and quick turnaround times without compromising quality."
    }
  ];

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-purple-100 rounded-full opacity-30 -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/10 rounded-full opacity-50 translate-x-1/3 translate-y-1/3" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Why Choose <span className="bg-gradient-primary bg-clip-text text-transparent">CYC Marketing</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We combine creativity, strategy, and technology to deliver marketing solutions that drive real business growth
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {reasons.map((reason, index) => (
            <div 
              key={reason.title}
              className="flex items-start space-x-6 p-8 rounded-2xl bg-gradient-card hover:bg-white hover:shadow-xl transition-all duration-500 group"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="w-16 h-16 bg-gradient-primary rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                <reason.icon className="w-8 h-8 text-white" />
              </div>
              
              <div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4 group-hover:text-primary transition-colors">
                  {reason.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {reason.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <div className="inline-flex items-center space-x-4 bg-gradient-primary text-white px-8 py-4 rounded-full">
            <span className="text-lg font-semibold">Ready to get started?</span>
            <button 
              className="bg-white text-primary px-6 py-2 rounded-full font-semibold hover:bg-gray-100 transition-colors"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Contact Us
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
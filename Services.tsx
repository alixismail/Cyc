import { 
  Share2, 
  Palette, 
  PenTool, 
  Target, 
  Search, 
  Users 
} from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Share2,
      title: "Social Media Marketing",
      description: "Engage your audience across all platforms with strategic content that builds community and drives conversions."
    },
    {
      icon: Palette,
      title: "Branding & Design",
      description: "Create memorable brand identities that resonate with your target audience and stand out in the market."
    },
    {
      icon: PenTool,
      title: "Content Creation",
      description: "Compelling content that tells your brand story and connects with customers on an emotional level."
    },
    {
      icon: Target,
      title: "Paid Ads & Growth",
      description: "Data-driven advertising campaigns that maximize ROI and accelerate business growth across channels."
    },
    {
      icon: Search,
      title: "SEO & Web Development",
      description: "Boost online visibility with optimized websites and SEO strategies that drive organic traffic."
    },
    {
      icon: Users,
      title: "Influencer Marketing",
      description: "Connect with the right influencers to amplify your brand message and reach new audiences authentically."
    }
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Our <span className="bg-gradient-primary bg-clip-text text-transparent">Services</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive marketing solutions designed to elevate your brand and drive measurable results
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={service.title}
              className="card-service group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-16 h-16 bg-gradient-primary rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <service.icon className="w-8 h-8 text-white" />
              </div>
              
              <h3 className="text-xl font-bold text-gray-800 mb-4 group-hover:text-primary transition-colors">
                {service.title}
              </h3>
              
              <p className="text-muted-foreground leading-relaxed mb-6">
                {service.description}
              </p>
              
              <div className="flex items-center text-primary font-semibold group-hover:translate-x-2 transition-transform">
                Learn More
                <span className="ml-2">→</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
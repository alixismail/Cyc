import { ExternalLink, TrendingUp } from 'lucide-react';

const Portfolio = () => {
  const portfolioItems = [
    {
      title: "E-commerce Brand Launch",
      category: "Branding & Social Media",
      result: "+300% Sales Growth",
      description: "Complete brand identity and social media strategy for fashion startup",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&h=300&fit=crop"
    },
    {
      title: "Tech Startup Campaign",
      category: "Paid Ads & Content",
      result: "50K+ New Users",
      description: "Multi-channel campaign driving user acquisition and engagement",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=300&fit=crop"
    },
    {
      title: "Restaurant Chain Revival",
      category: "SEO & Local Marketing",
      result: "+400% Online Orders",
      description: "Local SEO and digital presence optimization for restaurant group",
      image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=500&h=300&fit=crop"
    },
    {
      title: "SaaS Product Launch",
      category: "Content & Influencer",
      result: "1M+ Impressions",
      description: "Strategic content marketing and influencer partnerships",
      image: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=500&h=300&fit=crop"
    },
    {
      title: "Healthcare Platform",
      category: "Branding & Web Dev",
      result: "+250% Conversions",
      description: "Complete digital transformation and user experience optimization",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=500&h=300&fit=crop"
    },
    {
      title: "Fitness Brand Campaign",
      category: "Social Media & Ads",
      result: "100K+ Followers",
      description: "Viral social media campaigns and community building strategy",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&h=300&fit=crop"
    }
  ];

  return (
    <section id="portfolio" className="py-20 bg-gradient-subtle">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Our <span className="bg-gradient-primary bg-clip-text text-transparent">Success Stories</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Real results for real businesses. See how we've helped brands achieve remarkable growth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolioItems.map((item, index) => (
            <div 
              key={item.title}
              className="card-portfolio group cursor-pointer"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.title}
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-80 transition-opacity duration-300 flex items-center justify-center">
                  <ExternalLink className="w-8 h-8 text-white" />
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
                    {item.category}
                  </span>
                  <div className="flex items-center text-green-600 text-sm font-semibold">
                    <TrendingUp className="w-4 h-4 mr-1" />
                    {item.result}
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12 space-y-4">
          <button 
            className="btn-hero-primary mr-4"
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Get a Quote
          </button>
          <button 
            className="btn-hero-secondary"
            onClick={() => window.open('https://wa.me/15559876543?text=Hi%20CYC%20Marketing!%20I%27d%20like%20to%20see%20more%20of%20your%20portfolio%20and%20discuss%20a%20project.', '_blank')}
          >
            WhatsApp Us
          </button>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
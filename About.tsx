import { Target, Lightbulb, TrendingUp, Users } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: Lightbulb,
      title: "Creativity",
      description: "Innovative solutions that capture attention and drive engagement"
    },
    {
      icon: Target,
      title: "Results-Driven",
      description: "Strategic approach focused on measurable outcomes and ROI"
    },
    {
      icon: TrendingUp,
      title: "Growth",
      description: "Scalable strategies that evolve with your business needs"
    },
    {
      icon: Users,
      title: "Partnership",
      description: "Collaborative relationships built on trust and transparency"
    }
  ];

  return (
    <section id="about" className="py-20 bg-gradient-subtle">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            About <span className="bg-gradient-primary bg-clip-text text-transparent">CYC Marketing</span>
          </h2>
          <p className="text-xl text-muted-foreground leading-relaxed">
            We are a dynamic marketing agency dedicated to elevating brands through innovative digital strategies. 
            Our team combines creativity with data-driven insights to deliver exceptional results that transform 
            businesses into industry leaders. From startups to established enterprises, we craft personalized 
            marketing solutions that resonate with audiences and drive sustainable growth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <div 
              key={value.title}
              className="bg-white rounded-2xl p-8 text-center shadow-md hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-6">
                <value.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">{value.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
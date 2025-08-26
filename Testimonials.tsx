import { useState } from 'react';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      name: "Sarah Johnson",
      position: "CEO, TechStart Inc.",
      content: "CYC Marketing transformed our digital presence completely. Their strategic approach and creative campaigns helped us achieve a 300% increase in online sales within just 6 months.",
      rating: 5,
      company: "TechStart"
    },
    {
      name: "Michael Chen",
      position: "Marketing Director, FitLife",
      content: "Working with CYC has been a game-changer. Their social media strategies and influencer partnerships drove incredible engagement and helped us build a community of over 100K loyal followers.",
      rating: 5,
      company: "FitLife"
    },
    {
      name: "Emily Rodriguez",
      position: "Founder, EcoStyle",
      content: "The team at CYC understood our brand vision perfectly. Their branding and content creation services elevated our startup to compete with established players in the sustainability market.",
      rating: 5,
      company: "EcoStyle"
    },
    {
      name: "David Thompson",
      position: "CMO, RestaurantGroup",
      content: "CYC's local SEO and digital marketing strategies were exactly what our restaurant chain needed. We saw a 400% increase in online orders and significant improvement in customer acquisition.",
      rating: 5,
      company: "RestaurantGroup"
    }
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-20 bg-gradient-hero relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 border border-white rounded-full" />
        <div className="absolute bottom-20 right-20 w-48 h-48 border border-white rounded-full" />
        <div className="absolute top-1/2 left-1/4 w-16 h-16 border border-white rounded-full" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            What Our <span className="text-purple-200">Clients Say</span>
          </h2>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            Don't just take our word for it. Here's what our clients have to say about working with CYC Marketing.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative bg-white/10 backdrop-blur-md rounded-3xl p-8 md:p-12">
            <Quote className="w-16 h-16 text-purple-200 mb-6" />
            
            <div className="mb-8">
              <p className="text-xl md:text-2xl text-white leading-relaxed mb-6">
                "{testimonials[currentTestimonial].content}"
              </p>
              
              <div className="flex items-center mb-4">
                {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-white font-bold text-lg">
                  {testimonials[currentTestimonial].name}
                </h4>
                <p className="text-purple-200">
                  {testimonials[currentTestimonial].position}
                </p>
              </div>

              <div className="flex items-center space-x-4">
                <button
                  onClick={prevTestimonial}
                  className="w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors"
                >
                  <ChevronLeft className="w-6 h-6 text-white" />
                </button>
                <button
                  onClick={nextTestimonial}
                  className="w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors"
                >
                  <ChevronRight className="w-6 h-6 text-white" />
                </button>
              </div>
            </div>
          </div>

          {/* Testimonial Indicators */}
          <div className="flex justify-center space-x-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentTestimonial ? 'bg-white' : 'bg-white/30'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
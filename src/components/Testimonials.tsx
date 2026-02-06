import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Hope Kakoho",
    rating: 5,
    text: "Best store in town 'jungle store...!!' don't even go far if you really need a genuine and affordable gadget in Lusaka just visit jungle stores.",
  },
  {
    name: "Herve Muhindo",
    rating: 5,
    text: "Need a good quality and strong phone? Say less, junglestores has your back. Jungle store are the best 🔥.",
  },
  {
    name: "Mutohela Matambo",
    rating: 5,
    badge: "Local Guide",
    text: "...get top high quality electronic gadgets, phones and phone accessories. Try them out..........",
  },
];

const Testimonials = () => {
  return (
    <section id="reviews" className="py-24 bg-navy relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-gold font-heading text-lg tracking-[0.2em] uppercase mb-3">
            Customer Love
          </p>
          <h2 className="font-heading text-4xl md:text-5xl text-foreground">
            What People <span className="text-gradient-gold">Say</span>
          </h2>
        </div>

        {/* Testimonials grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.name}
              className="relative p-8 bg-card/50 backdrop-blur-sm rounded-xl border border-border/30 hover:border-gold/30 transition-all duration-300"
            >
              {/* Quote icon */}
              <Quote className="absolute top-6 right-6 w-8 h-8 text-gold/20" />
              
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-gold text-gold" />
                ))}
              </div>

              {/* Text */}
              <p className="text-foreground/90 font-body leading-relaxed mb-6 italic">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-gold flex items-center justify-center">
                  <span className="text-primary-foreground font-heading text-lg">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="text-foreground font-medium">{testimonial.name}</p>
                  {testimonial.badge && (
                    <p className="text-gold text-sm">{testimonial.badge}</p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

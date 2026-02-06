import { Smartphone, RefreshCw, Wrench, Headphones } from "lucide-react";

const services = [
  {
    icon: Smartphone,
    title: "Latest Smartphones",
    description: "Wide selection of the latest iPhones, Samsungs, and premium devices at competitive prices.",
  },
  {
    icon: RefreshCw,
    title: "iPhone Swaps",
    description: "Trade in your old device and upgrade to the latest model with our hassle-free swap program.",
  },
  {
    icon: Wrench,
    title: "Expert Repairs",
    description: "Professional phone repairs by certified technicians. Screen replacements, battery fixes, and more.",
  },
  {
    icon: Headphones,
    title: "Premium Accessories",
    description: "Cases, chargers, earbuds, and all the accessories you need to enhance your device.",
  },
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-navy-light relative">
      {/* Decorative top border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-gold font-heading text-lg tracking-[0.2em] uppercase mb-3">
            What We Offer
          </p>
          <h2 className="font-heading text-4xl md:text-5xl text-foreground">
            Our <span className="text-gradient-gold">Services</span>
          </h2>
        </div>

        {/* Services grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group p-8 bg-card rounded-xl border border-border/50 hover:border-gold/50 transition-all duration-500 hover:shadow-gold/10 hover:shadow-2xl hover:-translate-y-2"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-14 h-14 rounded-lg bg-gradient-gold flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <service.icon className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="font-heading text-2xl text-foreground mb-3">
                {service.title}
              </h3>
              <p className="text-muted-foreground font-body leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Decorative bottom border */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
    </section>
  );
};

export default Services;

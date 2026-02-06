import { CheckCircle } from "lucide-react";

const features = [
  "Wide selection of latest iPhones & Samsungs",
  "Premium phone accessories",
  "Expert team to guide your purchase",
  "Best swap deals in Lusaka",
  "Professional repair services",
  "Exceptional customer service",
];

const About = () => {
  return (
    <section id="about" className="py-24 bg-navy-light relative">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <div>
            <p className="text-gold font-heading text-lg tracking-[0.2em] uppercase mb-3">
              About Us
            </p>
            <h2 className="font-heading text-4xl md:text-5xl text-foreground mb-6">
              Welcome to{" "}
              <span className="text-gradient-gold">JungleStores</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Welcome to our one-stop shop for all your smartphone needs! We pride ourselves on 
              offering a wide selection of the latest iPhones, Samsungs, and premium phone accessories. 
              Whether you're looking for cutting-edge technology or stylish add-ons, our expert team 
              is here to guide you in finding the perfect fit.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Embrace the future of communication with our top-notch products and exceptional 
              customer service. Experience the ultimate smartphone shopping experience today!
            </p>

            {/* Features list */}
            <div className="grid sm:grid-cols-2 gap-4">
              {features.map((feature) => (
                <div key={feature} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-gold flex-shrink-0" />
                  <span className="text-foreground/90">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right - decorative element */}
          <div className="relative">
            <div className="aspect-square max-w-md mx-auto relative">
              {/* Decorative circles */}
              <div className="absolute inset-0 border-2 border-gold/20 rounded-full" />
              <div className="absolute inset-8 border-2 border-gold/30 rounded-full" />
              <div className="absolute inset-16 border-2 border-gold/40 rounded-full animate-pulse-subtle" />
              
              {/* Center content */}
              <div className="absolute inset-24 bg-gradient-gold rounded-full flex items-center justify-center shadow-gold">
                <div className="text-center">
                  <p className="font-heading text-4xl text-primary-foreground">JS</p>
                  <p className="text-primary-foreground/80 text-sm tracking-wider">LUSAKA</p>
                </div>
              </div>

              {/* Floating elements */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-card p-4 rounded-lg shadow-elegant">
                <p className="text-gold font-heading text-2xl">57K+</p>
                <p className="text-muted-foreground text-xs">Followers</p>
              </div>
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 bg-card p-4 rounded-lg shadow-elegant">
                <p className="text-gold font-heading text-2xl">5★</p>
                <p className="text-muted-foreground text-xs">Rating</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

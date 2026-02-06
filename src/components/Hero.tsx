import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";
import logo from "@/assets/logo.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy via-navy-light to-navy" />
      
      {/* Decorative sparkles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-gold-light rounded-full animate-sparkle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        {/* Logo */}
        <div className="mb-8 animate-fade-in opacity-0" style={{ animationDelay: '0.2s' }}>
          <img
            src={logo}
            alt="JungleStores Logo"
            className="w-48 h-48 md:w-64 md:h-64 mx-auto rounded-full shadow-elegant animate-float object-cover"
          />
        </div>

        {/* Tagline */}
        <p className="text-gold font-heading text-xl md:text-2xl tracking-[0.3em] uppercase mb-4 animate-fade-in opacity-0" style={{ animationDelay: '0.4s' }}>
          Stay Upgraded
        </p>

        {/* Main heading */}
        <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl text-foreground mb-6 animate-fade-in opacity-0" style={{ animationDelay: '0.6s' }}>
          Your One-Stop{" "}
          <span className="text-gradient-gold">Electronics</span> Shop
        </h1>

        {/* Description */}
        <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-10 font-body animate-fade-in opacity-0" style={{ animationDelay: '0.8s' }}>
          Premium iPhones, Samsungs, phone accessories, expert repairs, and the best swap deals in Lusaka.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in opacity-0" style={{ animationDelay: '1s' }}>
          <Button variant="hero" asChild>
            <a href="tel:0962126779">
              <Phone className="w-5 h-5" />
              Call Now: 096 212 6779
            </a>
          </Button>
          <Button variant="gold-outline" size="lg" asChild>
            <a href="#services">Our Services</a>
          </Button>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-3 gap-8 max-w-xl mx-auto animate-fade-in opacity-0" style={{ animationDelay: '1.2s' }}>
          <div>
            <p className="text-3xl md:text-4xl font-heading text-gold">19K+</p>
            <p className="text-muted-foreground text-sm">Likes</p>
          </div>
          <div>
            <p className="text-3xl md:text-4xl font-heading text-gold">57K+</p>
            <p className="text-muted-foreground text-sm">Followers</p>
          </div>
          <div>
            <p className="text-3xl md:text-4xl font-heading text-gold">5★</p>
            <p className="text-muted-foreground text-sm">Rating</p>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-pulse-subtle">
        <div className="w-6 h-10 border-2 border-gold/50 rounded-full flex justify-center pt-2">
          <div className="w-1 h-3 bg-gold rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
};

export default Hero;

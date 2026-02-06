import { Button } from "@/components/ui/button";
import { Phone, MapPin, Facebook, Clock } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-navy relative">
      {/* Decorative top border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          {/* Section header */}
          <p className="text-gold font-heading text-lg tracking-[0.2em] uppercase mb-3">
            Get In Touch
          </p>
          <h2 className="font-heading text-4xl md:text-5xl text-foreground mb-6">
            Visit Us <span className="text-gradient-gold">Today</span>
          </h2>
          <p className="text-muted-foreground text-lg mb-12 max-w-2xl mx-auto">
            Ready to upgrade your device? Visit our store in Lusaka or give us a call. 
            Our friendly team is here to help you find the perfect phone or accessory.
          </p>

          {/* Contact cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="p-6 bg-card rounded-xl border border-border/50 hover:border-gold/50 transition-colors">
              <Phone className="w-8 h-8 text-gold mx-auto mb-4" />
              <h3 className="font-heading text-xl text-foreground mb-2">Call Us</h3>
              <a href="tel:0962126779" className="text-gold hover:text-gold-light transition-colors text-lg">
                096 212 6779
              </a>
            </div>

            <a 
              href="https://maps.app.goo.gl/teCXnmMrdu5CZJEf8"
              target="_blank"
              rel="noopener noreferrer"
              className="p-6 bg-card rounded-xl border border-border/50 hover:border-gold/50 transition-colors block"
            >
              <MapPin className="w-8 h-8 text-gold mx-auto mb-4" />
              <h3 className="font-heading text-xl text-foreground mb-2">Location</h3>
              <p className="text-gold hover:text-gold-light transition-colors">
                View on Google Maps
              </p>
            </a>

            <div className="p-6 bg-card rounded-xl border border-border/50 hover:border-gold/50 transition-colors">
              <Clock className="w-8 h-8 text-gold mx-auto mb-4" />
              <h3 className="font-heading text-xl text-foreground mb-2">Hours</h3>
              <p className="text-muted-foreground">
                Mon - Sat: 8AM - 6PM
              </p>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="hero" size="xl" asChild>
              <a href="tel:0962126779">
                <Phone className="w-5 h-5" />
                Call Now
              </a>
            </Button>
            <Button variant="gold-outline" size="lg" asChild>
              <a 
                href="https://www.facebook.com/JungleStores" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <Facebook className="w-5 h-5" />
                Follow on Facebook
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

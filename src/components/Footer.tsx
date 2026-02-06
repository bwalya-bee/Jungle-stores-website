import { Facebook, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-12 bg-navy-light border-t border-border/30">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo & tagline */}
          <div className="text-center md:text-left">
            <h3 className="font-heading text-2xl text-gradient-gold mb-1">
              JungleStores
            </h3>
            <p className="text-muted-foreground text-sm tracking-wider uppercase">
              Stay Upgraded
            </p>
          </div>

          {/* Quick links */}
          <div className="flex items-center gap-6 text-muted-foreground">
            <a href="#services" className="hover:text-gold transition-colors">
              Services
            </a>
            <a href="#reviews" className="hover:text-gold transition-colors">
              Reviews
            </a>
            <a href="#about" className="hover:text-gold transition-colors">
              About
            </a>
            <a href="#contact" className="hover:text-gold transition-colors">
              Contact
            </a>
          </div>

          {/* Social & contact */}
          <div className="flex items-center gap-4">
            <a
              href="tel:0962126779"
              className="w-10 h-10 rounded-full border border-gold/50 flex items-center justify-center text-gold hover:bg-gold hover:text-primary-foreground transition-all"
            >
              <Phone className="w-4 h-4" />
            </a>
            <a
              href="https://www.facebook.com/JungleStores"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full border border-gold/50 flex items-center justify-center text-gold hover:bg-gold hover:text-primary-foreground transition-all"
            >
              <Facebook className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-8 border-t border-border/20 text-center">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} JungleStores. All rights reserved. Lusaka, Zambia.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

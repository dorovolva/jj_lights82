import { Instagram, Phone, Mail, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <h3 className="font-display font-bold text-xl">JJ Lights</h3>
            <p className="mt-2 text-background/70">Ambient Lighting & Wall Decor</p>
          </div>

          {/* Links */}
          <div className="space-y-3">
            <a
              href="https://www.instagram.com/jj_lights82"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-background/70 hover:text-background transition-colors"
            >
              <Instagram size={18} />
              @jj_lights82
            </a>
            <a
              href="tel:+919446025733"
              className="flex items-center gap-2 text-background/70 hover:text-background transition-colors"
            >
              <Phone size={18} />
              9446025733
            </a>
            <a
              href="mailto:jjlights8282@gmail.com"
              className="flex items-center gap-2 text-background/70 hover:text-background transition-colors"
            >
              <Mail size={18} />
              jjlights8282@gmail.com
            </a>
          </div>

          {/* Location */}
          <div>
            <div className="flex items-start gap-2 text-background/70">
              <MapPin size={18} className="mt-0.5 shrink-0" />
              <span>Payyavoor, Kannur, Kerala</span>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-background/20 text-center text-sm text-background/50">
          All Rights Are Reserved by DOROVOLVA 2026
        </div>
      </div>
    </footer>
  );
};

export default Footer;

import { motion } from "framer-motion";
import { Phone, Mail, Instagram, MessageCircle, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display font-bold text-3xl md:text-4xl text-foreground text-center mb-12"
        >
          Get In Touch
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-5xl mx-auto">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <a
              href="https://www.instagram.com/jj_lights82"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 rounded-lg bg-muted hover:bg-muted/80 transition-colors"
            >
              <Instagram size={24} className="text-accent" />
              <div>
                <p className="text-sm text-muted-foreground">Instagram</p>
                <p className="font-medium text-foreground">@jj_lights82</p>
              </div>
            </a>

            <a
              href="tel:+919446025733"
              className="flex items-center gap-4 p-4 rounded-lg bg-muted hover:bg-muted/80 transition-colors"
            >
              <Phone size={24} className="text-accent" />
              <div>
                <p className="text-sm text-muted-foreground">Phone</p>
                <p className="font-medium text-foreground">9446025733</p>
              </div>
            </a>

            <a
              href="mailto:jjlights8282@gmail.com"
              className="flex items-center gap-4 p-4 rounded-lg bg-muted hover:bg-muted/80 transition-colors"
            >
              <Mail size={24} className="text-accent" />
              <div>
                <p className="text-sm text-muted-foreground">Email</p>
                <p className="font-medium text-foreground">jjlights8282@gmail.com</p>
              </div>
            </a>

            <div className="flex items-center gap-4 p-4 rounded-lg bg-muted">
              <MapPin size={24} className="text-accent" />
              <div>
                <p className="text-sm text-muted-foreground">Location</p>
                <p className="font-medium text-foreground">Payyavoor, Kannur, Kerala</p>
              </div>
            </div>

            <Button
              asChild
              size="lg"
              className="bg-accent text-accent-foreground hover:bg-accent/90 w-full font-semibold"
            >
              <a
                href="https://wa.me/919446025733?text=Hi%20JJ%20Lights!"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="mr-2" size={20} />
                Chat on WhatsApp
              </a>
            </Button>
          </motion.div>

          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-lg overflow-hidden h-[400px] lg:h-full min-h-[300px] flex items-center justify-center bg-muted"
          >
            <img
              src="/src/assets/logo.png"
              alt="JJ Lights Logo"
              className="max-w-full max-h-full object-contain p-8"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

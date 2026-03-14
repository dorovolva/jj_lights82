import { motion } from "framer-motion";
import { MessageCircle, Images, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
      style={{
        background:
          "linear-gradient(135deg, hsl(108 25% 68% / 0.3) 0%, hsl(138 22% 30% / 0.2) 50%, hsl(100 18% 96%) 100%)",
      }}
    >
      {/* Subtle glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/20 blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 text-center relative z-10">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-display font-bold text-4xl md:text-6xl lg:text-7xl text-foreground max-w-4xl mx-auto leading-tight"
        >
          Transform Your Room Into an Aesthetic Space
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto"
        >
          Custom ambient lighting and wall décor setups designed for modern youth spaces.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-10 flex flex-col items-center justify-center gap-4"
        >
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
            <Button
              asChild
              size="lg"
              className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold px-8"
            >
              <a
                href="https://wa.me/919446025733?text=Hi%20JJ%20Lights!%20I'm%20interested%20in%20your%20services."
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="mr-2" size={20} />
                Contact on WhatsApp
              </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="font-semibold px-8">
              <a href="#gallery">
                <Images className="mr-2" size={20} />
                View Gallery
              </a>
            </Button>
          </div>
          <Button asChild variant="outline" size="lg" className="font-semibold px-8 w-full sm:w-auto">
            <a
              href="https://www.instagram.com/jj_lights82/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Instagram className="mr-2" size={20} />
              Follow on Instagram
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;

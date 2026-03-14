import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4 max-w-3xl text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display font-bold text-3xl md:text-4xl text-foreground"
        >
          About JJ Lights
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="mt-6 text-muted-foreground text-lg leading-relaxed"
        >
          JJ Lights specializes in creating aesthetic room setups using ambient lighting and modern wall décor. We focus on youth-friendly designs like car-themed walls, gaming setups, and stylish LED lighting that transform ordinary rooms into visually stunning spaces.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-6 inline-flex items-center gap-2 text-secondary font-medium"
        >
          <MapPin size={18} />
          Payyavoor, Kannur, Kerala
        </motion.div>
      </div>
    </section>
  );
};

export default About;

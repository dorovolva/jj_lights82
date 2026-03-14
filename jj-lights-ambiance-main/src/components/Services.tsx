import { motion } from "framer-motion";
import { Lightbulb, Home, Wallpaper } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const services = [
  {
    icon: Home,
    title: "Room Aesthetic Setup",
    description: "Complete transformation of rooms using ambient lights and décor.",
  },
  {
    icon: Lightbulb,
    title: "Ambient Lighting Design",
    description: "LED strip lighting, mood lighting, and modern light installations.",
  },
  {
    icon: Wallpaper,
    title: "Wall Decor Installation",
    description: "Car walls, LED panels, aesthetic wall decorations.",
  },
];

const Services = () => {
  return (
    <section id="services" className="py-20 bg-muted/50">
      <div className="container mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display font-bold text-3xl md:text-4xl text-foreground text-center"
        >
          Our Services
        </motion.h2>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
            >
              <Card className="bg-card hover:shadow-lg transition-shadow duration-300 h-full">
                <CardContent className="p-8 text-center">
                  <div className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-5">
                    <service.icon size={28} className="text-accent" />
                  </div>
                  <h3 className="font-display font-semibold text-xl text-foreground mb-3">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground">{service.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

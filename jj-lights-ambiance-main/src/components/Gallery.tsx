import { motion } from "framer-motion";

const galleryImages = [
  { src: "https://images.unsplash.com/photo-1616046229478-9901c5536a45?w=600&h=400&fit=crop", alt: "LED Wall Lighting Setup" },
  { src: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=600&h=400&fit=crop", alt: "Ambient Bedroom Lighting" },
  { src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_Fz7585GUSs2r4xXTWnN4Cy9-ZLCZmTqO9Q&s", alt: "Modern LED Room Design" },
  { src: "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?w=600&h=400&fit=crop", alt: "Contemporary Room Setup" },
  { src: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=600&h=400&fit=crop", alt: "Aesthetic Living Space" },
  { src: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&h=400&fit=crop", alt: "Wall Decor Lighting" },
];

const Gallery = () => {
  return (
    <section id="gallery" className="py-20 bg-muted/50">
      <div className="container mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display font-bold text-3xl md:text-4xl text-foreground text-center"
        >
          Our Setups
        </motion.h2>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl mx-auto">
          {galleryImages.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="overflow-hidden rounded-lg group cursor-pointer"
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;

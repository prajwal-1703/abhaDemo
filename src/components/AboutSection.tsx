import { motion } from "framer-motion";
import { Flame, Clock, Heart, Leaf } from "lucide-react";

const features = [
  {
    icon: Leaf,
    title: "100% Pure Veg",
    description: "Every dish is crafted without any non-vegetarian ingredients",
  },
  {
    icon: Flame,
    title: "Tandoor Fresh",
    description: "Breads and kebabs prepared in our traditional clay tandoor",
  },
  {
    icon: Clock,
    title: "Slow Cooked",
    description: "Our dals and curries are simmered for hours for rich flavour",
  },
  {
    icon: Heart,
    title: "Made with Love",
    description: "Family recipes passed down through generations",
  },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-24 bg-gradient-warm">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="font-body text-saffron text-sm uppercase tracking-[0.2em]">
              Our Story
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mt-3 mb-6">
              A Legacy of{" "}
              <span className="text-gradient-spice">Flavours</span>
            </h2>
            <p className="text-muted-foreground font-body leading-relaxed mb-6">
              At The Abha Cuisine, we believe food is more than sustenance — it's a celebration.
              Born from a deep love for North Indian vegetarian cooking, our kitchen blends
              time-honoured recipes with modern culinary techniques.
            </p>
            <p className="text-muted-foreground font-body leading-relaxed">
              Every spice is hand-selected, every gravy is slow-cooked, and every dish
              tells the story of India's rich culinary heritage. From our tandoor to your table,
              we promise an experience that feeds both body and soul.
            </p>
          </motion.div>

          {/* Feature cards */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="grid grid-cols-2 gap-4"
          >
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.05 }}
                className="bg-card p-6 rounded-2xl border border-border hover:border-saffron/30 hover:shadow-warm transition-all cursor-pointer group"
              >
                <motion.div
                  whileHover={{ rotate: 15 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="w-12 h-12 bg-saffron/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-saffron/20 transition-colors"
                >
                  <feature.icon className="w-6 h-6 text-saffron" />
                </motion.div>
                <h3 className="font-display text-lg font-semibold text-card-foreground mb-1 group-hover:text-saffron transition-colors">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground font-body text-sm">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import heroFood from "@/assets/hero-food.jpg";
import { ThemeMandala } from "@/components/ThemeMandala";

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={heroFood}
          alt="Authentic North Indian vegetarian thali with paneer, dal, naan and rice"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-hero opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-wood via-transparent to-dark-wood/60" />
      </div>

      <ThemeMandala />

      {/* Content */}
      <div className="relative container mx-auto px-6 pt-24 pointer-events-none">
        <div className="max-w-3xl pointer-events-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-leaf/20 border border-leaf/30 text-leaf font-body text-sm mb-6">
              🌿 100% Pure Vegetarian
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-cream leading-tight mb-6"
          >
            Authentic{" "}
            <span className="text-gradient-spice">Vegetarian</span>{" "}
            Flavours
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-cream/70 font-body text-lg md:text-xl max-w-xl mb-10 leading-relaxed"
          >
            Experience the rich heritage of North Indian cuisine, crafted with love,
            fresh spices, and a passion for pure vegetarian excellence.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-wrap gap-4"
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button variant="hero" size="lg" className="text-lg px-8 py-6">
                Explore Our Menu
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button variant="golden" size="lg" className="text-lg px-8 py-6">
                Reserve a Table
              </Button>
            </motion.div>
          </motion.div>
        </div>

        {/* Decorative steam elements */}
        <div className="absolute right-10 top-1/3 hidden lg:block">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-1 h-8 bg-cream/10 rounded-full animate-steam mx-2 inline-block"
              style={{ animationDelay: `${i * 0.5}s` }}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import dishPaneer from "@/assets/dish-paneer.jpg";
import dishDal from "@/assets/dish-dal.jpg";
import dishNaan from "@/assets/dish-naan.jpg";
import dishBiryani from "@/assets/dish-biryani.jpg";
import dishKofta from "@/assets/dish-kofta.jpg";

const dishes = [
  {
    name: "Paneer Tikka Masala",
    description: "Cottage cheese in a rich, smoky tomato gravy with aromatic spices",
    price: "₹320",
    image: dishPaneer,
    tag: "Chef's Special",
  },
  {
    name: "Dal Makhani",
    description: "Slow-cooked black lentils simmered overnight in butter and cream",
    price: "₹280",
    image: dishDal,
    tag: "Bestseller",
  },
  {
    name: "Tandoori Naan",
    description: "Freshly baked in our traditional clay tandoor oven",
    price: "₹60",
    image: dishNaan,
    tag: "Must Try",
  },
  {
    name: "Veg Biryani",
    description: "Fragrant basmati rice with saffron, vegetables and royal spices",
    price: "₹350",
    image: dishBiryani,
    tag: "Popular",
  },
  {
    name: "Malai Kofta",
    description: "Golden paneer-potato dumplings in a silky cream and cashew gravy",
    price: "₹340",
    image: dishKofta,
    tag: "Signature",
  },
];

const SignatureDishes = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % dishes.length);
    }, 3000); // changes every 3 seconds

    return () => clearInterval(timer);
  }, []);

  return (
    <section id="menu" className="py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-body text-saffron text-sm uppercase tracking-[0.2em]">
            Our Menu
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mt-3">
            Signature <span className="text-gradient-spice">Showcase</span>
          </h2>
          <p className="text-muted-foreground font-body mt-4 max-w-md mx-auto">
            Experience our most celebrated creations, rotating to display their majestic preparation.
          </p>
        </motion.div>

        <div className="relative max-w-7xl mx-auto h-[600px] flex flex-col md:flex-row items-center border border-saffron/20 rounded-3xl bg-card overflow-hidden shadow-2xl">

          <div className="w-full md:w-1/2 h-64 md:h-full relative overflow-hidden bg-card">
            <AnimatePresence mode="wait">
              <motion.img
                key={currentIndex}
                initial={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
                src={dishes[currentIndex].image}
                alt={dishes[currentIndex].name}
                className="absolute inset-0 w-full h-full object-cover"
              />
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-card via-transparent to-transparent pointer-events-none md:w-[150%] md:translate-x-[-10%]" />
          </div>

          <div className="w-full md:w-1/2 p-10 md:p-16 flex flex-col justify-center h-full relative z-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6 }}
                className="absolute inset-x-0 p-10 md:p-16 flex flex-col justify-center"
              >
                <div>
                  <motion.span
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="inline-block w-max px-4 py-1.5 bg-saffron/90 text-cream font-body font-semibold rounded-full shadow-lg mb-6 tracking-wide"
                  >
                    {dishes[currentIndex].tag}
                  </motion.span>
                </div>

                <h3 className="font-display text-4xl lg:text-5xl font-bold text-foreground mb-4 leading-tight">
                  {dishes[currentIndex].name}
                </h3>

                <span className="font-display text-3xl font-bold text-saffron mb-6">
                  {dishes[currentIndex].price}
                </span>

                <p className="text-muted-foreground font-body text-lg leading-relaxed max-w-md">
                  {dishes[currentIndex].description}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Pagination Indicators */}
            <div className="absolute bottom-10 left-10 md:left-16 flex gap-3 z-20">
              {dishes.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`h-2.5 rounded-full transition-all duration-500 ease-out ${index === currentIndex ? "w-10 bg-saffron" : "w-2.5 bg-saffron/30 hover:bg-saffron/50"
                    }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SignatureDishes;

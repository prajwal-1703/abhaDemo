import { motion } from "framer-motion";
import { Star, Flame, UtensilsCrossed } from "lucide-react";
import thaliImage from "@/assets/specialities-thali.png";

const features = [
    {
        icon: <UtensilsCrossed className="w-6 h-6 text-saffron" />,
        title: "Hand-Crafted Menu",
        desc: "A carefully curated selection of vegetarian dishes inspired by royal dining."
    },
    {
        icon: <Flame className="w-6 h-6 text-saffron" />,
        title: "Slow Cooked Curries",
        desc: "Our gravies are simmered for 24 hours to achieve unmatched richness."
    },
    {
        icon: <Star className="w-6 h-6 text-saffron" />,
        title: "Premium Ingredients",
        desc: "Sourced locally and seasoned with hand-ground spices for pure flavor."
    }
];

const SpecialitiesSection = () => {
    return (
        <section id="specialities" className="py-24 bg-gradient-warm relative overflow-hidden">
            <div className="container mx-auto px-6 relative z-10">

                {/* Header content */}
                <div className="text-center md:text-left mb-16 flex flex-col md:flex-row items-end justify-between gap-8">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="max-w-xl"
                    >
                        <span className="font-body text-saffron text-sm uppercase tracking-[0.2em]">Our Specialities</span>
                        <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mt-4 leading-tight">
                            A Culinary <span className="text-gradient-spice">Mosaic</span>
                        </h2>
                        <p className="text-muted-foreground font-body mt-6 text-lg">
                            Indulge in dishes that showcase the true diversity of North Indian vegetarian cuisine.
                        </p>
                    </motion.div>

                    <motion.button
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="shrink-0 px-8 py-4 border-2 border-saffron text-saffron hover:bg-saffron hover:text-cream rounded-full font-body font-medium transition-all duration-300"
                    >
                        View Full Menu
                    </motion.button>
                </div>

                {/* Thali Highlight Area */}
                <div className="mt-16 bg-card rounded-[2.5rem] p-8 md:p-14 border border-saffron/10 shadow-xl overflow-hidden relative group">
                    <div className="absolute top-0 right-0 w-1/2 h-full bg-saffron/5 rounded-l-full blur-3xl transform translate-x-1/2" />

                    <div className="grid lg:grid-cols-2 gap-12 items-center relative z-10">
                        {/* Image */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, rotate: -3 }}
                            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 1, ease: "easeOut" }}
                            className="relative order-2 lg:order-1"
                        >
                            <div className="absolute inset-0 bg-saffron/10 rounded-full blur-2xl transform scale-110" />
                            <img
                                src={thaliImage}
                                alt="The Abha Royal Thali"
                                className="relative z-10 w-full rounded-2xl md:rounded-full object-cover shadow-2xl transition-transform duration-700 hover:scale-105 hover:rotate-2"
                                loading="lazy"
                            />
                            <div className="absolute top-8 -right-4 md:right-0 bg-cream text-foreground py-3 px-6 rounded-full shadow-lg border border-saffron/20 hidden md:block z-20 animate-bounce">
                                <span className="font-display font-bold text-lg text-saffron">Must Try ⭐️</span>
                            </div>
                        </motion.div>

                        {/* Content Array */}
                        <div className="order-1 lg:order-2">
                            <span className="inline-block px-4 py-2 bg-saffron/10 text-saffron rounded-full font-body text-sm font-semibold mb-6">
                                The Crown Jewel
                            </span>
                            <h3 className="font-display text-4xl mb-4 font-bold">The Abha Royal Thali</h3>
                            <p className="text-muted-foreground font-body leading-relaxed mb-10 text-lg">
                                Experience an extravagant assortment of our most celebrated dishes, served simultaneously.
                                A journey of flavors on a single platter, featuring aromatic basmati, handmade breads, and our signature slow-cooked curries.
                            </p>

                            <div className="space-y-8">
                                {features.map((item, idx) => (
                                    <motion.div
                                        key={item.title}
                                        initial={{ opacity: 0, x: 20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.1 * idx, duration: 0.5 }}
                                        className="flex gap-5 items-start group/feat cursor-pointer"
                                    >
                                        <div className="shrink-0 p-4 rounded-xl bg-background border border-saffron/20 group-hover/feat:bg-saffron/10 transition-colors">
                                            {item.icon}
                                        </div>
                                        <div>
                                            <h4 className="font-display font-semibold text-xl mb-1 group-hover/feat:text-saffron transition-colors">
                                                {item.title}
                                            </h4>
                                            <p className="text-muted-foreground font-body text-sm leading-relaxed">
                                                {item.desc}
                                            </p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
};

export default SpecialitiesSection;

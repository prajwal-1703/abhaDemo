import { motion } from "framer-motion";
import storyInterior from "@/assets/story-interior.png";

const StorySection = () => {
    return (
        <section id="story" className="py-24 relative overflow-hidden bg-background">
            {/* Decorative background circle */}
            <div className="absolute top-0 right-0 -mr-32 -mt-32 w-[500px] h-[500px] rounded-full bg-saffron/5 blur-3xl pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">

                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="relative"
                    >
                        <div className="relative rounded-2xl overflow-hidden aspect-[4/5] shadow-2xl border border-saffron/10 group">
                            <img
                                src={storyInterior}
                                alt="The Abha Cuisine Interior"
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                loading="lazy"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />
                            <div className="absolute bottom-6 left-6 right-6 text-cream">
                                <span className="font-display italic text-2xl drop-shadow-md">"A sanctuary for the vegetarian soul"</span>
                            </div>
                        </div>
                        {/* Accent badge */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4, duration: 0.5 }}
                            className="absolute -bottom-8 -right-8 bg-card rounded-full p-6 shadow-warm border border-saffron/20 flex flex-col items-center justify-center w-32 h-32 hidden md:flex"
                        >
                            <span className="text-saffron font-display text-3xl font-bold">1995</span>
                            <span className="text-muted-foreground text-xs uppercase tracking-widest mt-1">ESTD</span>
                        </motion.div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                        className="flex flex-col justify-center"
                    >
                        <div className="inline-flex items-center gap-2 mb-4">
                            <div className="h-[2px] w-8 bg-saffron" />
                            <span className="font-body text-saffron text-sm uppercase tracking-[0.2em] font-medium">The Heritage</span>
                        </div>

                        <h2 className="font-display text-4xl md:text-6xl font-bold text-foreground mb-8 leading-tight">
                            A Symphony of <br className="hidden md:block" />
                            <span className="text-gradient-spice">Spices & Roots</span>
                        </h2>

                        <div className="space-y-6 text-muted-foreground font-body leading-relaxed text-lg">
                            <p>
                                From our humble beginnings in the heart of the city, <strong>The Abha Cuisine</strong> has always been driven by a singular passion: to elevate the art of pure vegetarian cooking. Our founders traveled across Northern India, curating the finest heirloom recipes hidden in royal kitchens.
                            </p>
                            <p>
                                We source our ingredients directly from artisan farmers, ensuring that every grain of basmati and every pinch of turmeric brings the authentic, earthy flavours of the subcontinent straight to your palate.
                            </p>
                            <p className="font-display italic text-foreground text-xl border-l-4 border-saffron pl-4 py-2 mt-8">
                                "We don't just cook food; we craft experiences that linger in your memory long after the last bite."
                            </p>
                        </div>

                        <div className="mt-10">
                            <button className="px-8 py-4 bg-saffron text-cream rounded-full font-body font-medium hover:bg-tandoori transition-colors duration-300 shadow-warm hover:shadow-xl transform hover:-translate-y-1">
                                Discover Our Heritage
                            </button>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default StorySection;

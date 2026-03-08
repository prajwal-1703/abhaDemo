import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

// Expanded list of reviews for a better flowing marquee
const reviews = [
    {
        id: 1,
        name: "Aarti Sharma",
        role: "Food Blogger",
        content: "The Dal Makhani here is absolutely divine. It has that authentic smoky flavour that you rarely find outside of old Delhi. A true vegetarian paradise!",
        rating: 5,
    },
    {
        id: 2,
        name: "Vikram Mehta",
        role: "Regular Gastronome",
        content: "The Abha Royal Thali is an experience in itself. The attention to detail, from the perfectly spiced paneer to the warm, buttery naan, is simply unmatched.",
        rating: 5,
    },
    {
        id: 3,
        name: "Priya Desai",
        role: "Local Guide",
        content: "We hosted our family dinner here and everyone was blown away. The ambiance is luxurious, and the pure veg menu is incredibly diverse.",
        rating: 5,
    },
    {
        id: 4,
        name: "Karan Singh",
        role: "Frequent Visitor",
        content: "Best paneer tikka in the city! The tandoori rotis are always soft and fresh. The hospitality makes you feel like royalty.",
        rating: 5,
    },
    {
        id: 5,
        name: "Meera Patel",
        role: "Food Critic",
        content: "A harmonious blend of spices that speaks volumes of their culinary heritage. Every bite is a testament to their passion for pure vegetarian food.",
        rating: 5,
    },
    {
        id: 6,
        name: "Rahul Khanna",
        role: "Student",
        content: "Affordable yet feels extremely premium. It reminds me of rich, home-cooked festive meals but served in a stunning, luxurious setting.",
        rating: 5,
    },
];

// Duplicate the array so we can stitch them for infinite scrolling
const marqueeReviews = [...reviews, ...reviews];

const ReviewsSection = () => {
    return (
        <section id="reviews" className="py-24 bg-background relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-warm opacity-50 pointer-events-none" />
            <div className="absolute -left-32 top-32 w-96 h-96 bg-saffron/5 rounded-full blur-3xl pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10 mb-16">
                <div className="text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <span className="font-body text-saffron text-sm uppercase tracking-[0.2em]">
                            Testimonials
                        </span>
                        <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mt-3">
                            Words From Our <span className="text-gradient-spice">Guests</span>
                        </h2>
                    </motion.div>
                </div>
            </div>

            {/* Marquee Container */}
            <div className="relative w-full overflow-hidden flex pb-8">
                {/* Fade out edges for smoothness */}
                <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
                <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

                <motion.div
                    animate={{ x: ["0%", "-50%"] }}
                    transition={{
                        repeat: Infinity,
                        ease: "linear",
                        duration: 40,
                    }}
                    className="flex gap-8 w-max px-4"
                >
                    {marqueeReviews.map((review, index) => (
                        <motion.div
                            key={`${review.id}-${index}`}
                            whileHover={{ y: -10, scale: 1.02 }}
                            className="relative w-[350px] md:w-[450px] shrink-0 p-8 rounded-3xl bg-card border border-saffron/10 shadow-lg hover:shadow-warm transition-all group flex flex-col justify-between"
                        >
                            <div className="absolute top-6 right-6 text-saffron/5 group-hover:text-saffron/10 transition-colors">
                                <Quote className="w-16 h-16 rotate-180" />
                            </div>

                            <div>
                                <div className="flex gap-1 mb-6">
                                    {[...Array(review.rating)].map((_, i) => (
                                        <Star key={i} className="w-5 h-5 fill-saffron text-saffron" />
                                    ))}
                                </div>

                                <p className="text-muted-foreground font-body leading-relaxed mb-8 relative z-10 text-base md:text-lg italic">
                                    "{review.content}"
                                </p>
                            </div>

                            <div className="flex items-center gap-4 border-t border-border pt-6 mt-auto">
                                <div className="w-12 h-12 rounded-full bg-saffron/20 flex items-center justify-center text-saffron font-display font-bold text-xl shrink-0">
                                    {review.name.charAt(0)}
                                </div>
                                <div>
                                    <h4 className="font-display text-lg font-semibold text-foreground group-hover:text-saffron transition-colors">
                                        {review.name}
                                    </h4>
                                    <p className="text-muted-foreground font-body text-sm">
                                        {review.role}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default ReviewsSection;

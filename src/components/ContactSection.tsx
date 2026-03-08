import { motion } from "framer-motion";
import { MapPin, Phone, Clock, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";

const ContactSection = () => {
  return (
    <section id="contact" className="py-24 bg-dark-wood relative overflow-hidden">
      {/* Decorative pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-40 h-40 border border-saffron rounded-full" />
        <div className="absolute bottom-10 right-10 w-60 h-60 border border-saffron rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 border border-saffron rounded-full" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-body text-saffron text-sm uppercase tracking-[0.2em]">
            Visit Us
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-cream mt-3">
            Come, Dine{" "}
            <span className="text-gradient-spice">With Us</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto mb-12">
          {[
            {
              icon: MapPin,
              title: "Location",
              detail: "123 Spice Lane, Food Street",
              sub: "New Delhi, India",
            },
            {
              icon: Clock,
              title: "Hours",
              detail: "11:00 AM – 11:00 PM",
              sub: "Open all 7 days",
            },
            {
              icon: Phone,
              title: "Reservations",
              detail: "+91 98765 43210",
              sub: "Call us anytime",
            },
          ].map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="text-center p-8 rounded-2xl border border-saffron/20 bg-cream/5 hover:bg-cream/10 hover:border-saffron/40 transition-colors cursor-pointer"
            >
              <item.icon className="w-8 h-8 text-saffron mx-auto mb-4" />
              <h3 className="font-display text-lg font-semibold text-cream mb-2">
                {item.title}
              </h3>
              <p className="text-cream/80 font-body text-sm">{item.detail}</p>
              <p className="text-cream/50 font-body text-xs mt-1">{item.sub}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center"
        >
          <Button variant="hero" size="lg" className="text-lg px-10 py-6">
            Reserve Your Table Now
          </Button>
          <div className="flex items-center justify-center gap-6 mt-8">
            <a href="#" className="text-cream/50 hover:text-saffron transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
            <span className="text-cream/30 font-body text-sm">@theabhacuisine</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;

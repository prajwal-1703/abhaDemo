import { Leaf } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-dark-wood border-t border-saffron/10 py-8">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Leaf className="w-5 h-5 text-leaf" />
          <span className="font-display text-lg font-bold text-cream">
            The Abha <span className="text-saffron">Cuisine</span>
          </span>
        </div>
        <p className="text-cream/40 font-body text-sm">
          © 2026 The Abha Cuisine. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;

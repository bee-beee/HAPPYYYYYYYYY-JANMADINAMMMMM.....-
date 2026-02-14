import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Heart } from "lucide-react";

const FooterSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section className="relative py-24 md:py-40 px-4 text-center overflow-hidden">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={isInView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 1, type: "spring" }}
        className="relative z-10"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
          className="w-24 h-24 mx-auto mb-8 rounded-full border border-primary/20 flex items-center justify-center"
        >
          <Heart className="w-8 h-8 text-secondary fill-secondary animate-pulse-glow" />
        </motion.div>

        <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4">
          Happy Birthday, <span className="text-glow text-primary">Kaku</span>!
        </h2>
        <p className="text-muted-foreground font-body text-lg max-w-md mx-auto mb-6 leading-relaxed">
          From your annoying (but loving) little sibling who looks up to you more than you'll ever know. 
          Here's to another year of you being awesome and me pretending I'm not impressed.
        </p>
        <p className="text-secondary font-display text-sm tracking-widest">
          — With all my love ❤️<br></br>
          "can only afford this right now, will do better on next year INSHAALLAH💖"        </p>

        <div className="neon-line w-48 mx-auto mt-10" />
        <p className="text-muted-foreground/50 text-xs mt-6 font-body">
          Built with love & code • {new Date().getFullYear()}
        </p>
      </motion.div>

      {/* Background glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-96 h-96 bg-primary/5 rounded-full blur-[100px]" />
      </div>
    </section>
  );
};

export default FooterSection;

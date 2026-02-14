import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 text-center overflow-hidden">
      {/* Rotating ring */}
      <div className="absolute w-[500px] h-[500px] md:w-[700px] md:h-[700px] rounded-full border border-primary/10 animate-rotate-slow" />
      <div className="absolute w-[400px] h-[400px] md:w-[550px] md:h-[550px] rounded-full border border-secondary/10 animate-rotate-slow" style={{ animationDirection: "reverse", animationDuration: "30s" }} />

      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, type: "spring" }}
        className="mb-6"
      >
        <Sparkles className="w-10 h-10 md:w-14 md:h-14 text-secondary animate-pulse-glow" />
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="text-muted-foreground text-sm md:text-base tracking-[0.3em] uppercase font-body mb-4"
      >
        System Initiated • Birthday Protocol
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="text-4xl md:text-7xl lg:text-8xl font-display font-bold gradient-text mb-4"
      >
        Happy Birthday
      </motion.h1>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className="text-3xl md:text-5xl lg:text-6xl font-display font-bold text-foreground text-glow mb-2"
      >
        Kaku! 🎂
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.6 }}
        className="text-lg md:text-xl text-muted-foreground font-body mt-2 mb-8"
      >
        aka <span className="text-primary">Umar Nafih</span> — the coolest big brother in the galaxy
      </motion.p>

      {/* Profile picture spot */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.3, duration: 0.8, type: "spring" }}
        className="relative group cursor-pointer"
      >
        <div className="absolute -inset-1 bg-gradient-to-r from-primary via-secondary to-accent rounded-full blur-md opacity-60 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="relative w-40 h-40 md:w-52 md:h-52 rounded-full overflow-hidden photo-frame bg-muted flex items-center justify-center">
          {/* 👇 PUT KAKU'S MAIN PHOTO URL BELOW — replace the placeholder src */}
          <img
            src="public/6089046939262455775.jpg"
            alt="Umar Nafih - Kaku"
            className="w-full h-full object-cover"
          />
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 flex flex-col items-center gap-2"
      >
        <p className="text-xs text-muted-foreground tracking-widest uppercase">Scroll to explore</p>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-5 h-8 rounded-full border-2 border-primary/40 flex items-start justify-center p-1"
        >
          <div className="w-1 h-2 rounded-full bg-primary" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;

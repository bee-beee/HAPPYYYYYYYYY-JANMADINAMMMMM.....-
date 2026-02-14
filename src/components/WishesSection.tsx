import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Heart, Star, Rocket, Zap, Crown } from "lucide-react";

const wishes = [
  { icon: Crown, text: "May your WiFi never buffer and your phone never die at 1%." },
  { icon: Rocket, text: "Wishing you a year so epic, even Netflix couldn't script it." },
  { icon: Star, text: "May you always find money in your old jeans. Every single time." },
  { icon: Zap, text: "Hope this year brings you everything you deserve — and you deserve the world<3." },
  { icon: Heart, text: "Thank you for being the kind of big brother. Love you, man. ❤️" },
];

const WishCard = ({ wish, index }: { wish: typeof wishes[0]; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const Icon = wish.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, type: "spring", stiffness: 100 }}
      className="glass rounded-2xl p-6 md:p-8 border-glow-gold group hover:scale-[1.03] transition-transform duration-300"
    >
      <div className="flex items-start gap-4">
        <div className="shrink-0 w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center group-hover:bg-secondary/20 transition-colors">
          <Icon className="w-5 h-5 text-secondary" />
        </div>
        <p className="text-foreground font-body text-base md:text-lg leading-relaxed">{wish.text}</p>
      </div>
    </motion.div>
  );
};

const WishesSection = () => {
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { once: true });

  return (
    <section className="relative py-20 md:py-32 px-4">
      <motion.div
        ref={titleRef}
        initial={{ opacity: 0, y: 30 }}
        animate={titleInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl md:text-5xl font-display font-bold text-glow-gold text-secondary mb-3">
          Birthday Wishes
        </h2>
        <p className="text-muted-foreground font-body">Loading heartfelt.exe...</p>
        <div className="neon-line w-32 mx-auto mt-4" style={{ background: "linear-gradient(90deg, transparent, hsl(42, 90%, 55%), transparent)" }} />
      </motion.div>

      <div className="max-w-2xl mx-auto space-y-5">
        {wishes.map((wish, i) => (
          <WishCard key={i} wish={wish} index={i} />
        ))}
      </div>
    </section>
  );
};

export default WishesSection;

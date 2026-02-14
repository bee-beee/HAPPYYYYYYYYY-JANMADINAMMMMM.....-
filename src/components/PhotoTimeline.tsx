import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface TimelinePhoto {
  year: string;
  caption: string;
  funnyNote: string;
  src: string; // Replace with actual photo URLs
}

const photos: TimelinePhoto[] = [
  {
    year: "Baby Kaku",
    caption: "The legend was born",
    funnyNote: "Eishhh...enthaapo look😏💖",
    src: "public/kakuu.jpg", // 👈 REPLACE with baby photo URL
  },
  {
    year: "Kid Kaku",
    caption: "The mischief era",
    funnyNote: "MAIN...MAINEEY📸",
    src: "public/kaku.jpg", // 👈 REPLACE with childhood photo URL
  },
  {
    year: "Teen Kaku",
    caption: "The 'I know everything' phase",
    funnyNote: "Ithokkenthaa numma kanicheraa...🤸‍♂️",
    src: "public/6084634440186400166.jpg", // 👈 REPLACE with teen photo URL
  },
  {
    year: "College Kaku",
    caption: "The glow up begins",
    funnyNote: "Ororoo Paashaneeyyy😩😂",
    src: "public/6089046939262455497.jpg", // 👈 REPLACE with college photo URL
  },
  {
    year: "Kaku Now",
    caption: "The final form (for now)",
    funnyNote: "Look at this absolute legend. ENGANENDD? Hehee...😎",
    src: "public/6089046939262455477.jpg", // 👈 REPLACE with current photo URL
  },
];

const PhotoCard = ({ photo, index }: { photo: TimelinePhoto; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const isEven = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: isEven ? -80 : 80, rotateY: isEven ? -15 : 15 }}
      animate={isInView ? { opacity: 1, x: 0, rotateY: 0 } : {}}
      transition={{ duration: 0.7, delay: 0.1, type: "spring", stiffness: 80 }}
      className="relative flex flex-col md:flex-row items-center gap-6 md:gap-10 group"
    >
      {/* Year badge */}
      <div className="shrink-0 order-1 md:order-none">
        <div className="glass rounded-full px-5 py-2 border-glow">
          <span className="font-display text-sm text-primary font-bold">{photo.year}</span>
        </div>
      </div>

      {/* Photo */}
      <div className="relative order-2 md:order-none">
        <div className="absolute -inset-2 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="relative w-60 h-60 md:w-72 md:h-72 rounded-2xl overflow-hidden photo-frame bg-muted">
          <img
            src={photo.src}
            alt={photo.caption}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        </div>
      </div>

      {/* Text */}
      <div className="order-3 text-center md:text-left max-w-xs">
        <h3 className="font-display text-lg text-foreground mb-1">{photo.caption}</h3>
        <p className="text-muted-foreground font-body text-sm leading-relaxed">{photo.funnyNote}</p>
      </div>
    </motion.div>
  );
};

const PhotoTimeline = () => {
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { once: true });

  return (
    <section className="relative py-20 md:py-32 px-4">
      <motion.div
        ref={titleRef}
        initial={{ opacity: 0, y: 30 }}
        animate={titleInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h2 className="text-3xl md:text-5xl font-display font-bold gradient-text mb-3">
          The Kaku Timeline
        </h2>
        <p className="text-muted-foreground font-body">From tiny human to absolute legend</p>
        <div className="neon-line w-32 mx-auto mt-4" />
      </motion.div>

      <div className="max-w-3xl mx-auto space-y-16 md:space-y-20">
        {photos.map((photo, i) => (
          <PhotoCard key={i} photo={photo} index={i} />
        ))}
      </div>
    </section>
  );
};

export default PhotoTimeline;

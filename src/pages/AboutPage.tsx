import { motion, AnimatePresence, useInView } from "framer-motion";
import aboutImg from "@/assets/WhatsApp Image 2026-04-29 at 2.17.03 PM.jpeg";
import aboutImg1 from "@/assets/WhatsApp Image 2026-04-29 at 2.17.04 PM.jpeg";
import heroBg from "@/assets/hero-bg.jpg";
import { useState, useRef } from "react";

const approach = [
  {
    title: "Design Philosophy",
    desc: "We believe in design that speaks, spaces that breathe, and architecture that tells stories. Every line, every surface, every detail is crafted with purpose and passion.",
    icon: "✦",
  },
  {
    title: "Innovation Meets Elegance",
    desc: "Combining cutting-edge technology with timeless design principles, we create spaces that are both contemporary and enduring. Innovation meets elegance in every project.",
    icon: "◈",
  },
  {
    title: "Client-Centric Process",
    desc: "Your vision is at the heart of everything we do. Through collaborative dialogue and meticulous planning, we ensure every project reflects your unique story and aspirations.",
    icon: "◎",
  },
  {
    title: "Sustainable Excellence",
    desc: "We integrate sustainable practices and eco-friendly materials without compromising on luxury, creating spaces that are as responsible as they are beautiful.",
    icon: "❋",
  },
];

/* ─── Reusable scroll-reveal wrapper ─────────────────────────────────── */
const FadeUp = ({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 48 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
};

/* ─── Image with parallax zoom-on-hover ──────────────────────────────── */
const HoverZoomImage = ({
  src,
  alt,
  delay = 0,
}: {
  src: string;
  alt: string;
  delay?: number;
}) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      className="overflow-hidden rounded-xl shadow-2xl w-full h-[450px]"
      initial={{ opacity: 0, scale: 0.94, y: 30 }}
      animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
      transition={{ duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.03 }}
    >
      <motion.img
        src={src}
        alt={alt}
        className="w-full h-full object-cover object-top"
        whileHover={{ scale: 1.08 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      />
    </motion.div>
  );
};

/* ─── Main page ───────────────────────────────────────────────────────── */
const AboutPage = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [activeAbout, setActiveAbout] = useState(false);
  const [activeAboutra,setActiveAboutra] = useState(false);
  const [activeOurvision,setActiveOurvision] = useState(false);

  return (
    <>
      {/* ── Backdrop overlay when a card is active ── */}
      <AnimatePresence>
        {activeIndex !== null && (
          <motion.div
            key="backdrop"
            className="fixed inset-0 bg-black/60 backdrop-blur-md z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onMouseEnter={() => setActiveIndex(null)}
          />
        )}
      </AnimatePresence>

      {/* ══════════════════════════════════════════
          SECTION 1 — About Rahul Associates
      ══════════════════════════════════════════ */}
      <section className="section-padding pt-32">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 ">

            <FadeUp delay={0} >
              <div onClick={() => setActiveAbout(true)}
    className="cursor-pointer">
              <h1 className="section-title text-left">About Rahul Associations</h1>
              <div className="w-16 h-0.5 flex  bg-primary mt-2 mb-6" />
              <p className="text-muted-foreground text-xl text-white font-body leading-relaxed text-justify mb-6">
                M/S Rahul Associates is Conspicuous by its Professional approach and has always
                adhered to time schedule and other standards of excellence that define quality work.
              </p>
              <p className="text-muted-foreground text-xl text-white font-body text-justify leading-relaxed">
                The company's position has evolved over the past few years with an increasing number
                of projects that span residential, commercial, and institutional typologies.
              </p>
              </div>
            </FadeUp>
            <AnimatePresence>
  {activeAbout && (
    <>
      {/* Overlay */}
      <motion.div
        className="fixed inset-0 bg-black/60 z-40"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => setActiveAbout(false)}
      />

      {/* Modal */}
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => setActiveAbout(false)} // click anywhere closes
      >
        <motion.div
          className="dark-card p-10 max-w-2xl w-full rounded-xl text-center"
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          exit={{ scale: 0.9 }}
          onClick={(e) => e.stopPropagation()} // prevent close inside
        >
          <h2 className="text-3xl text-primary mb-4">
            About Rahul Associations
          </h2>

          <p className="text-muted-foreground text-lg mb-4 text-justify leading-relaxed">
            M/S Rahul Associates is Conspicuous by its Professional approach and has always
            adhered to time schedule and other standards of excellence that define quality work.
          </p>

          <p className="text-muted-foreground text-lg text-justify leading-relaxed">
            The company's position has evolved over the past few years with an increasing number
            of projects that span residential, commercial, and institutional typologies.
          </p>
        </motion.div>
      </motion.div>
    </>
  )}
</AnimatePresence>

            <HoverZoomImage src={aboutImg1} alt="Interior" delay={0.15} />
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          SECTION 2 — About Rahul Atelier
      ══════════════════════════════════════════ */}
      <section className="section-padding pt-32">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 ">

            <HoverZoomImage src={aboutImg} alt="Interior" delay={0} />

            <FadeUp delay={0.15}>
              <div onClick={() => setActiveAboutra(true)}
    className="cursor-pointer">
              <h1 className="section-title text-left">About Rahul Atelier</h1>
              <div className="w-16 h-0.5 bg-primary mt-2 mb-6" />
              <p className="text-muted-foreground text-xl text-justify text-white mb-6">
                Raahul's Atelier is a premium architecture and interior design studio based in
                Chennai, dedicated to crafting spaces that fuse artistry with functionality.
              </p>
              <p className="text-muted-foreground text-xl text-justify text-white">
                With over 15 years of experience in creating luxury residential and commercial
                spaces, our portfolio speaks volumes about our commitment to timeless design.
              </p>
              </div>
            </FadeUp>
            <AnimatePresence>
  {activeAboutra && (
    <>
      {/* Overlay */}
      <motion.div
        className="fixed inset-0 bg-black/60 z-40"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => setActiveAboutra(false)}
      />

      {/* Modal */}
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => setActiveAboutra(false)} // click anywhere closes
      >
        <motion.div
          className="dark-card p-10 max-w-2xl w-full rounded-xl text-center"
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          exit={{ scale: 0.9 }}
          onClick={(e) => e.stopPropagation()} // prevent close inside
        >
          <h2 className="text-3xl text-primary mb-4">
            About Rahul Atelier
          </h2>

          <p className="text-muted-foreground text-lg mb-4 text-justify leading-relaxed">
             Raahul's Atelier is a premium architecture and interior design studio based in
                Chennai, dedicated to crafting spaces that fuse artistry with functionality.
          </p>

          <p className="text-muted-foreground text-lg text-justify leading-relaxed">
             With over 15 years of experience in creating luxury residential and commercial
                spaces, our portfolio speaks volumes about our commitment to timeless design.
          </p>
        </motion.div>
      </motion.div>
    </>
  )}
</AnimatePresence>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          SECTION 3 — Our Vision  (zoom on hover)
      ══════════════════════════════════════════ */}
      <section className="section-padding">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 ">

            <FadeUp delay={0}>
              <div
              onClick={() => setActiveOurvision(true)}
    className="cursor-pointer">
              <h2 className="section-title text-left">Our Vision</h2>
              <div className="w-16 h-0.5 bg-primary mt-2 mb-6" />
              <p className="text-muted-foreground text-xl text-justify text-white mb-6">
                To redefine the architectural landscape by creating spaces that transcend
                conventional design, inspiring those who inhabit them with beauty and innovation.
              </p>
              <p className="text-muted-foreground text-xl text-justify text-white">
                Our vision extends beyond aesthetics. We aim to craft environments that inspire
                productivity, well-being, and a deep sense of belonging.
              </p>
             </div> 
            </FadeUp>
            <AnimatePresence>
  {activeOurvision && (
    <>
      {/* Overlay */}
      <motion.div
        className="fixed inset-0 bg-black/60 z-40"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => setActiveOurvision(false)}
      />

      {/* Modal */}
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => setActiveOurvision(false)} // click anywhere closes
      >
        <motion.div
          className="dark-card p-10 max-w-2xl w-full rounded-xl text-center"
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          exit={{ scale: 0.9 }}
          onClick={(e) => e.stopPropagation()} // prevent close inside
        >
          <h2 className="text-3xl text-primary mb-4">
            Our Vision
          </h2>

          <p className="text-muted-foreground text-lg mb-4 text-justify leading-relaxed">
             To redefine the architectural landscape by creating spaces that transcend
                conventional design, inspiring those who inhabit them with beauty and innovation.
          </p>

          <p className="text-muted-foreground text-lg text-justify leading-relaxed">
             Our vision extends beyond aesthetics. We aim to craft environments that inspire
                productivity, well-being, and a deep sense of belonging.
          </p>
        </motion.div>
      </motion.div>
    </>
  )}
</AnimatePresence>

            {/* Vision image — zooms to center on hover */}
            <FadeUp delay={0.15} className="relative group">
              <motion.div
                className="overflow-hidden rounded-xl shadow-2xl w-full h-[450px] cursor-zoom-in"
                whileHover={{
                  scale: 1.06,
                  boxShadow:
                    "0 40px 100px -12px rgba(0,0,0,0.45), 0 0 0 1px rgba(var(--primary-rgb),0.2)",
                }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                <motion.img
                  src={heroBg}
                  alt="Vision"
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                />

                {/* Overlay label that appears on hover */}
                <motion.div
                  className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/25 transition-colors duration-500"
                  initial={false}
                >
                  <motion.p
                    className="text-white font-heading text-lg tracking-widest uppercase opacity-0 group-hover:opacity-100"
                    initial={{ y: 12, opacity: 0 }}
                    whileHover={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.4 }}
                  >
                    Our Vision
                  </motion.p>
                </motion.div>
              </motion.div>
            </FadeUp>
            

          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          SECTION 4 — Our Approach (zoom to center)
      ══════════════════════════════════════════ */}
      <section className="section-padding">
  <div className="container mx-auto">

    <FadeUp className="text-center mb-14">
      <h2 className="section-title">Our Approach</h2>
      <div className="section-underline" />
    </FadeUp>

    {/* Grid */}
    <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
      {approach.map((item, i) => (
        <div
          key={item.title}
          onClick={() => setActiveIndex(i)}
          className="dark-card p-8 cursor-pointer select-none rounded-xl hover:shadow-lg transition"
        >
          {/* Icon */}
          <span className="text-primary text-2xl block mb-3">
            {item.icon}
          </span>

          {/* Title */}
          <h3 className="font-heading text-xl text-primary mb-3">
            {item.title}
          </h3>

          {/* Description */}
          <p className="text-muted-foreground text-white text-md leading-relaxed text-justify">
            {item.desc}
          </p>
        </div>
      ))}
    </div>
  </div>

  {/* Popup */}
  <AnimatePresence>
    {activeIndex !== null && (
      <>
        {/* Overlay */}
        <motion.div
          className="fixed inset-0 bg-black/50 z-40"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setActiveIndex(null)}
        />

        {/* Modal */}
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="dark-card p-10 max-w-lg w-full rounded-xl shadow-xl"
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.9 }}
            transition={{ duration: 0.2 }}
            onClick={() => setActiveIndex(null)} // click popup closes
          >
            <span className="text-primary text-3xl block mb-4">
              {approach[activeIndex].icon}
            </span>

            <h3 className="text-2xl text-primary mb-4">
              {approach[activeIndex].title}
            </h3>

            <p className="text-muted-foreground text-base leading-relaxed text-justify">
              {approach[activeIndex].desc}
            </p>
          </motion.div>
        </motion.div>
      </>
    )}
  </AnimatePresence>
</section>
    </>
  );
};

export default AboutPage;

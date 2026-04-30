import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, UserCheck, Award, Clock, Users } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import aboutImg from "@/assets/about-img.jpg";
import  rahulassociatelogo  from "@/assets/rahulassociates.jpg";
import portfolio1 from "@/assets/portfolio-1.jpg";
import portfolio2 from "@/assets/portfolio-2.jpg";
import portfolio3 from "@/assets/portfolio-3.jpg";
import { a } from "vitest/dist/chunks/suite.d.FvehnV49.js";
import { useState, useEffect } from "react";


const whyChoose = [
  { icon: UserCheck, title: "Personalized Design", desc: "Every project is crafted uniquely to reflect your vision and lifestyle." },
  { icon: Award, title: "Luxury + Function", desc: "We blend premium aesthetics with practical, livable spaces." },
  { icon: Clock, title: "Timely Delivery", desc: "Committed to excellence without compromising on deadlines." },
  { icon: Users, title: "Award-Winning Team", desc: "15+ years of experience with recognized design excellence." },
];

const featuredProjects = [
  { img: portfolio1, category: "RESIDENTIAL", title: "Skyline Villa", location: "Chennai, Tamil Nadu" },
  { img: portfolio2, category: "INTERIORS", title: "Modern Penthouse", location: "Mumbai, Maharashtra" },
  { img: portfolio3, category: "COMMERCIAL", title: "Tech Hub Office", location: "Bangalore, Karnataka" },
];

const OrangeLine = () => (
  <span
    style={{
      display: "inline-block",
      width: "80px",
      height: "1px",
      background: "linear-gradient(to right, transparent, hsl(var(--primary)), transparent)",
      verticalAlign: "middle",
      margin: "0 16px",
    }}
  />
);
// ── VIDEO HERO SLIDES DATA ────────────────────────────────────────────────────
const videoSlides = [
  { line1: "Where Life Happens",     line2: "Beautifully"            },
  { line1: "Crafting Spaces That",   line2: "Breathe and Inspire"    },
  { line1: "Design Born From",       line2: "Passion and Purpose"    },
  { line1: "Architecture That",      line2: "Tells Your Story"       },
  { line1: "Building Legacies",      line2: "One Space at a Time"    },
  { line1: "Luxury Meets",           line2: "Timeless Craftsmanship" },
];

// ── TEXT ANIMATION VARIANTS ───────────────────────────────────────────────────
// ENTER  : comes from front (scaled big + blurred) → lands in place
// EXIT   : pushes forward out (scales down + blurs)  → like scrolling past
const slideVariants = {
  enter: {
    opacity: 0,
    scale: 1.2,
    y: 20,
    filter: "blur(8px)",
  },
  center: {
    opacity: 1,
    scale: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 1.0,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  },
  exit: {
    opacity: 0,
    scale: 0.85,
    y: -28,
    filter: "blur(6px)",
    transition: {
      duration: 0.8,
      ease: [0.55, 0.06, 0.68, 0.19] as [number, number, number, number],
    },
  },
};
// ── COMPONENT ─────────────────────────────────────────────────────────────────
const VideoHeroSection = () => {
  const [slideIdx, setSlideIdx] = useState(0);

  // rotate text every 7 seconds
  useEffect(() => {
    const timer = setInterval(
      () => setSlideIdx((prev) => (prev + 1) % videoSlides.length),
      7000
    );
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden">

      {/* ── single combined video ── */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        {/* rename your combined video to combined-hero.mp4 in /public */}
        <source src="/background_video.mp4" type="video/mp4" />
      </video>

      {/* dark overlay */}
      <div className="absolute inset-0 bg-black/55 z-10" />
      {/* vignette */}
      <div
        className="absolute inset-0 z-10"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.6) 100%)",
        }}
      />

      {/* ── animated text content ── */}
      <div className="relative z-20 text-center px-6 w-full max-w-3xl mx-auto">

        {/* eyebrow label */}
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-xs tracking-[0.38em] text-[#c9a84c]/75 uppercase mb-8 font-light font-body"
        >
          Architecture &amp; Interior Design
        </motion.p>

        {/* fixed-height container so layout never shifts */}
        <div
          className="relative flex items-center justify-center overflow-hidden"
          style={{ height: "clamp(110px, 17vw, 155px)" }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={slideIdx}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="absolute w-full text-center"
            >
              {/* line 1 — cream */}
              <p
                className="font-heading text-[clamp(1.9rem,4.8vw,3.4rem)] text-[#e8d5a3] leading-tight"
                style={{ fontWeight: 300, letterSpacing: "0.04em" }}
              >
                {videoSlides[slideIdx].line1}
              </p>
              {/* line 2 — gold */}
              <p
                className="font-heading text-[clamp(1.9rem,4.8vw,3.4rem)] text-[#c9a84c] leading-tight"
                style={{ fontWeight: 500, letterSpacing: "0.04em" }}
              >
                {videoSlides[slideIdx].line2}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* gold divider */}
        <div className="flex items-center justify-center my-7">
          <span className="w-20 h-px bg-gradient-to-r from-transparent to-[#c9a84c]" />
          <span className="mx-3 text-[#c9a84c]">✦</span>
          <span className="w-20 h-px bg-gradient-to-l from-transparent to-[#c9a84c]" />
        </div>

        {/* clickable dot / progress indicators */}
        <div className="flex items-center justify-center gap-2">
          {videoSlides.map((_, i) => (
            <button
              key={i}
              onClick={() => setSlideIdx(i)}
              className="rounded-full transition-all duration-500"
              style={{
                width:      i === slideIdx ? "28px" : "7px",
                height:     "7px",
                background:
                  i === slideIdx
                    ? "#c9a84c"
                    : "rgba(201,168,76,0.30)",
              }}
            />
          ))}
        </div>
      </div>

      {/* scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1"
      >
        <span className="text-[#c9a84c]/45 text-[10px] tracking-[0.3em] uppercase font-body">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 9, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-8 bg-gradient-to-b from-[#c9a84c]/55 to-transparent"
        />
      </motion.div>
    </section>
  );
};

const Index = () => {
  const [activeWhy, setActiveWhy] = useState<number | null>(null);
  const [activeStat, setActiveStat] = useState<number | null>(null);
  return (
    <>

      <VideoHeroSection />
     {/* ── HERO ──────────────────────────────────────────────────────────── */}
      <section
        className="relative min-h-screen flex flex-col  justify-center overflow-hidden"
      >
        {/* background image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroBg})` }}
        />
        {/* dark overlay */}
        <div className="absolute inset-0 bg-black/60" />
        {/* grain texture */}
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          // style={{
          //   backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
          // }}
        />

        {/* centred content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="relative z-10 text-center px-6"
        >
          <p className="text-xs tracking-[0.35em] text-[#c9a84c]/70 uppercase mb-4 font-light font-body">
            Architecture &amp; Interior Design
          </p>

          <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl text-[#e8d5a3] leading-[1.15] mb-6 whitespace-nowrap"
            style={{ fontWeight: 300, letterSpacing: "0.04em" }}
          >
            Where Imagination Meets Reality
          </h1>

          {/* gold ornament divider */}
          <div className="flex items-center justify-center mb-8">
            <span className="w-24 h-px bg-gradient-to-r from-transparent to-[#c9a84c]" />
            <span className="mx-3 text-[#c9a84c] text-lg">✦</span>
            <span className="w-24 h-px bg-gradient-to-l from-transparent to-[#c9a84c]" />
          </div>
           <h2
            className="font-heading text-3xl md:text-4xl text-[#e8d5a3]"
            style={{ fontWeight: 300, letterSpacing: "0.06em" }}
          >
            <OrangeLine />
            In Collaboration With
            <OrangeLine />
          </h2>
          <div className="rounded-sm p-8 md:p-12">
  <div className="grid md:grid-cols-2 gap-0 relative">

    {/* LEFT — Raahul's Atelier */}
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: 0.1 }}
      className="relative flex flex-col items-center text-center px-8 py-10"
    >
      <div
  className="absolute inset-2  rounded-sm pointer-events-none overflow-hidden"
  style={{ background: "transparent" }}
>
  <style>{`
    @property --angle {
      syntax: '<angle>';
      initial-value: 0deg;
      inherits: false;
    }
    @keyframes spin-border {
      to { --angle: 360deg; }
    }
    @keyframes glow-pulse {
      0%, 100% { opacity: 0.7; }
      50% { opacity: 1; }
    }
    .border-runner::before {
  content: '';
  position: absolute;
  inset: -3px;
  border-radius: inherit;
  padding: 6px;
  background: conic-gradient(
    from var(--angle, 0deg),
    #000000 0deg,
    #000000 60deg,
    #111111 80deg,
    #2a2a2a 100deg,
    #555555 118deg,
    #888888 128deg,
    #cccccc 133deg,
    #ffffff 136deg,
    #cccccc 139deg,
    #888888 148deg,
    #555555 160deg,
    #2a2a2a 178deg,
    #111111 200deg,
    #000000 220deg,
    #000000 360deg
  );
  -webkit-mask:
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  opacity: 1;
  filter: brightness(3) contrast(2);
  animation: spin-border 2.5s linear infinite,
             glow-pulse 2.5s ease-in-out infinite;
}
  `}</style>
  <div className="border-runner absolute inset-0 rounded-sm" />
</div>
      <svg width="64" height="56" viewBox="0 0 64 56" fill="none" className="mb-6">
        <path d="M8 8 L8 48 M8 8 L28 8 Q36 8 36 20 Q36 30 28 32 L36 48" stroke="hsl(var(--primary))" strokeWidth="3" strokeLinecap="round" fill="none" />
        <line x1="40" y1="8" x2="56" y2="48" stroke="hsl(var(--primary))" strokeWidth="3" strokeLinecap="round" />
      </svg>

      <p className="font-body text-3xl font-extrabold italic  tracking-[0.3em] text-white uppercase mb-1">
        Raahul's Atelier
      </p>
      <div className="w-16 h-px bg-primary/30 my-5" />
      <p className="font-body text-lg leading-relaxed mb-8 italic text-amber-100">
        Premium architecture and interior design studio crafting extraordinary spaces.
      </p>
      {/* <Link
        to="/"
        className="flex font-extrabold items-center gap-2 px-6 py-2.5 border border-primary/40 text-foreground text-xs tracking-widest uppercase hover:bg-primary/10 transition-all duration-300 rounded-sm font-body"
      >
        Visit Website <ArrowRight className="w-3 h-3" />
      </Link> */}
    </motion.div>

    {/* & divider circle */}
    <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-10 h-10 items-center justify-center">
      <div className="w-10 h-10 flex items-center justify-center rounded-full border border-primary/40 bg-background">
        <span className="text-primary text-lg font-light font-heading">&</span>
      </div>
    </div>

    {/* vertical divider */}
    <div className="hidden md:block absolute left-1/2 top-8 bottom-8 w-px bg-gradient-to-b from-transparent via-primary/30 to-transparent" />

    {/* RIGHT — Rahul Associates */}
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: 0.2 }}
      className="relative flex flex-col items-center text-center px-8 py-10"
    >
     <div
    className="absolute inset-2 rounded-sm pointer-events-none overflow-hidden"
    style={{ background: "hsl(var(--primary) / 0.02)" }}
  >
    <style>{`
      @property --angle {
        syntax: '<angle>';
        initial-value: 0deg;
        inherits: false;
      }
      @keyframes spin-border {
        to { --angle: 360deg; }
      }
      @keyframes glow-pulse {
        0%, 100% { opacity: 0.6; }
        50% { opacity: 1; }
      }
      .border-runner::before {
  content: '';
  position: absolute;
  inset: -3px;
  border-radius: inherit;
  padding: 6px;
  background: conic-gradient(
    from var(--angle, 0deg),
    #000000 0deg,
    #000000 60deg,
    #0d0d0d 75deg,
    #1f1f1f 90deg,
    #3d3d3d 105deg,
    #5a5a5a 116deg,
    #7a7a7a 124deg,
    #a0a0a0 130deg,
    #d4d4d4 133deg,
    #ffffff 136deg,
    #d4d4d4 139deg,
    #a0a0a0 144deg,
    #7a7a7a 152deg,
    #5a5a5a 162deg,
    #3d3d3d 175deg,
    #1f1f1f 192deg,
    #0d0d0d 210deg,
    #000000 225deg,
    #000000 360deg
  ) !important;
  -webkit-mask:
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  filter: contrast(1.5);
  animation: spin-border 2.5s linear infinite,
             glow-pulse 2.5s ease-in-out infinite;
}
    `}</style>
    <div className="border-runner absolute inset-0 rounded-sm" />
  </div>
      <img src={rahulassociatelogo} alt="Logo" className="mb-6 w-40 h-44" />

      <p className="font-body text-3xl font-extrabold italic tracking-[0.3em] text-foreground uppercase mb-1">
        Rahul Associates
      </p>
      <div className="w-16 h-px bg-primary/30 my-5" />
      <p className="font-body text-lg leading-relaxed mb-8 italic text-amber-100">
        Renowned architectural consultancy shaping the future of design.
      </p>
      <a
        href="https://rahulassociates.net/"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center font-extrabold gap-2 px-6 py-2.5 border border-primary/40 text-foreground text-xs tracking-widest uppercase hover:bg-primary/10 transition-all duration-300 rounded-sm font-body"
      >
        Explore Projects <ArrowRight className="w-3 h-3" />
      </a>
    </motion.div>

  </div>
</div>

          

          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              to="/portfolio"
              className="flex items-center gap-2 px-7 py-3 border border-[#c9a84c]/60 text-[#e8d5a3] text-sm tracking-widest uppercase hover:bg-[#c9a84c]/10 transition-all duration-300"
            >
              Explore Our Work <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              to="/contact"
              className="flex items-center gap-2 px-7 py-3 bg-[#c9a84c]/10 border border-[#c9a84c]/30 text-[#c9a84c] text-sm tracking-widest uppercase hover:bg-[#c9a84c]/20 transition-all duration-300"
            >
              Book a Consultation
            </Link>
            <a
  href="/view_in_3d.html"
  target="_blank"
  rel="noopener noreferrer"
  className="flex items-center gap-2 px-7 py-3 bg-[#c9a84c] text-black font-semibold text-sm tracking-widest uppercase hover:bg-[#d4b75c] transition-all duration-300 animate-pulse"
>
  View 360° 
</a>
          </div>
        </motion.div>
      </section>

      

      {/* About preview
      <section className="section-padding">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
              <h2 className="section-title text-left">About Us</h2>
              <div className="w-16 h-0.5 bg-primary mt-2 mb-6" />
              <p className="text-muted-foreground font-body leading-relaxed mb-6">
                Raahul's Atelier is a premium architecture and interior design studio based in Chennai, where we transform visions into extraordinary spaces. Founded by Raahul, our studio represents the perfect blend of artistic vision and technical excellence.
              </p>
              <p className="text-muted-foreground font-body leading-relaxed mb-8">
                With over 15 years of experience in creating luxury residential and commercial spaces, we specialize in contemporary design that pushes boundaries while respecting functionality.
              </p>
              <Link to="/about" className="btn-primary">
                Learn More About Us <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2 }}>
              <img src={aboutImg} alt="Interior design by Raahul's Atelier" className="w-full h-[450px] object-cover rounded-xl shadow-2xl" loading="lazy" />
            </motion.div>
          </div>
        </div>
      </section> */}

      {/* Featured Projects
      <section className="section-padding">
        <div className="container mx-auto">
          <div className="text-center mb-14">
            <h2 className="section-title">Featured Projects</h2>
            <div className="section-underline" />
            <p className="section-subtitle">Explore our latest creations where design excellence meets architectural innovation</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {featuredProjects.map((p, i) => (
              <motion.div key={p.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.15 }}
                className="group"
              >
                <div className="overflow-hidden rounded-xl">
                  <img src={p.img} alt={p.title} className="w-full h-72 object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                </div>
                <div className="mt-4">
                  <p className="text-muted-foreground font-body text-xs tracking-widest uppercase">{p.category}</p>
                  <h3 className="font-heading text-xl text-primary mt-1">{p.title}</h3>
                  <p className="text-muted-foreground font-body text-sm">{p.location}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/portfolio" className="btn-primary">
              View All Projects <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section> */}



      <section className="relative section-padding overflow-hidden">
        {/* subtle dark gradient background */}
        <div className="absolute inset-0  pointer-events-none" />

        <div className="relative z-10 container mx-auto max-w-6xl text-center">
          {/* top ornament */}
          <div className="flex items-center justify-center mb-6">
            <span className="w-16 h-px bg-gradient-to-r from-transparent to-[#c9a84c]" />
            <span className="mx-3 text-[#c9a84c] text-base">✦</span>
            <span className="w-16 h-px bg-gradient-to-l from-transparent to-[#c9a84c]" />
          </div>

          {/* section label */}
          <p className="text-xs tracking-[0.35em] text-[#c9a84c]/70 uppercase mb-3 font-light font-body">
            Our Philosophy
          </p>

          {/* heading */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="font-heading text-3xl md:text-4xl lg:text-5xl text-[#e8d5a3] mb-4"
            style={{ fontWeight: 300, letterSpacing: "0.04em" }}
          >
            <div className="section-title">
            Passion at Work</div>
          </motion.h2>

          {/* gold underline */}
          <div className="w-52 h-0.5 bg-primary mx-auto mb-10" />

          {/* paragraphs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="space-y-6 text-left"
          >
            <p className="font-body text-base md:text-lg leading-relaxed text-white text-center">
              Raahul's Atelier and Rahul Associates epitomize{" "}
              <span className="text-[#c9a84c] font-semibold italic">
                "passion at work"
              </span>{" "}
              in its truest form. For us, it is not merely a phrase that sounds inspiring — it is a principle we live by, every single day, on every single project.
            </p>

            <p className="font-body text-base md:text-lg leading-relaxed text-white text-center">
              It is our compass. It guides us to design spaces that stir emotion, build structures that stand the test of time, and serve clients with the transparency and integrity they deserve. It pushes us to deliver — not just on time, but beyond expectation, every time.
            </p>

            {/* highlighted quote block */}
            <div className="relative my-8 px-6 md:px-12 py-8 border-l-2 border-r-2 border-[#c9a84c]/40">
              <span className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[#c9a84c] text-4xl font-heading leading-none">"</span>
              <p className="font-heading text-lg md:text-xl text-white italic text-center leading-relaxed">
                Our track record tells the story. With over 30 years of combined legacy, 130+ successfully completed projects, 9,00,000 sq.ft of developed space, and 1,000+ families who call our work home — we have earned not just trust, but a reputation that precedes us across Chennai and beyond.
              </p>
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 text-[#c9a84c] text-4xl font-heading leading-none rotate-180">"</span>
            </div>

            <p className="font-body text-base md:text-lg leading-relaxed text-white text-center">
              Rahul Associates changed the residential landscape of Chennai's northwestern corridors — from{" "}
              <span className="text-[#c9a84c]">Ambattur to Anna Nagar</span>, from{" "}
              <span className="text-[#c9a84c]">Ayapakkam to Thirumullaivoyal</span>. Raahul's Atelier elevated those spaces into extraordinary experiences through design that breathes life into architecture.
            </p>

            {/* final bold statement */}
            <motion.p
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="font-heading text-xl md:text-2xl text-[#e8d5a3] text-center pt-4"
              style={{ letterSpacing: "0.04em" }}
            >
              Together, we are not just building properties.{" "}
              <span className="text-[#e8d5a3]">We are building legacies.</span>
            </motion.p>
          </motion.div>

          {/* bottom ornament */}
          <div className="flex items-center justify-center mt-10">
            <span className="w-16 h-px bg-gradient-to-r from-transparent to-[#c9a84c]" />
            <span className="mx-3 text-[#c9a84c] text-base">✦</span>
            <span className="w-16 h-px bg-gradient-to-l from-transparent to-[#c9a84c]" />
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding">
        <div className="container mx-auto">
          <div className="text-center mb-14">
            <h2 className="section-title">Why Choose Us</h2>
            <div className="section-underline" />
            <p className="section-subtitle">Excellence in every detail, commitment in every project</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
  {whyChoose.map((item, i) => (
    <motion.div
      key={item.title}
      onClick={() => setActiveWhy(i)}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: i * 0.1 }}
      className="dark-card text-center cursor-pointer hover:shadow-lg"
    >
      <item.icon className="w-10 h-10 text-primary mx-auto mb-4" />
      <h3 className="font-heading text-white text-lg mb-2">
        {item.title}
      </h3>
      <p className="text-muted-foreground text-white font-body text-sm">
        {item.desc}
      </p>
    </motion.div>
  ))}
</div>
<AnimatePresence>
  {activeWhy !== null && (
    <>
      {/* Overlay */}
      <motion.div
        className="fixed inset-0 bg-black/70 z-[999]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => setActiveWhy(null)}
      />

      {/* Modal */}
      <motion.div
        className="fixed inset-0 z-[1000] flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          className="dark-card p-10 max-w-md w-full rounded-xl text-center"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => e.stopPropagation()} // 🔥 important
        >
          {/* Icon */}
          <div className="flex justify-center mb-4">
            {(() => {
              const Icon = whyChoose[activeWhy].icon;
              return <Icon className="w-12 h-12 text-primary" />;
            })()}
          </div>

          {/* Title */}
          <h3 className="text-xl text-white mb-3">
            {whyChoose[activeWhy].title}
          </h3>

          {/* Description */}
          <p className="text-muted-foreground text-white">
            {whyChoose[activeWhy].desc}
          </p>

          {/* Close */}
          <button
            onClick={() => setActiveWhy(null)}
            className="mt-6 px-4 py-2 border border-primary text-primary text-sm rounded"
          >
            Close
          </button>
        </motion.div>
      </motion.div>
    </>
  )}
</AnimatePresence>
        </div>
      </section>

      {/* Stats */}
      <section className="section-padding border-y border-border">
  <div className="container mx-auto flex flex-wrap justify-center gap-16 md:gap-24">
    {[
      { num: "15+", label: "Years Experience" },
      { num: "200+", label: "Projects Completed" },
      { num: "50+", label: "Happy Clients" },
    ].map((stat, i) => (
      <div
        key={stat.label}
        onClick={() => setActiveStat(i)}
        className="text-center cursor-pointer"
      >
        <p className="font-heading text-white text-4xl md:text-5xl text-primary font-bold">
          {stat.num}
        </p>
        <p className="text-muted-foreground text-white text-sm font-body tracking-wider uppercase mt-2">
          {stat.label}
        </p>
      </div>
    ))}
  </div>

  {/* Popup */}
  <AnimatePresence>
  {activeStat !== null && (
    <>
      {/* Overlay */}
      <motion.div
        className="fixed inset-0 bg-black/70 z-[999]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => setActiveStat(null)}
      />

      {/* Modal Wrapper */}
      <motion.div
        className="fixed inset-0 z-[1000] flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        {/* Modal */}
        <motion.div
          className="dark-card p-10 max-w-md w-full rounded-xl text-center"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => e.stopPropagation()} // 🔥 IMPORTANT FIX
        >
          <p className="text-primary text-5xl font-bold mb-4">
            {
              [
                { num: "15+", label: "Years Experience" },
                { num: "200+", label: "Projects Completed" },
                { num: "50+", label: "Happy Clients" },
              ][activeStat].num
            }
          </p>

          <p className="text-white text-lg">
            {
              [
                { num: "15+", label: "Years Experience" },
                { num: "200+", label: "Projects Completed" },
                { num: "50+", label: "Happy Clients" },
              ][activeStat].label
            }
          </p>

          {/* Optional Close Button */}
          <button
            onClick={() => setActiveStat(null)}
            className="mt-6 px-4 py-2 border border-primary text-primary text-sm rounded"
          >
            Close
          </button>
        </motion.div>
      </motion.div>
    </>
  )}
</AnimatePresence>
</section>
    </>
  );
};

export default Index;

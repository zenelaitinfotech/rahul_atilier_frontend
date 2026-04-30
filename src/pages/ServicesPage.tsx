import { motion } from "framer-motion";
import { Building2, Paintbrush, TreePine, Hammer, Box } from "lucide-react";
import portfolio1 from "@/assets/portfolio-1.jpg";
import portfolio2 from "@/assets/portfolio-2.jpg";
import portfolio3 from "@/assets/portfolio-3.jpg";
import portfolio4 from "@/assets/portfolio-4.jpg";
import portfolio5 from "@/assets/portfolio-5.jpg";

const services = [
  {
    icon: Building2,
    title: "Architecture",
    desc: "Contemporary architectural design for residential and commercial projects, from concept to completion. We create structures that are not only visually stunning but also functionally superior and sustainable.",
    img: portfolio1,
  },
  {
    icon: Paintbrush,
    title: "Interiors",
    desc: "Luxury interior design that transforms spaces into sophisticated, functional environments. Every element is carefully curated to reflect your personal style while maximizing comfort and utility.",
    img: portfolio2,
  },
  {
    icon: TreePine,
    title: "tumkey",
    desc: "Outdoor spaces designed to complement architectural vision with natural beauty and sustainability. We create harmonious landscapes that extend your living space into nature.",
    img: portfolio5,
  },
  {
    icon: Hammer,
    title: "Constructions",
    desc: "Breathing new life into existing spaces with innovative redesign and modern upgrades. We respect the character of your space while transforming it to meet contemporary needs.",
    img: portfolio3,
  },
  {
    icon: Box,
    title: "3D Visualization",
    desc: "Photorealistic renderings that bring your vision to life before construction begins. Experience your future space through immersive 3D walkthroughs and detailed visualizations.",
    img: portfolio4,
  },
];

const ServicesPage = () => (
  <>
    <section className="page-header section-padding">
      <div className="container mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <h1 className="section-title">Our Services</h1>
          <div className="section-underline" />
          <p className="section-subtitle">Comprehensive design solutions tailored to your vision</p>
        </motion.div>
      </div>
    </section>

    <section className="section-padding pt-0">
      <div className="container mx-auto space-y-24">
        {services.map((service, i) => (
          <motion.div
            key={service.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className={`grid lg:grid-cols-2 gap-12 lg:gap-20  ${i % 2 === 1 ? "lg:direction-rtl" : ""}`}
          >
            <div className={i % 2 === 1 ? "lg:order-2" : ""}>
              <service.icon className="w-12 h-12 text-primary mb-4" />
              <h2 className="font-heading text-5xl md:text-6xl text-primary mb-4">{service.title}</h2>
              <p className="text-muted-foreground text-white text-xl font-body leading-relaxed text-justify">{service.desc}</p>
            </div>
            <div className={`relative overflow-hidden rounded-xl shadow-2xl ${i % 2 === 1 ? "lg:order-1" : ""} group`} >
              <img src={service.img} alt={service.title} className="w-full h-[380px] object-cover transition-transform duration-500 ease-in-out group-hover:scale-125  rounded-xl shadow-2xl" loading="lazy" />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  </>
);

export default ServicesPage;

import { motion } from "framer-motion";
import { useState } from "react";
import { Calendar, Clock } from "lucide-react";
import portfolio1 from "@/assets/portfolio-1.jpg";
import portfolio2 from "@/assets/portfolio-2.jpg";
import portfolio3 from "@/assets/portfolio-3.jpg";
import portfolio4 from "@/assets/portfolio-4.jpg";
import portfolio5 from "@/assets/portfolio-5.jpg";
import portfolio6 from "@/assets/portfolio-6.jpg";

const allPosts = [
  {
    img: portfolio1,
    date: "March 15, 2025",
    readTime: "5 min read",
    title: "The Future of Sustainable Architecture",
    excerpt:
      "Exploring eco-friendly materials and energy-efficient design principles for modern luxury homes.",
    category: "Architecture",
  },
  {
    img: portfolio5,
    date: "March 10, 2025",
    readTime: "4 min read",
    title: "Minimalism Meets Luxury",
    excerpt:
      "How contemporary design embraces simplicity without compromising on elegance and comfort.",
    category: "Interiors",
  },
  {
    img: portfolio3,
    date: "March 5, 2025",
    readTime: "6 min read",
    title: "Transforming Commercial Spaces",
    excerpt:
      "Creating inspiring work environments that boost productivity and reflect brand identity.",
    category: "Commercial",
  },
  {
    img: portfolio2,
    date: "February 28, 2025",
    readTime: "5 min read",
    title: "Material Matters: Choosing the Right Finishes",
    excerpt:
      "A guide to selecting materials that elevate your space while ensuring durability and timeless appeal.",
    category: "Design Tips",
  },
  {
    img: portfolio6,
    date: "February 22, 2025",
    readTime: "4 min read",
    title: "The Art of Space Planning",
    excerpt:
      "Creating flow and functionality in every square foot through thoughtful spatial design.",
    category: "Interiors",
  },
  {
    img: portfolio4,
    date: "February 15, 2025",
    readTime: "5 min read",
    title: "Color Psychology in Interior Design",
    excerpt:
      "Understanding how colors influence mood and behavior in residential and commercial spaces.",
    category: "Design Tips",
  },
  {
    img: portfolio1,
    date: "February 8, 2025",
    readTime: "6 min read",
    title: "Lighting Design: The Invisible Architecture",
    excerpt:
      "How strategic lighting transforms spaces and creates atmosphere in residential and commercial projects.",
    category: "Design Tips",
  },
  {
    img: portfolio3,
    date: "January 30, 2025",
    readTime: "5 min read",
    title: "Biophilic Design in Urban Homes",
    excerpt:
      "Bringing nature indoors to enhance well-being and create a connection with the natural world.",
    category: "Architecture",
  },
  {
    img: portfolio2,
    date: "January 20, 2025",
    readTime: "4 min read",
    title: "Heritage Meets Contemporary",
    excerpt:
      "How to beautifully blend traditional Indian architectural elements with modern aesthetics.",
    category: "Architecture",
  },
];

const categories = ["All", "Architecture", "Interiors", "Commercial", "Design Tips"];

const InsightsPage = () => {
  const [active, setActive] = useState("All");
  const filtered =
    active === "All" ? allPosts : allPosts.filter((p) => p.category === active);

  return (
    <>
      {/* Page Header */}
      <section className="page-header section-padding">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="section-title">Insights &amp; Ideas</h1>
            <div className="section-underline" />
            <p className="section-subtitle">
              Thoughts, trends, and inspiration from the world of architecture and design
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="section-padding pt-0">
        <div className="container mx-auto">
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-6 py-2.5 text-sm font-body tracking-wider rounded-sm border transition-all duration-300 ${
                  active === cat
                    ? "bg-primary text-primary-foreground border-primary"
                    : "border-border text-muted-foreground hover:border-primary hover:text-primary"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((post, i) => (
              <motion.article
                key={post.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="group dark-card p-0 overflow-hidden cursor-pointer"
              >
                {/* Image */}
                <div className="overflow-hidden">
                  <img
                    src={post.img}
                    alt={post.title}
                    className="w-full h-52 object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center gap-4 text-muted-foreground font-body text-xs mb-3">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3 h-3" />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3 h-3" />
                      {post.readTime}
                    </span>
                  </div>

                  <h3 className="font-heading text-xl text-primary mb-2 group-hover:opacity-80 transition-opacity duration-300 leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground font-body text-sm leading-relaxed mb-4">
                    {post.excerpt}
                  </p>

                  <button className="text-primary font-body text-sm font-medium tracking-wider hover:opacity-70 transition-opacity duration-300 inline-flex items-center gap-1">
                    Read More →
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default InsightsPage;

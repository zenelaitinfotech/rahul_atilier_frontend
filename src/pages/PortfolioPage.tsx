import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { api } from "@/lib/api";
import portfolio1 from "@/assets/portfolio-1.jpg";
import portfolio2 from "@/assets/portfolio-2.jpg";
import portfolio3 from "@/assets/portfolio-3.jpg";
import portfolio4 from "@/assets/portfolio-4.jpg";
import portfolio5 from "@/assets/portfolio-5.jpg";
import portfolio6 from "@/assets/portfolio-6.jpg";
import Interior from "./InteriorViewer"

const fallbacks = [portfolio1, portfolio2, portfolio3, portfolio4, portfolio5, portfolio6];

interface PortfolioItem {
  id: number;
  title: string;
  category: string;
  location: string;
  description: string;
  imageUrl: string;
  type?: "360" | "3d";
}

const PortfolioPage = () => {
  const [items, setItems] = useState<PortfolioItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [active, setActive] = useState("All");
  
  const [categories, setCategories] = useState<string[]>(["All"]);
  const [activeProject, setActiveProject] = useState<PortfolioItem | null>(null);
  const [show3D, setShow3D] = useState(false);
  useEffect(() => {
    api.getPortfolio()
      .then((res) => {
        const data: PortfolioItem[] = res.data || [];
        setItems(
        data.map((item, index) => ({
          ...item,
          type: index === 0 ? "360" : "3d"
        }))
      );
        const cats = ["All", ...Array.from(new Set(data.map((p) => p.category).filter(Boolean)))];
        setCategories(cats as string[]);
      })
      .catch(() => setItems([]))
      .finally(() => setLoading(false));
  }, []);

  const filtered = active === "All" ? items : items.filter((p) => p.category === active);

  return (
    <>
      {/* Page Header */}
      <section className="page-header section-padding">
        <div className="container mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="section-title">Our Portfolio</h1>
            <div className="section-underline" />
            <p className="section-subtitle">A collection of spaces where imagination meets reality</p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding pt-0">
        <div className="container mx-auto">

          {/* Category Filter Tabs — exactly like screenshot */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((cat) => (
              
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-6 py-2.5 text-sm font-body tracking-wider text-white rounded-sm border transition-all duration-300 ${
                  active === cat
                    ? "bg-primary text-primary-foreground border-primary"
                    : "border-border text-muted-foreground hover:border-primary hover:text-primary"
                }`}
              >
                {cat}

              </button>
              
              
            ))}
          </div>

          {/* Loading spinner */}
          {loading && (
            <div className="flex justify-center py-24">
              <div className="w-10 h-10 border-2 border-primary border-t-transparent rounded-full animate-spin" />
            </div>
          )}

          {/* Empty state */}
          {!loading && filtered.length === 0 && (
            <div className="text-center py-24">
              <p className="text-muted-foreground font-body text-lg">No portfolio items found.</p>
            </div>
          )}

          {/* Portfolio Grid — matches screenshot card style exactly */}
          {!loading && filtered.length > 0 && (
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {filtered.map((project, i) => (
                  <motion.div
                    key={project.id}
                    onClick={() =>
  setActiveProject((prev) =>
    prev?.id === project.id ? null : project
  )
}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: i * 0.06 }}
                    className="group dark-card p-0 overflow-hidden cursor-pointer duration-700 group-hover:scale-110"
                  >
                    {/* Image */}
                    <div className="overflow-hidden">
                      <img
                        src={project.imageUrl || fallbacks[i % fallbacks.length]}
                        alt={project.title}
                        className="w-full h-56 object-cover transition-transform duration-700 group-hover:scale-110"
                        loading="lazy"
                        onError={(e) => { (e.target as HTMLImageElement).src = fallbacks[i % fallbacks.length]; }}
                      />
                    </div>

                    {/* Card body — matches screenshot layout */}
                    <div className="p-5">
                      <p className="text-muted-foreground font-body text-xs tracking-widest uppercase mb-1">
                        {project.category}
                      </p>
                      <h3 className="font-heading text-xl text-primary">{project.title}</h3>
                      <p className="text-muted-foreground font-body text-sm mt-0.5">{project.location}</p>
                      {project.type === "360" ? (
  <a
    href="/portfolio_1_3d.html"
    target="_blank"
    rel="noopener noreferrer"
    onClick={(e) => e.stopPropagation()} // ✅ prevent card click
    className="btn-primary w-full mt-4 text-xs py-2.5 flex justify-center"
  >
    View 360°
  </a>
) : (
  <button
    onClick={(e) => {
      e.stopPropagation(); 
      setShow3D(true); // ✅ prevent card click
      setActiveProject(project); // 👈 open popup
    }}
    className="btn-primary w-full mt-4 text-xs py-2.5"
  >
    View Interior
  </button>
)}
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
            
          )}
          <AnimatePresence>
  {activeProject && (
    <>
      {/* Overlay */}
      <motion.div
        className="fixed inset-0 bg-black/60 z-40"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => setActiveProject(null)} // closes card modal only
      />

      {/* Modal Wrapper */}
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => setActiveProject(null)}
      >
        {/* Modal Box */}
        <motion.div
          className="dark-card max-w-2xl w-full rounded-xl overflow-hidden"
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          exit={{ scale: 0.9 }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Project Image */}
          <img
            src={activeProject.imageUrl || fallbacks[0]}
            className="w-full h-72 object-cover"
            onError={(e) => { (e.target as HTMLImageElement).src = fallbacks[0]; }}
          />

          {/* Project Info */}
          <div className="p-6 text-center">
            <p className="text-xs uppercase text-muted-foreground mb-2">
              {activeProject.category}
            </p>

            <h3 className="text-2xl text-primary mb-2">
              {activeProject.title}
            </h3>

            <p className="text-muted-foreground mb-3">
              {activeProject.location}
            </p>

            <p className="text-sm text-muted-foreground leading-relaxed">
              {activeProject.description}
            </p>

            {/* 360 / 3D Button */}
            {activeProject.type === "360" ? (
              <a
                href="/portfolio_1_3d.html"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full mt-4 text-xs py-2.5 flex justify-center"
                onClick={(e) => e.stopPropagation()} // prevent card click
              >
                View 360°
              </a>
            ) : (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setShow3D(true); // open 3D viewer modal
                }}
                className="btn-primary w-full mt-4 text-xs py-2.5"
              >
                View Interior
              </button>
            )}
          </div>
        </motion.div>
      </motion.div>
    </>
  )}
</AnimatePresence>

{/* ========================= */}
{/* 2️⃣ 3D / GLTF Modal */}
{/* ========================= */}
<AnimatePresence>
  {show3D && activeProject && (
    <>
      <motion.div
        className="fixed inset-0 bg-black/60 z-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => setShow3D(false)} // closes 3D viewer only
      />
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => setShow3D(false)}
      >
        <motion.div
          className="dark-card w-full max-w-5xl h-[600px] rounded-xl overflow-hidden"
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          exit={{ scale: 0.9 }}
          onClick={(e) => e.stopPropagation()}
        >
          <Interior /> {/* your GLTF viewer */}
        </motion.div>
      </motion.div>
    </>
  )}
</AnimatePresence>

        </div>
      </section>  
      
    </>
  );
};

export default PortfolioPage;

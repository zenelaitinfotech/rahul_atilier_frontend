import { motion } from "framer-motion";
import { Check, Loader2 } from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { api } from "@/lib/api";

interface ServicePackage {
  id: number;
  name: string;
  price: string;
  description: string;
  features: string;
  popular: boolean;
}

const PackagesPage = () => {
  const [packages, setPackages] = useState<ServicePackage[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getPackages() 
      .then((res) => setPackages(res.data || []))
      .catch(() => setPackages([]))
      .finally(() => setLoading(false));
  }, []);

  const parseFeatures = (features: string): string[] => {
    if (!features) return [];
    return features.split(/,|\n/).map((f) => f.trim()).filter(Boolean);
  };

  return (
    <>
      {/* Page Header */}
      <section className="page-header section-padding">
        <div className="container mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="section-title">Our Packages</h1>
            <div className="section-underline" />
            <p className="section-subtitle">Tailored solutions to match your vision and budget</p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding pt-0">
        <div className="container mx-auto">

          {/* Loading */}
          {loading && (
            <div className="flex justify-center py-24">
              <Loader2 className="w-10 h-10 text-primary animate-spin" />
            </div>
          )}

          {/* Empty */}
          {!loading && packages.length === 0 && (
            <div className="text-center py-24">
              <p className="text-muted-foreground font-body text-lg">No packages available yet.</p>
            </div>
          )}

          {/* Packages — matches screenshot exactly: 3 cards, middle recommended & scaled */}
          {!loading && packages.length > 0 && (
            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto items-stretch">
              {packages.map((pkg, i) => (
                <motion.div
                  key={pkg.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ 
    scale: 1.15,   // 👈 zoom OUT effect
  }}
                  transition={{ duration: 0.6, delay: i * 0.15 }}
                  className={`relative flex flex-col rounded-lg p-8 border transition-all duration-300 ${
                    pkg.popular
                      ? "border-primary bg-primary/10 shadow-lg shadow-primary/20 z-10"
                      : "dark-card"
                  }`}
                >
                  {/* RECOMMENDED badge — exactly like screenshot */}
                  {pkg.popular && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-body font-semibold tracking-widest uppercase px-4 py-1 rounded-sm whitespace-nowrap">
                      Recommended
                    </div>
                  )}

                  {/* Package name */}
                  <h3 className="font-heading text-2xl text-primary mb-1">{pkg.name}</h3>

                  {/* Description */}
                  <p className="text-muted-foreground text-white text-5xl font-body mb-5 leading-relaxed">{pkg.description}</p>

                  {/* Price — large like screenshot */}
                  <p className="font-heading text-3xl text-yellow-500 text-foreground mb-6">
                    {pkg.price}
                    <span className="text-sm font-body text-white text-muted-foreground font-normal"> onwards</span>
                  </p>

                  {/* Features list with checkmarks */}
                  <ul className="space-y-3 text-white mb-8 flex-1">
                    {parseFeatures(pkg.features).map((f, fi) => (
                      <li key={fi} className="flex items-start  gap-3 text-sm font-body">
                        <Check className="w-4 h-4 mt-0.5 flex-shrink-0 text-primary" />
                        <span className=" text-white text-muted-foreground">{f}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA button */}
                  <Link
                    to="/contact"
                    className={`text-center py-3 rounded-sm text-sm font-body font-semibold tracking-wider transition-all duration-300 ${
                      pkg.popular
                        ? "btn-primary justify-center"
                        : "btn-outline justify-center"
                    }`}
                  >
                    Get Started
                  </Link>
                </motion.div>
              ))}
            </div>
          )}

        </div>
      </section>
    </>
  );
};

export default PackagesPage;

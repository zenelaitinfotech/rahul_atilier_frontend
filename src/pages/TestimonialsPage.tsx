import { AnimatePresence, motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Quote, Loader2 } from "lucide-react";
import { api } from "@/lib/api";

interface Testimonial {
  id: number;
  clientName: string;
  clientRole: string;
  content: string;
  rating: number;
}

const StarRating = ({ count }: { count: number }) => (
  <div className="flex gap-0.5 mb-3">
    {Array.from({ length: 5 }).map((_, i) => (
      <span key={i} className={`text-sm ${i < count ? "text-primary" : "text-muted"}`}>★</span>
    ))}
  </div>
);

const TestimonialsPage = () => {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTestimonial, setActiveTestimonial] = useState<number | null>(null);
  useEffect(() => {
    api.getTestimonials()
      .then((res) => setTestimonials(res.data || []))
      .catch(() => setTestimonials([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      {/* Page Header */}
      <section className="page-header section-padding">
        <div className="container mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="section-title">Client Testimonials</h1>
            <div className="section-underline" />
            <p className="section-subtitle">Hear from those who experienced the transformation</p>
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
    {!loading && testimonials.length === 0 && (
      <div className="text-center py-24">
        <p className="text-muted-foreground font-body text-lg">
          No testimonials yet.
        </p>
      </div>
    )}

    {/* Grid */}
    {!loading && testimonials.length > 0 && (
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {testimonials.map((t, i) => (
          <motion.div
            key={t.id}
            onClick={() => setActiveTestimonial(i)}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="dark-card flex flex-col cursor-pointer hover:shadow-lg transition group"
          >
            <Quote
              className="w-8 h-8 text-primary mb-4 flex-shrink-0"
              fill="currentColor"
            />

            <StarRating count={t.rating} />

            <p className="text-muted-foreground text-white font-body group-hover:text-amber-100 text-sm leading-relaxed italic flex-1 mb-6">
              "{t.content}"
            </p>

            <div className="border-t border-border pt-4">
              <p className="font-heading text-primary text-base">
                {t.clientName}
              </p>
              <p className="text-muted-foreground text-white font-body group-hover:text-amber-100 text-xs mt-0.5">
                {t.clientRole}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    )}  

    {/* ✅ POPUP */}
    <AnimatePresence>
  {activeTestimonial !== null && (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}

      // ✅ CLICK ANYWHERE (including popup) CLOSES
      onClick={() => setActiveTestimonial(null)}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

      {/* Modal */}
      <motion.div
        className="relative dark-card p-8 max-w-lg w-full rounded-xl text-center shadow-xl"
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        exit={{ scale: 0.9 }}
        transition={{ duration: 0.25 }}

        // ❌ REMOVE THIS LINE
        // onClick={(e) => e.stopPropagation()}
      >
        <Quote className="w-8 h-8 text-primary mb-4 mx-auto" fill="currentColor" />

        <StarRating count={testimonials[activeTestimonial].rating} />

        <p className="text-muted-foreground italic mb-6">
          "{testimonials[activeTestimonial].content}"
        </p>

        <p className="text-primary font-heading text-lg">
          {testimonials[activeTestimonial].clientName}
        </p>

        <p className="text-muted-foreground text-sm">
          {testimonials[activeTestimonial].clientRole}
        </p>
      </motion.div>
    </motion.div>
  )}
</AnimatePresence>

  </div>
</section>
    </>
  );
};

export default TestimonialsPage;

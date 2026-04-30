import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Loader2 } from "lucide-react";
import { api } from "@/lib/api";

interface ProcessStep {
  id: number;
  stepNumber: number;
  title: string;
  description: string;
  icon: string;
}

const ProcessPage = () => {
  const [steps, setSteps] = useState<ProcessStep[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getProcess()
      .then((res) => setSteps(res.data || []))
      .catch(() => setSteps([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      {/* Page Header */}
      <section className="page-header section-padding">
        <div className="container mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="section-title">Our Process</h1>
            <div className="section-underline" />
            <p className="section-subtitle">A systematic approach to creating extraordinary spaces</p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding pt-0">
        <div className="container mx-auto max-w-4xl">

          {loading && (
            <div className="flex justify-center py-24">
              <Loader2 className="w-10 h-10 text-primary animate-spin" />
            </div>
          )}

          {!loading && steps.length === 0 && (
            <div className="text-center py-24">
              <p className="text-muted-foreground font-body text-lg">No process steps yet.</p>
            </div>
          )}

          {!loading && steps.length > 0 && (
            <>
              {/* Top icon row — horizontal timeline like screenshot */}
              <div className="flex justify-center gap-0 mb-16 overflow-hidden flex-wrap">
                {steps.map((step, i) => (
                  <div key={step.id} className="flex items-center">
                    <div className="flex flex-col items-center gap-2 px-4">
                      {/* Icon circle — orange border, like screenshot */}
                      <div className="w-14 h-14 rounded-full border-2 border-primary text-primary flex items-center justify-center text-2xl">
                        {step.icon || "◆"}
                      </div>
                      <p className="text-primary font-body text-xs font-medium text-center whitespace-nowrap">
                        {step.title}
                      </p>
                    </div>
                    {/* Connector line between icons */}
                    {i < steps.length - 1 && (
                      <div className="w-8 h-px bg-border flex-shrink-0 mb-6" />
                    )}
                  </div>
                ))}
              </div>

              {/* Detailed step cards — numbered, like screenshot */}
              <div className="space-y-5">
                {steps.map((step, i) => (
                  <motion.div
                    key={step.id}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className="dark-card flex gap-6 items-start"
                  >
                    {/* Left: icon + step number */}
                    <div className="flex flex-col items-center gap-1 flex-shrink-0">
                      <div className="w-12 h-12 rounded-full border-2 border-primary text-primary flex items-center justify-center text-xl">
                        {step.icon || "◆"}
                      </div>
                      <span className="text-muted-foreground font-body text-xs font-medium">
                        0{step.stepNumber}
                      </span>
                    </div>

                    {/* Right: title + description */}
                    <div className="flex-1 pt-1">
                      <h3 className="font-heading text-xl text-primary mb-1">{step.title}</h3>
                      <p className="text-muted-foreground font-body text-sm leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </>
          )}

        </div>
      </section>
    </>
  );
};

export default ProcessPage;

import { motion } from "framer-motion";
import { useState } from "react";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
 
const API_BASE = "https://rahulatilier-backend.onrender.com/api";
 
const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "", email: "", phone: "", message: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [statusMsg, setStatusMsg] = useState("");
 
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
 
    try {
      const res = await fetch(`${API_BASE}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
 
      const data = await res.json();
      console.log("status:",res.status);
      console.log("response:",data)
 
      if (res.ok && data.success) {
        setStatus("success");
        setStatusMsg(data.message || "Message sent successfully!");
        setFormData({ name: "", email: "", phone: "", message: "" });
      } else {
        setStatus("error");
        setStatusMsg(
          typeof data.data === "object"
            ? Object.values(data.data).join(", ")
            : data.message || "Something went wrong."
        );
      }
    } catch {
      setStatus("error");
      setStatusMsg("Unable to reach the server. Please try again.");
    }
  };
 
  return (
    <>
      <section className="page-header section-padding">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="section-title">
              Let's Create Something Extraordinary
            </h1>
            <div className="section-underline" />
            <p className="section-subtitle">
              Ready to transform your space? Get in touch with us today
            </p>
          </motion.div>
        </div>
      </section>
 
      <section className="section-padding pt-0">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Form */}
            <motion.form
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              onSubmit={handleSubmit}
              className="space-y-6"
            >
              {[
                { label: "Name",  type: "text",  key: "name"  as const, placeholder: "Your name" },
                { label: "Email", type: "email", key: "email" as const, placeholder: "your@email.com" },
                { label: "Phone", type: "tel",   key: "phone" as const, placeholder: "+91 XXXXX XXXXX" },
              ].map((field) => (
                <div key={field.key}>
                  <label className="text-primary font-heading text-sm mb-2 block">
                    {field.label}
                  </label>
                  <input
                    type={field.type}
                    placeholder={field.placeholder}
                    required={field.key !== "phone"}
                    value={formData[field.key]}
                    onChange={(e) =>
                      setFormData({ ...formData, [field.key]: e.target.value })
                    }
                    className="w-full bg-card border border-border rounded-sm text-foreground font-body py-3 px-4 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors placeholder:text-muted-foreground/50"
                  />
                </div>
              ))}
 
              <div>
                <label className="text-primary font-heading text-sm mb-2 block">
                  Message
                </label>
                <textarea
                  placeholder="Tell us about your project..."
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full bg-card border border-border rounded-sm text-foreground font-body py-3 px-4 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors placeholder:text-muted-foreground/50 resize-none"
                />
              </div>
 
              {/* Status message */}
              {status === "success" && (
                <p className="text-green-400 font-body text-sm">{statusMsg}</p>
              )}
              {status === "error" && (
                <p className="text-red-400 font-body text-sm">{statusMsg}</p>
              )}
 
              <button
                type="submit"
                disabled={status === "loading"}
                className="btn-primary w-full justify-center disabled:opacity-60"
              >
                {status === "loading" ? "Sending..." : "Send Message"}
              </button>
            </motion.form>
 
            {/* Info panel — unchanged */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="space-y-8"
            >
              {/**?updating */}
              <div>
  <h3 className="font-heading text-2xl text-primary mb-6">
    Get In Touch
  </h3>
  <div className="space-y-6">
    {/* Visit Us */}
    <div className="flex items-start gap-4">
      <MapPin className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
      <div>
        <h4 className="font-heading text-foreground mb-1">Visit Us</h4>
        <p className="text-foreground font-body text-sm">Chennai, Tamil Nadu</p>
        <p className="text-foreground font-body text-sm">India</p>
      </div>
    </div>

    {/* Call Us — clicking opens dialer */}
   <div className="flex items-start gap-4">
  <Phone className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
  <div className="flex flex-col gap-3 w-full">
    <h4 className="font-heading text-foreground mb-1">Call Us</h4>

    {/* Phone row */}
    <div className="flex items-center justify-between gap-4">
      <span className="text-foreground font-body text-sm">+91 98415 76042</span>
      <a
        href="tel:+919841576042"
        className="px-4 py-1.5 w-44 flex items-center justify-center border border-primary/40 text-foreground font-body text-md font-bold tracking-widest uppercase hover:bg-primary/10 active:scale-95 transition-all duration-300 rounded-sm whitespace-nowrap"
      >
        <Phone className="pr-0.5" size={16} />
        Call Me
        
      </a>
    </div>

    {/* WhatsApp row */}
    <div className="flex items-center justify-between gap-4">
      <div className="flex items-center gap-2">
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current text-green-500 shrink-0" xmlns="http://www.w3.org/2000/svg">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
        <span className="text-foreground font-body text-sm">WhatsApp</span>
      </div>
      <a
        href="https://wa.me/919841576042"
        target="_blank"
        rel="noopener noreferrer"
        className="px-4 py-1.5  w-44 flex  items-center justify-center border border-green-500/40 text-green-500 font-body text-md font-bold tracking-widest uppercase hover:bg-green-500/10 active:scale-95 transition-all duration-300 rounded-sm whitespace-nowrap"
      ><svg viewBox="0 0 24 24" className="w-4 h-4 fill-current shrink-0" xmlns="http://www.w3.org/2000/svg">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
        
        WhatsApp Me

      </a>
    </div>

  </div>
</div>

    {/* Email Us */}
    <div className="flex items-start gap-4">
      <Mail className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
      <div>
        <h4 className="font-heading text-foreground mb-1">Email Us</h4>
        <a
          href="https://mail.google.com/mail/?view=cm&to=raahulsatelier27@gmail.com&su=Enquiry%20from%20website&body=Hi%20Raahul's%20Atelier%2C%0A%0AI%20would%20like%20to%20inquire%20about%20your%20services.%0A%0AName%3A%0AEmail%3A%0APhone%3A%0AMessage%3A"
target="_blank"
rel="noopener noreferrer"
          className="text-muted-foreground font-body text-sm hover:text-primary transition-colors"
        >
          hello@raahulsatelier.com
        </a>
      </div>
    </div>
  </div>
</div>
 
              <div className="dark-card">
                <h4 className="font-heading text-lg text-primary mb-4">
                  Office Hours
                </h4>
                <div className="space-y-2 font-body text-sm">
                  {[
                    ["Monday - Friday", "9:00 AM - 6:00 PM"],
                    ["Saturday",        "10:00 AM - 4:00 PM"],
                    ["Sunday",          "Closed"],
                  ].map(([day, hours]) => (
                    <div key={day} className="flex justify-between">
                      <span className="text-foreground">{day}</span>
                      <span className={hours === "Closed" ? "text-muted-foreground" : "text-primary"}>
                        {hours}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
 
              <iframe
                title="Raahul's Atelier Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.123456789!2d80.2009125!3d13.086868!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a525da00fffffff%3A0x2df8c4e61e6b691e!2sRahul%20Associates!5e0!3m2!1sen!2sin!4v1234567890"
                className="w-full h-48 rounded-lg border border-border"
                loading="lazy"
                allowFullScreen
              />
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};
 
export default ContactPage;


import { Instagram, Linkedin, Mail, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "@/assets/logo.png";
import Zenailt_logo from "@/assets/zenailt_logo.png";


const quickLinks = [
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Portfolio", to: "/portfolio" },
  { label: "Contact", to: "/contact" },
  { lable: "process", to: "/process" },
];

const FooterSection = () => (
  <footer className="bg-zinc-900 border-t border-border ">
    <div className="container mx-auto px-6 lg:px-12 py-4">
      <div className="grid md:grid-cols-3 gap-12">
        <div>
          <img src={logo} alt="Raahul's Atelier" className="h-12 mb-4" />
          <p className="text-muted-foreground font-body text-white text-sm leading-relaxed max-w-xs">
            Creating extraordinary spaces where imagination meets reality.
          </p>
        </div>

        <div>
          <h4 className="font-heading text-lg text-primary text-white mb-4">Quick Links</h4>
          <ul className="space-y-2">
            {quickLinks.map((link) => (
              <li key={link.label}>
                <Link to={link.to} className="text-muted-foreground hover:text-primary text-white font-body text-sm transition-colors duration-300">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-heading text-lg text-primary mb-4">Connect</h4>
          <div className="flex gap-3 mb-4">
            {[Instagram, Linkedin, Mail, Phone].map((Icon, i) => (
              <a key={i} href="#" className="w-9 h-9 border border-border rounded-full flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300" aria-label="Social">
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
          <p className="text-muted-foreground font-body text-white text-sm">Chennai, India</p>
           <img src={Zenailt_logo} alt="Zenailtinfotech" className="h-10 mt-4 mb-4" />
        </div>
      </div>
    </div>

    <div className="border-t bg-black border-border py-6">
      <p className="text-center text-white text-muted-foreground font-body text-sm tracking-wider">
        © 2026 Raahul's Atelier. All rights reserved.
      </p>
    </div>
  </footer>
);

export default FooterSection;

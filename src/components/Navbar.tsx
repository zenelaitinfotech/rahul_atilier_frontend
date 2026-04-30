import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, LogOut, LayoutDashboard, User } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import logo from "@/assets/logo.png";
import { useAuth } from "@/context/AuthContext";
import AuthModal from "./AuthModal";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Portfolio", to: "/portfolio" },
  // { label: "Process", to: "/process"},
  { label: "Packages", to: "/packages" },
  
  { label: "Testimonial",to:"/testimonial"},
  // { label:"Insights",to:"/insights"},
  { label: "Contact", to: "/contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [authModal, setAuthModal] = useState<{ open: boolean; tab: "login" | "register" }>({ open: false, tab: "login" });
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const location = useLocation();
  const { user, logout, isAuthenticated, isAdmin } = useAuth();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); setUserMenuOpen(false); }, [location]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "bg-background/95 backdrop-blur-md shadow-lg py-3" : "bg-background/80 backdrop-blur-sm py-4"
        }`}
      >
        <div className="border-b border-border">
          <div className="container mx-auto flex items-center justify-between px-6 lg:px-12 pb-4">
            <Link to="/" className="flex items-center flex items-center h-10 md:h-10">
              <img src={logo} alt="Raahul's Atelier" className="h-full w-auto object-contain" />
            </Link>

            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  to={link.to}
                  className={`font-body text-sm tracking-wider transition-colors duration-300 ${
                    location.pathname === link.to ? "text-primary" : "text-foreground/70 hover:text-primary"
                  }`}
                >
                  {link.label}
                </Link>
              ))}

              {isAuthenticated ? (
                <div className="relative">
                  <button
                    onClick={() => setUserMenuOpen(!userMenuOpen)}
                    className="flex items-center gap-2 btn-outline text-xs py-2 px-4"
                  >
                    <User size={14} />
                    {user?.username}
                  </button>
                  <AnimatePresence>
                    {userMenuOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="absolute right-0 top-12 bg-background border border-border rounded-xl shadow-xl w-48 p-2 z-50"
                      >
                        {isAdmin && (
                          <Link
                            to="/admin"
                            className="flex items-center gap-2 px-3 py-2 text-sm font-body text-foreground hover:bg-muted rounded-lg transition-colors"
                          >
                            <LayoutDashboard size={14} className="text-primary" />
                            Admin Dashboard
                          </Link>
                        )}
                        <button
                          onClick={logout}
                          className="w-full flex items-center gap-2 px-3 py-2 text-sm font-body text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                        >
                          <LogOut size={14} />
                          Logout
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setAuthModal({ open: true, tab: "login" })}
                    className="btn-outline text-xs py-2 px-4"
                  >
                    Sign In
                  </button>
                  <button
                    onClick={() => setAuthModal({ open: true, tab: "register" })}
                    className="btn-primary text-xs py-2.5 px-5"
                  >
                    Register
                  </button>
                </div>
              )}
            </nav>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden text-foreground"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-background/98 backdrop-blur-md overflow-hidden border-b border-border"
            >
              <div className="flex flex-col items-center gap-4 py-6">
                {navLinks.map((link) => (
                  <Link
                    key={link.label}
                    to={link.to}
                    className={`font-body text-sm tracking-wider transition-colors ${
                      location.pathname === link.to ? "text-primary" : "text-foreground/70 hover:text-primary"
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
                {isAuthenticated ? (
                  <div className="flex flex-col items-center gap-2 mt-2">
                    {isAdmin && (
                      <Link to="/admin" className="btn-outline text-xs py-2 px-4">Admin Dashboard</Link>
                    )}
                    <button onClick={logout} className="text-sm text-red-400 font-body">Logout</button>
                  </div>
                ) : (
                  <div className="flex gap-2 mt-2">
                    <button onClick={() => { setAuthModal({ open: true, tab: "login" }); setMobileOpen(false); }} className="btn-outline text-xs py-2 px-4">Sign In</button>
                    <button onClick={() => { setAuthModal({ open: true, tab: "register" }); setMobileOpen(false); }} className="btn-primary text-xs py-2 px-4">Register</button>
                  </div>
                )}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <AuthModal
        isOpen={authModal.open}
        onClose={() => setAuthModal({ ...authModal, open: false })}
        defaultTab={authModal.tab}
      />
    </>
  );
};

export default Navbar;

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, EyeOff, User, Lock, Mail, Loader2, Sparkles } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { api } from "@/lib/api";
import { useToast } from "@/components/ui/use-toast";

interface AuthModalProps {
  isOpen: boolean;
  /** When true the modal cannot be dismissed — user MUST log in or register */
  isRequired?: boolean;
  onClose: () => void;
  defaultTab?: "login" | "register";
}

const AuthModal = ({
  isOpen,
  isRequired = false,
  onClose,
  defaultTab = "login",
}: AuthModalProps) => {
  const [tab, setTab] = useState<"login" | "register">(defaultTab);
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const { toast } = useToast();

  const [loginForm, setLoginForm] = useState({ username: "", password: "" });
  const [registerForm, setRegisterForm] = useState({
    username: "",
    email: "",
    password: "",
  });

  const handleBackdropClick = () => {
    // If modal is required (not logged in), clicking outside does nothing
    if (!isRequired) onClose();
  };

const handleLogin = async (e: React.FormEvent) => {
  e.preventDefault();
  setLoading(true);
  try {
    const res = await api.login(loginForm);
    if (res.success) {
      const isAdmin = res.data.isAdmin ?? res.data.admin ?? false;
      login(res.data.token, {
        id: res.data.id,
        username: res.data.username,
        email: res.data.email,
        isAdmin: isAdmin,
      });
      toast({
        title: "Welcome back!",
        description: `Logged in as ${res.data.username}`,
      });
      onClose();
      if (isAdmin) {
        window.location.href = "/admin";
      }
    } else {
      toast({
        variant: "destructive",
        title: "Login failed",
        description: res.message,
      });
    }
  } catch {
    toast({
      variant: "destructive",
      title: "Error",
      description: "Could not reach the server. Is the backend running?",
    });
  } finally {
    setLoading(false);
  }
};

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.register(registerForm);
      if (res.success) {
        login(res.data.token, {
          id: res.data.id,
          username: res.data.username,
          email: res.data.email,
          isAdmin: false,
        });
        toast({
          title: "Account created!",
          description: "Welcome to Raahul's Atelier",
        });
        onClose();
      } else {
        toast({
          variant: "destructive",
          title: "Registration failed",
          description: res.message,
        });
      }
    } catch {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Could not reach the server. Is the backend running?",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
            onClick={handleBackdropClick}
          />

          {/* Modal card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 24 }}
            transition={{ type: "spring", stiffness: 300, damping: 28 }}
            className="relative z-10 w-full max-w-md mx-4"
          >
            <div className="bg-background border border-border rounded-2xl shadow-2xl overflow-hidden">

              {/* Top gradient header */}
              <div className="relative bg-gradient-to-br from-background via-card to-muted px-8 pt-8 pb-6">
                {/* Logo / brand mark */}
                <div className="flex items-center gap-2 mb-5">
                  <Sparkles className="w-5 h-5 text-primary" />
                  <span className="font-heading text-primary text-sm tracking-widest uppercase">
                    Raahul's Atelier
                  </span>
                </div>

                <h2 className="font-heading text-3xl text-foreground leading-tight">
                  {tab === "login" ? "Welcome back" : "Create account"}
                </h2>
                <p className="text-muted-foreground text-sm font-body mt-1">
                  {tab === "login"
                    ? "Sign in to access the full experience"
                    : "Join us to explore our premium designs"}
                </p>

                {/* Required badge */}
                {isRequired && (
                  <p className="text-xs text-primary/70 font-body mt-3 italic">
                    Please sign in or register to continue
                  </p>
                )}

                {/* Tab switcher */}
                <div className="flex mt-6 bg-muted rounded-xl p-1 gap-1">
                  {(["login", "register"] as const).map((t) => (
                    <button
                      key={t}
                      onClick={() => setTab(t)}
                      className={`flex-1 py-2.5 text-sm font-body rounded-lg transition-all duration-200 ${
                        tab === t
                          ? "bg-primary text-primary-foreground shadow-sm font-semibold"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {t === "login" ? "Sign In" : "Register"}
                    </button>
                  ))}
                </div>
              </div>

              {/* Form area */}
              <div className="px-8 pb-8 pt-5">
                <AnimatePresence mode="wait">
                  {tab === "login" ? (
                    <motion.form
                      key="login"
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 16 }}
                      transition={{ duration: 0.18 }}
                      onSubmit={handleLogin}
                      className="space-y-4"
                    >
                      {/* Username */}
                      <div className="relative">
                        <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                        <input
                          type="text"
                          placeholder="Username"
                          value={loginForm.username}
                          onChange={(e) =>
                            setLoginForm({ ...loginForm, username: e.target.value })
                          }
                          className="w-full pl-10 pr-4 py-3 bg-muted border border-border rounded-xl text-sm font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:bg-card transition-all"
                          required
                          autoFocus
                        />
                      </div>

                      {/* Password */}
                      <div className="relative">
                        <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                        <input
                          type={showPass ? "text" : "password"}
                          placeholder="Password"
                          value={loginForm.password}
                          onChange={(e) =>
                            setLoginForm({ ...loginForm, password: e.target.value })
                          }
                          className="w-full pl-10 pr-10 py-3 bg-muted border border-border rounded-xl text-sm font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:bg-card transition-all"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowPass(!showPass)}
                          className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                        >
                          {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                        </button>
                      </div>

                      <button
                        type="submit"
                        disabled={loading}
                        className="w-full btn-primary justify-center py-3 disabled:opacity-60 disabled:cursor-not-allowed mt-1"
                      >
                        {loading ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          "Sign In"
                        )}
                      </button>

                      <p className="text-center text-xs text-muted-foreground font-body pt-1">
                        Don't have an account?{" "}
                        <button
                          type="button"
                          onClick={() => setTab("register")}
                          className="text-primary hover:underline"
                        >
                          Register here
                        </button>
                      </p>
                    </motion.form>
                  ) : (
                    <motion.form
                      key="register"
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -16 }}
                      transition={{ duration: 0.18 }}
                      onSubmit={handleRegister}
                      className="space-y-4"
                    >
                      {/* Username */}
                      <div className="relative">
                        <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                        <input
                          type="text"
                          placeholder="Username (min 3 chars)"
                          value={registerForm.username}
                          onChange={(e) =>
                            setRegisterForm({ ...registerForm, username: e.target.value })
                          }
                          className="w-full pl-10 pr-4 py-3 bg-muted border border-border rounded-xl text-sm font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:bg-card transition-all"
                          required
                          minLength={3}
                          autoFocus
                        />
                      </div>

                      {/* Email */}
                      <div className="relative">
                        <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                        <input
                          type="email"
                          placeholder="Email address"
                          value={registerForm.email}
                          onChange={(e) =>
                            setRegisterForm({ ...registerForm, email: e.target.value })
                          }
                          className="w-full pl-10 pr-4 py-3 bg-muted border border-border rounded-xl text-sm font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:bg-card transition-all"
                          required
                        />
                      </div>

                      {/* Password */}
                      <div className="relative">
                        <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                        <input
                          type={showPass ? "text" : "password"}
                          placeholder="Password (min 6 chars)"
                          value={registerForm.password}
                          onChange={(e) =>
                            setRegisterForm({ ...registerForm, password: e.target.value })
                          }
                          className="w-full pl-10 pr-10 py-3 bg-muted border border-border rounded-xl text-sm font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:bg-card transition-all"
                          required
                          minLength={6}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPass(!showPass)}
                          className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                        >
                          {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                        </button>
                      </div>

                      <p className="text-xs text-muted-foreground font-body px-0.5">
                        Registered accounts have standard user access.
                        Role can be changed by an admin.
                      </p>

                      <button
                        type="submit"
                        disabled={loading}
                        className="w-full btn-primary justify-center py-3 disabled:opacity-60 disabled:cursor-not-allowed"
                      >
                        {loading ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          "Create Account"
                        )}
                      </button>

                      <p className="text-center text-xs text-muted-foreground font-body pt-1">
                        Already have an account?{" "}
                        <button
                          type="button"
                          onClick={() => setTab("login")}
                          className="text-primary hover:underline"
                        >
                          Sign in
                        </button>
                      </p>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default AuthModal;

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  LayoutDashboard, Image, Star, Package, Settings, MessageSquare,
  Users, LogOut, Plus, Pencil, Trash2, ChevronRight, Menu, X, CheckCircle,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { api } from "@/lib/api";
import { useToast } from "@/components/ui/use-toast";
import { useNavigate } from "react-router-dom";

type Section = "overview" | "portfolio" | "testimonials" | "packages" | "process" | "contacts" | "users";

const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [section, setSection] = useState<Section>("overview");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const [portfolioItems, setPortfolioItems] = useState<any[]>([]);
  const [testimonials, setTestimonials]     = useState<any[]>([]);
  const [packages, setPackages]             = useState<any[]>([]);
  const [processes, setProcesses]           = useState<any[]>([]);
  const [contacts, setContacts]             = useState<any[]>([]);
  const [users, setUsers]                   = useState<any[]>([]);
  const [loading, setLoading]               = useState(false);

  const [modal, setModal]         = useState<{ type: string; data?: any } | null>(null);
  const [formData, setFormData]   = useState<Record<string, any>>({});
  const [imageFile, setImageFile] = useState<File | null>(null);

  // ✅ Redirect non-admins safely inside useEffect (not during render)
  useEffect(() => {
    if (!user?.isAdmin) navigate("/");
  }, [user, navigate]);

  if (!user?.isAdmin) return null;

  // ─────────────────────────────────────────────────────────────────────────
  // loadData
  // Backend response shape: { success: true, message: "...", data: T }
  // fetch() returns parsed JSON directly, so r.data is the array/object ✅
  // ─────────────────────────────────────────────────────────────────────────
  const loadData = async (sec: Section) => {
    const token = user?.token;
    if (!token) { navigate("/"); return; }

    setLoading(true);
    try {
      if (sec === "portfolio") {
        const r = await api.getPortfolio();
        setPortfolioItems(r.data || []);

      } else if (sec === "testimonials") {
        const r = await api.getTestimonials();
        setTestimonials(r.data || []);

      } else if (sec === "packages") {
        const r = await api.getPackages();
        setPackages(r.data || []);

      } else if (sec === "process") {
        const r = await api.getProcess();
        setProcesses(r.data || []);

      } else if (sec === "contacts") {
        const r = await api.getContacts(token);
        setContacts(r.data || []);

      } else if (sec === "users") {
        const r = await api.getUsers(token);
        setUsers(r.data || []);

      } else if (sec === "overview") {
        const [p, t, pk, pr, c, u] = await Promise.all([
          api.getPortfolio(),
          api.getTestimonials(),
          api.getPackages(),
          api.getProcess(),
          api.getContacts(token),
          api.getUsers(token),
        ]);
        setPortfolioItems(p.data  || []);
        setTestimonials(t.data    || []);
        setPackages(pk.data       || []);
        setProcesses(pr.data      || []);
        setContacts(c.data        || []);
        setUsers(u.data           || []);
      }

    } catch (err) {
      console.error("loadData error:", err);
      toast({
        variant: "destructive",
        title: "Failed to load data",
        description: String(err),
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadData(section); }, [section]);

  // ─────────────────────────────────────────────────────────────────────────
  // handleSave
  // ─────────────────────────────────────────────────────────────────────────
  const handleSave = async () => {
    if (!modal) return;
    const token = user?.token;
    if (!token) return;

    setLoading(true);
    try {
      const { type, data } = modal;

      if (type === "portfolio") {
        const form = new FormData();
        form.append("title",       formData.title       || "");
        form.append("category",    formData.category    || "");
        form.append("location",    formData.location    || "");
        form.append("description", formData.description || "");
        if (formData.imageUrl) form.append("imageUrl", formData.imageUrl);
        if (imageFile)         form.append("imageFile", imageFile);

        if (data?.id) await api.updatePortfolio(data.id, form, token);
        else          await api.createPortfolio(form, token);

      } else if (type === "testimonial") {
        if (data?.id) await api.updateTestimonial(data.id, formData, token);
        else          await api.createTestimonial(formData, token);

      } else if (type === "package") {
        if (data?.id) await api.updatePackage(data.id, formData, token);
        else          await api.createPackage(formData, token);

      } else if (type === "process") {
        if (data?.id) await api.updateProcess(data.id, formData, token);
        else          await api.createProcess(formData, token);
      }

      toast({ title: "Saved successfully!" });
      setModal(null);
      setImageFile(null);
      loadData(section);

    } catch (err) {
      console.error("handleSave error:", err);
      toast({ variant: "destructive", title: "Save failed", description: String(err) });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (type: string, id: number) => {
    if (!confirm("Are you sure?")) return;
    const token = user?.token;
    if (!token) return;
    try {
      if (type === "portfolio")        await api.deletePortfolio(id, token);
      else if (type === "testimonial") await api.deleteTestimonial(id, token);
      else if (type === "package")     await api.deletePackage(id, token);
      else if (type === "process")     await api.deleteProcess(id, token);
      else if (type === "user")        await api.deleteUser(id, token);
      toast({ title: "Deleted" });
      loadData(section);
    } catch (err) {
      toast({ variant: "destructive", title: "Delete failed", description: String(err) });
    }
  };

  const handleMarkRead = async (id: number) => {
    const token = user?.token;
    if (!token) return;
    try {
      await api.markContactRead(id, token);
      loadData("contacts");
    } catch (err) {
      toast({ variant: "destructive", title: "Failed", description: String(err) });
    }
  };

  const handleRoleToggle = async (id: number, current: boolean) => {
    const token = user?.token;
    if (!token) return;
    try {
      await api.updateUserRole(id, !current, token);
      toast({ title: `Role updated to ${!current ? "Admin" : "User"}` });
      loadData("users");
    } catch (err) {
      toast({ variant: "destructive", title: "Role update failed", description: String(err) });
    }
  };

  const openCreate = (type: string) => { setFormData({}); setImageFile(null); setModal({ type }); };
  const openEdit   = (type: string, data: any) => { setFormData({ ...data }); setImageFile(null); setModal({ type, data }); };

  const navItems = [
    { id: "overview",     label: "Overview",        icon: LayoutDashboard },
    { id: "portfolio",    label: "Portfolio",       icon: Image },
    { id: "testimonials", label: "Testimonials",    icon: Star },
    { id: "packages",     label: "Packages",        icon: Package },
    { id: "process",      label: "Process",         icon: Settings },
    { id: "contacts",     label: "Contact Queries", icon: MessageSquare },
    { id: "users",        label: "Users",           icon: Users },
  ];

  const newContacts = contacts.filter((c) => c.status === "NEW").length;

  return (
    <div className="min-h-screen bg-background flex font-body">
      {/* Sidebar */}
      <aside className={`${sidebarOpen ? "w-64" : "w-16"} transition-all duration-300 bg-card border-r border-border flex flex-col fixed h-full z-40`}>
        <div className="p-4 border-b border-border flex items-center justify-between">
          {sidebarOpen && <span className="font-heading text-primary text-lg">Admin Panel</span>}
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-muted-foreground hover:text-primary">
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        <nav className="flex-1 p-3 space-y-1">
          {navItems.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setSection(id as Section)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${
                section === id
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              <Icon size={18} className="flex-shrink-0" />
              {sidebarOpen && <span>{label}</span>}
              {sidebarOpen && id === "contacts" && newContacts > 0 && (
                <span className="ml-auto bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {newContacts}
                </span>
              )}
            </button>
          ))}
        </nav>
        <div className="p-3 border-t border-border">
          {sidebarOpen && <p className="text-xs text-muted-foreground px-3 mb-2">{user.username}</p>}
          <button
            onClick={() => { logout(); navigate("/"); }}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-muted-foreground hover:bg-red-500/10 hover:text-red-500 transition-all"
          >
            <LogOut size={18} />
            {sidebarOpen && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className={`flex-1 ${sidebarOpen ? "ml-64" : "ml-16"} transition-all duration-300 p-6`}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>

          {/* OVERVIEW */}
          {section === "overview" && (
            <div>
              <h1 className="text-2xl font-heading text-primary mb-6">Dashboard Overview</h1>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
                {[
                  { label: "Portfolio",     count: portfolioItems.length, icon: Image,         color: "text-blue-400" },
                  { label: "Testimonials",  count: testimonials.length,   icon: Star,          color: "text-yellow-400" },
                  { label: "Packages",      count: packages.length,       icon: Package,       color: "text-green-400" },
                  { label: "Process Steps", count: processes.length,      icon: Settings,      color: "text-purple-400" },
                  { label: "Messages",      count: contacts.length,       icon: MessageSquare, color: "text-red-400" },
                  { label: "Users",         count: users.length,          icon: Users,         color: "text-primary" },
                ].map(({ label, count, icon: Icon, color }) => (
                  <div key={label} className="dark-card text-center p-4">
                    <Icon className={`${color} w-8 h-8 mx-auto mb-2`} />
                    <p className="text-2xl font-heading text-foreground">{count}</p>
                    <p className="text-xs text-muted-foreground">{label}</p>
                  </div>
                ))}
              </div>
              {newContacts > 0 && (
                <div className="dark-card p-4 border-l-4 border-primary">
                  <p className="text-primary font-heading">📬 {newContacts} new contact message{newContacts > 1 ? "s" : ""}</p>
                  <button onClick={() => setSection("contacts")} className="text-sm text-muted-foreground hover:text-primary mt-1 flex items-center gap-1">
                    View Messages <ChevronRight size={14} />
                  </button>
                </div>
              )}
            </div>
          )}

          {/* PORTFOLIO */}
          {section === "portfolio" && (
            <Section title="Portfolio" onAdd={() => openCreate("portfolio")}>
              {loading ? <Loader /> : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {portfolioItems.map((item) => (
                    <div key={item.id} className="dark-card">
                      {item.imageUrl && <img src={item.imageUrl} alt={item.title} className="w-full h-40 object-cover rounded-lg mb-3" />}
                      <p className="text-xs text-muted-foreground uppercase tracking-widest">{item.category}</p>
                      <h3 className="font-heading text-primary">{item.title}</h3>
                      <p className="text-sm text-muted-foreground">{item.location}</p>
                      <div className="flex gap-2 mt-3">
                        <button onClick={() => openEdit("portfolio", item)} className="btn-sm"><Pencil size={14} /></button>
                        <button onClick={() => handleDelete("portfolio", item.id)} className="btn-sm btn-danger"><Trash2 size={14} /></button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Section>
          )}

          {/* TESTIMONIALS */}
          {section === "testimonials" && (
            <Section title="Testimonials" onAdd={() => openCreate("testimonial")}>
              {loading ? <Loader /> : (
                <div className="grid md:grid-cols-2 gap-4">
                  {testimonials.map((t) => (
                    <div key={t.id} className="dark-card">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-heading text-primary">{t.clientName}</h3>
                          <p className="text-sm text-muted-foreground">{t.clientRole}</p>
                          <div className="flex gap-0.5 my-1">
                            {Array.from({ length: t.rating }).map((_, i) => (
                              <Star key={i} size={12} className="text-yellow-400 fill-yellow-400" />
                            ))}
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <button onClick={() => openEdit("testimonial", t)} className="btn-sm"><Pencil size={14} /></button>
                          <button onClick={() => handleDelete("testimonial", t.id)} className="btn-sm btn-danger"><Trash2 size={14} /></button>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground italic mt-2">"{t.content}"</p>
                    </div>
                  ))}
                </div>
              )}
            </Section>
          )}

          {/* PACKAGES */}
          {section === "packages" && (
            <Section title="Service Packages" onAdd={() => openCreate("package")}>
              {loading ? <Loader /> : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {packages.map((p) => (
                    <div key={p.id} className={`dark-card relative ${p.popular ? "border-primary" : ""}`}>
                      {p.popular && <span className="absolute top-3 right-3 bg-primary text-primary-foreground text-xs px-2 py-0.5 rounded-full">Popular</span>}
                      <h3 className="font-heading text-primary text-lg">{p.name}</h3>
                      <p className="text-2xl font-heading text-foreground mt-1">{p.price}</p>
                      <p className="text-sm text-muted-foreground mt-2">{p.description}</p>
                      <div className="flex gap-2 mt-3">
                        <button onClick={() => openEdit("package", p)} className="btn-sm"><Pencil size={14} /></button>
                        <button onClick={() => handleDelete("package", p.id)} className="btn-sm btn-danger"><Trash2 size={14} /></button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Section>
          )}

          {/* PROCESS */}
          {section === "process" && (
            <Section title="Our Process" onAdd={() => openCreate("process")}>
              {loading ? <Loader /> : (
                <div className="space-y-3">
                  {processes.map((p) => (
                    <div key={p.id} className="dark-card flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-heading text-lg flex-shrink-0">{p.stepNumber}</div>
                      <div className="flex-1">
                        <h3 className="font-heading text-primary">{p.title}</h3>
                        <p className="text-sm text-muted-foreground">{p.description}</p>
                      </div>
                      <div className="flex gap-2">
                        <button onClick={() => openEdit("process", p)} className="btn-sm"><Pencil size={14} /></button>
                        <button onClick={() => handleDelete("process", p.id)} className="btn-sm btn-danger"><Trash2 size={14} /></button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Section>
          )}

          {/* CONTACTS */}
          {section === "contacts" && (
            <div>
              <h1 className="text-2xl font-heading text-primary mb-6">Contact Queries</h1>
              <p className="text-sm text-muted-foreground mb-4">View-only. You can mark messages as read.</p>
              {loading ? <Loader /> : (
                <div className="space-y-3">
                  {contacts.map((c) => (
                    <div key={c.id} className={`dark-card ${c.status === "NEW" ? "border-l-4 border-primary" : ""}`}>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-1">
                            <h3 className="font-heading text-primary">{c.name}</h3>
                            <span className={`text-xs px-2 py-0.5 rounded-full ${c.status === "NEW" ? "bg-primary/20 text-primary" : "bg-muted text-muted-foreground"}`}>{c.status}</span>
                          </div>
                          <p className="text-sm text-muted-foreground">{c.email}{c.phone && ` · ${c.phone}`}</p>
                          <p className="text-sm text-foreground mt-2">{c.message}</p>
                          <p className="text-xs text-muted-foreground mt-2">{new Date(c.createdAt).toLocaleString()}</p>
                        </div>
                        {c.status === "NEW" && (
                          <button onClick={() => handleMarkRead(c.id)} className="btn-sm flex items-center gap-1">
                            <CheckCircle size={14} /> Mark Read
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                  {contacts.length === 0 && <p className="text-muted-foreground text-center py-8">No messages yet</p>}
                </div>
              )}
            </div>
          )}

          {/* USERS */}
          {section === "users" && (
            <div>
              <h1 className="text-2xl font-heading text-primary mb-6">User Management</h1>
              {loading ? <Loader /> : (
                <div className="dark-card overflow-hidden">
                  <table className="w-full text-sm">
                    <thead className="border-b border-border">
                      <tr className="text-left text-muted-foreground">
                        <th className="py-3 px-4">ID</th>
                        <th className="py-3 px-4">Username</th>
                        <th className="py-3 px-4">Email</th>
                        <th className="py-3 px-4">Password</th>
                        <th className="py-3 px-4">Role</th>
                        <th className="py-3 px-4">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map((u) => (
                        <tr key={u.id} className="border-b border-border/50 hover:bg-muted/30">
                          <td className="py-3 px-4 text-muted-foreground">{u.id}</td>
                          <td className="py-3 px-4 font-medium text-foreground">{u.username}</td>
                          <td className="py-3 px-4 text-muted-foreground">{u.email}</td>
                          <td className="py-3 px-4 text-muted-foreground text-xs">••••••••</td>
                          <td className="py-3 px-4">
                            <span className={`text-xs px-2 py-1 rounded-full ${u.isAdmin ? "bg-primary/20 text-primary" : "bg-muted text-muted-foreground"}`}>
                              {u.isAdmin ? "Admin" : "User"}
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex gap-2">
                              {u.id !== user.id ? (
                                <>
                                  <button onClick={() => handleRoleToggle(u.id, u.isAdmin)} className="btn-sm text-xs">
                                    {u.isAdmin ? "Make User" : "Make Admin"}
                                  </button>
                                  <button onClick={() => handleDelete("user", u.id)} className="btn-sm btn-danger"><Trash2 size={14} /></button>
                                </>
                              ) : (
                                <span className="text-xs text-muted-foreground">(You)</span>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </motion.div>
      </main>

      {/* Modal */}
      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/60" onClick={() => setModal(null)} />
          <div className="relative z-10 bg-background border border-border rounded-xl p-6 w-full max-w-lg mx-4 max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-heading text-primary text-xl capitalize">{modal.data ? "Edit" : "Add"} {modal.type}</h2>
              <button onClick={() => setModal(null)} className="text-muted-foreground hover:text-foreground"><X size={20} /></button>
            </div>
            <div className="space-y-3">
              {modal.type === "portfolio" && (
                <>
                  <FormInput label="Title"       value={formData.title    || ""} onChange={(v) => setFormData({ ...formData, title: v })} />
                  <FormInput label="Category"    value={formData.category || ""} onChange={(v) => setFormData({ ...formData, category: v })} />
                  <FormInput label="Location"    value={formData.location || ""} onChange={(v) => setFormData({ ...formData, location: v })} />
                  <FormInput label="Image URL"   value={formData.imageUrl || ""} onChange={(v) => setFormData({ ...formData, imageUrl: v })} />
                  <div>
                    <label className="block text-xs text-muted-foreground mb-1">Upload Image</label>
                    <input type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files?.[0] || null)}
                      className="w-full px-3 py-2 bg-muted border border-border rounded-lg text-sm" />
                  </div>
                  <FormTextarea label="Description" value={formData.description || ""} onChange={(v) => setFormData({ ...formData, description: v })} />
                </>
              )}
              {modal.type === "testimonial" && (
                <>
                  <FormInput label="Client Name" value={formData.clientName || ""} onChange={(v) => setFormData({ ...formData, clientName: v })} />
                  <FormInput label="Client Role" value={formData.clientRole || ""} onChange={(v) => setFormData({ ...formData, clientRole: v })} />
                  <FormInput label="Rating (1-5)" type="number" value={formData.rating || 5} onChange={(v) => setFormData({ ...formData, rating: parseInt(v) })} />
                  <FormTextarea label="Content" value={formData.content || ""} onChange={(v) => setFormData({ ...formData, content: v })} />
                </>
              )}
              {modal.type === "package" && (
                <>
                  <FormInput label="Package Name" value={formData.name || ""} onChange={(v) => setFormData({ ...formData, name: v })} />
                  <FormInput label="Price (e.g. ₹50,000)" value={formData.price || ""} onChange={(v) => setFormData({ ...formData, price: v })} />
                  <FormTextarea label="Description" value={formData.description || ""} onChange={(v) => setFormData({ ...formData, description: v })} />
                  <FormTextarea label="Features (comma separated)" value={formData.features || ""} onChange={(v) => setFormData({ ...formData, features: v })} />
                  <label className="flex items-center gap-2 text-sm text-foreground">
                    <input type="checkbox" checked={formData.popular || false} onChange={(e) => setFormData({ ...formData, popular: e.target.checked })} />
                    Mark as Popular
                  </label>
                </>
              )}
              {modal.type === "process" && (
                <>
                  <FormInput label="Step Number" type="number" value={formData.stepNumber || ""} onChange={(v) => setFormData({ ...formData, stepNumber: parseInt(v) })} />
                  <FormInput label="Title" value={formData.title || ""} onChange={(v) => setFormData({ ...formData, title: v })} />
                  <FormInput label="Icon (emoji or name)" value={formData.icon || ""} onChange={(v) => setFormData({ ...formData, icon: v })} />
                  <FormTextarea label="Description" value={formData.description || ""} onChange={(v) => setFormData({ ...formData, description: v })} />
                </>
              )}
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={handleSave} disabled={loading} className="btn-primary flex-1 justify-center">
                {loading ? "Saving..." : "Save"}
              </button>
              <button onClick={() => setModal(null)} className="btn-outline flex-1 justify-center">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const Section = ({ title, onAdd, children }: { title: string; onAdd: () => void; children: React.ReactNode }) => (
  <div>
    <div className="flex items-center justify-between mb-6">
      <h1 className="text-2xl font-heading text-primary">{title}</h1>
      <button onClick={onAdd} className="btn-primary text-sm py-2 px-4 flex items-center gap-2">
        <Plus size={16} /> Add New
      </button>
    </div>
    {children}
  </div>
);

const FormInput = ({ label, value, onChange, type = "text" }: { label: string; value: any; onChange: (v: string) => void; type?: string }) => (
  <div>
    <label className="block text-xs text-muted-foreground mb-1">{label}</label>
    <input type={type} value={value} onChange={(e) => onChange(e.target.value)}
      className="w-full px-3 py-2 bg-muted border border-border rounded-lg text-sm text-foreground focus:outline-none focus:border-primary" />
  </div>
);

const FormTextarea = ({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) => (
  <div>
    <label className="block text-xs text-muted-foreground mb-1">{label}</label>
    <textarea value={value} onChange={(e) => onChange(e.target.value)} rows={3}
      className="w-full px-3 py-2 bg-muted border border-border rounded-lg text-sm text-foreground focus:outline-none focus:border-primary resize-none" />
  </div>
);

const Loader = () => (
  <div className="flex justify-center py-12">
    <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
  </div>
);

export default AdminDashboard;

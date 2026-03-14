import { useState, useEffect, useRef } from "react";
import { Save, ChevronLeft, Upload, Image as ImageIcon, X, Link as LinkIcon, Star, PenTool, Layout, CreditCard } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { EarningApp } from "@/data/blogData";
import { useData } from "@/context/DataContext";
import { toast } from "sonner";

interface AppEditorProps {
  app?: EarningApp;
  onSave: (app: EarningApp) => void;
  onCancel: () => void;
}

export function AppEditor({ app, onSave, onCancel }: AppEditorProps) {
  const { categories } = useData();
  const [formData, setFormData] = useState<Partial<EarningApp>>({
    name: "",
    description: "",
    rating: 4.5,
    earnings: "",
    icon: "💰",
    link: "",
    category: categories[0]?.name || "earning-apps",
    thumbnail: "",
    paymentMethods: [],
  });
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const paymentRef = useRef<HTMLInputElement>(null);
  const [searchParams] = useSearchParams();

  useEffect(() => {
    if (searchParams.get("action") === "add-payment") {
      paymentRef.current?.focus();
    }
  }, [searchParams]);

  useEffect(() => {
    if (app) {
      setFormData(app);
    }
  }, [app]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        toast.error("Image too large. Max 2MB.");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, thumbnail: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const removeThumbnail = () => {
    setFormData({ ...formData, thumbnail: "" });
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...formData,
      id: app?.id || "a" + Math.random().toString(36).substr(2, 9),
    } as EarningApp);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between border-b pb-6">
        <div className="flex flex-col gap-1">
          <button onClick={onCancel} className="flex items-center gap-2 text-xs font-bold text-muted-foreground hover:text-primary transition-colors uppercase tracking-widest mb-2">
            <ChevronLeft className="h-3 w-3" /> Back to Dashboard
          </button>
          <h1 className="font-display text-3xl font-black tracking-tight flex items-center gap-3">
             <div className="p-2 bg-primary/10 rounded-xl">
               <PenTool className="h-6 w-6 text-primary" />
             </div>
             {app ? "Modify App Instance" : "Create New App Entry"}
          </h1>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-20">
        <div className="lg:col-span-2 space-y-6">
          {/* Main Details */}
          <div className="bg-card/60 backdrop-blur-sm border border-border/50 rounded-2xl p-6 shadow-sm space-y-6">
            <div className="flex items-center gap-2 mb-2">
              <Layout className="h-4 w-4 text-primary" />
              <h3 className="text-[11px] font-black text-muted-foreground uppercase tracking-[0.2em]">Core Identity</h3>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[11px] font-bold text-foreground/70 uppercase px-1">App Name</label>
                <input
                  required
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-5 py-3 rounded-xl border border-border/50 bg-background/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/50 transition-all font-medium"
                  placeholder="e.g. Honeygain Premium"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[11px] font-bold text-foreground/70 uppercase px-1">Primary Category</label>
                <select
                  required
                  value={formData.category}
                  onChange={e => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-5 py-3 rounded-xl border border-border/50 bg-background/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/50 transition-all font-medium appearance-none"
                >
                  <option value="" disabled>Select a category</option>
                  {categories.map(c => (
                    <option key={c.slug} value={c.name}>{c.name}</option>
                  ))}
                  <option value="Passive">Passive Income</option>
                  <option value="Social">Social Earning</option>
                  <option value="Crypto Rewards">Crypto Rewards</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[11px] font-bold text-foreground/70 uppercase px-1">Value Proposition (Description)</label>
              <textarea
                required
                rows={4}
                value={formData.description}
                onChange={e => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-5 py-3 rounded-xl border border-border/50 bg-background/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/50 transition-all font-medium resize-none"
                placeholder="Explain why users should join this app. Highlight key benefits."
              />
            </div>
          </div>

          {/* Earnings & Links */}
          <div className="bg-card/60 backdrop-blur-sm border border-border/50 rounded-2xl p-6 shadow-sm space-y-6">
            <div className="flex items-center gap-2 mb-2">
              <Star className="h-4 w-4 text-primary" />
              <h3 className="text-[11px] font-black text-muted-foreground uppercase tracking-[0.2em]">Economics & Connectivity</h3>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <label className="text-[11px] font-bold text-foreground/70 uppercase px-1">Trust Rating</label>
                <div className="relative">
                  <Star className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-warning opacity-50" />
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    max="5"
                    value={formData.rating}
                    onChange={e => setFormData({ ...formData, rating: parseFloat(e.target.value) })}
                    className="w-full pl-10 pr-5 py-3 rounded-xl border border-border/50 bg-background/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/50 transition-all font-bold"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[11px] font-bold text-foreground/70 uppercase px-1">Visual Icon (Emoji)</label>
                <input
                  value={formData.icon}
                  onChange={e => setFormData({ ...formData, icon: e.target.value })}
                  className="w-full px-5 py-3 rounded-xl border border-border/50 bg-background/50 text-center text-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/50 transition-all"
                  placeholder="💰"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[11px] font-bold text-foreground/70 uppercase px-1">Earning Promise</label>
                <input
                  required
                  value={formData.earnings}
                  onChange={e => setFormData({ ...formData, earnings: e.target.value })}
                  className="w-full px-5 py-3 rounded-xl border border-border/50 bg-background/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/50 transition-all font-bold text-primary"
                  placeholder="e.g. $15+/week"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[11px] font-bold text-foreground/70 uppercase px-1">Official Link / Referral</label>
              <div className="relative">
                <LinkIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground opacity-50" />
                <input
                  required
                  type="url"
                  value={formData.link}
                  onChange={e => setFormData({ ...formData, link: e.target.value })}
                  className="w-full pl-10 pr-5 py-3 rounded-xl border border-border/50 bg-background/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/50 transition-all font-medium"
                  placeholder="https://..."
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 mb-2">
                <CreditCard className="h-3 w-3 text-primary" />
                <label className="text-[11px] font-bold text-foreground/70 uppercase px-1">Payment Network Integration</label>
              </div>
              <input
                ref={paymentRef}
                value={formData.paymentMethods?.join(", ") || ""}
                onChange={e => setFormData({ ...formData, paymentMethods: e.target.value.split(",").map(s => s.trim()).filter(Boolean) })}
                className="w-full px-5 py-3 rounded-xl border border-border/50 bg-background/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/50 transition-all font-medium"
                placeholder="Separate methods with commas (e.g. USDT, Tele Birr, Binance)"
              />
              <p className="text-[10px] text-muted-foreground px-1 italic">Common: USDT, Tele Birr, Safaricom, Binance, PayPal</p>
            </div>
          </div>
        </div>

        {/* Sidebar Controls */}
        <div className="space-y-6">
          {/* Image Sidebar */}
          <div className="bg-card/60 backdrop-blur-sm border border-border/50 rounded-2xl p-6 shadow-sm space-y-6 sticky top-24">
            <div className="flex items-center gap-2">
              <ImageIcon className="h-4 w-4 text-primary" />
              <h3 className="text-[11px] font-black text-muted-foreground uppercase tracking-[0.2em]">Visual Asset</h3>
            </div>
            
            <div className="relative aspect-square rounded-2xl border-2 border-dashed border-border/50 bg-muted/20 overflow-hidden flex flex-col items-center justify-center gap-4 group cursor-pointer hover:border-primary/30 transition-all" onClick={() => fileInputRef.current?.click()}>
              {formData.thumbnail ? (
                <>
                  <img 
                    src={formData.thumbnail} 
                    alt="Preview" 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-[10px] font-bold text-white uppercase tracking-widest bg-black/20 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">Change Image</span>
                  </div>
                  <button 
                    type="button"
                    onClick={(e) => { e.stopPropagation(); removeThumbnail(); }}
                    className="absolute top-3 right-3 p-2 bg-destructive/90 text-destructive-foreground rounded-xl hover:scale-110 transition-transform shadow-xl"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </>
              ) : (
                <div className="text-center p-6 flex flex-col items-center gap-3">
                  <div className="h-12 w-12 rounded-full bg-primary/5 flex items-center justify-center">
                    <Upload className="h-6 w-6 text-primary/40" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-xs font-bold text-foreground/70">Upload Product Shot</span>
                    <span className="text-[9px] text-muted-foreground uppercase tracking-tight">JPG or PNG (Max 2MB)</span>
                  </div>
                </div>
              )}
              <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                accept="image/*"
                onChange={handleFileUpload} 
              />
            </div>

            <div className="space-y-4 pt-4 border-t">
              <div className="flex flex-col gap-3">
                <button 
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 py-4 bg-primary text-primary-foreground rounded-2xl text-sm font-black shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all"
                >
                  <Save className="h-4 w-4" /> {app ? "Save Changes" : "Publish App"}
                </button>
                <button 
                  type="button"
                  onClick={onCancel}
                  className="w-full py-4 bg-muted/50 text-muted-foreground rounded-2xl text-sm font-bold hover:bg-muted transition-all"
                >
                  Discard Entry
                </button>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}

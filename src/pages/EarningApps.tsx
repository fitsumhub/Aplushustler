import { useState, useMemo } from "react";
import { Search, Filter, Rocket, Sparkles, TrendingUp } from "lucide-react";
import { useData } from "@/context/DataContext";
import AppCard from "@/components/AppCard";
import SEO from "@/components/SEO";

export default function EarningApps() {
  const { apps } = useData();
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  // Derive unique categories from data to ensure accuracy
  const categories = useMemo(() => {
    const cats = new Set(apps.map((app) => app.category));
    return ["All", ...Array.from(cats).sort()];
  }, [apps]);

  const filtered = apps.filter((app) => {
    const matchSearch =
      app.name.toLowerCase().includes(search.toLowerCase()) ||
      app.description.toLowerCase().includes(search.toLowerCase());
    const matchCat = activeCategory === "All" || app.category === activeCategory;
    return matchSearch && matchCat;
  });

  const aPlusApps = filtered.filter((app) => app.id.startsWith("a"));
  const otherApps = filtered.filter((app) => !app.id.startsWith("a"));

  return (
    <>
      <SEO
        title="Best Earning Apps in Ethiopia 2026 — A Plus Hustler"
        description="Discover the top earning apps for Ethiopians. Make money online with these tested and trusted apps that pay real money."
        keywords="earning apps Ethiopia, make money online Ethiopia, best earning apps 2026"
      />

      <div className="bg-secondary/10 min-h-screen">
        {/* Hero Section */}
        <div className="relative overflow-hidden hero-gradient py-28 px-4 text-surface-dark-foreground">
          <div className="absolute inset-0 bg-grid opacity-10" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-surface-dark/40" />
          <div className="scanner-line opacity-10" />
          
          {/* Animated Background Blobs */}
          <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-primary/20 rounded-full blur-[100px] animate-blob" />
          <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-cyan-500/20 rounded-full blur-[100px] animate-blob [animation-delay:3s]" />
          
          <div className="container relative z-10 text-center">
            <div className="cyber-badge-outline mb-10">
              <Sparkles className="h-4 w-4 text-cyan-400" /> 100% Verified Platforms
            </div>
            <h1 className="font-display text-5xl md:text-8xl font-black mb-6 tracking-tight leading-[1.05] text-glow">
              Premium <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-400">Earning</span> Hub
            </h1>
            <p className="max-w-2xl mx-auto text-lg md:text-xl opacity-70 leading-relaxed">
              We've curated the most reliable apps for Ethiopians to earn USD and ETB. 
              Our team manually verifies every platform before listing.
            </p>
          </div>
        </div>

        <div className="container py-12 px-4 max-w-7xl mx-auto">
          {/* Controls Section */}
          <div className="flex flex-col gap-8 mb-16">
            {/* Search */}
            <div className="relative max-w-3xl mx-auto w-full group">
              <div className="absolute inset-0 bg-primary/20 rounded-[2rem] blur-2xl opacity-0 group-focus-within:opacity-100 transition-opacity"></div>
              <div className="relative flex items-center glass-card p-2 rounded-[2.5rem] border-white/10 shadow-3xl focus-within:border-primary/50 transition-all">
                <div className="pl-6 pr-4">
                  <Search className="h-6 w-6 text-primary/40 group-focus-within:text-primary transition-colors" />
                </div>
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="What are you looking to earn? (e.g. USDT, Crypto...)"
                  className="w-full bg-transparent border-none focus:ring-0 text-lg py-5 placeholder:text-muted-foreground/40 font-medium"
                />
                <button className="hidden sm:block px-8 py-4 bg-primary text-white rounded-[1.75rem] font-black text-xs tracking-widest hover:scale-[1.02] active:scale-95 transition-all shadow-2xl shadow-primary/20 shimmer-primary">
                  SEARCH HUB
                </button>
              </div>
            </div>

            {/* Category Filter */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 justify-center text-muted-foreground/60">
                <Filter className="h-3 w-3" />
                <span className="text-[10px] font-bold tracking-widest uppercase">Filter by Category</span>
              </div>
              <div className="flex gap-2 flex-wrap justify-center max-w-4xl mx-auto">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all duration-300 border ${
                      activeCategory === cat
                        ? "bg-primary text-primary-foreground border-primary shadow-lg shadow-primary/20 scale-105"
                        : "bg-card/50 hover:bg-card text-muted-foreground border-border/50 hover:border-primary/30"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* A+ Recommended Section */}
          {aPlusApps.length > 0 && (
            <section className="mb-20 animate-in fade-in slide-in-from-bottom-6 duration-700">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-2xl bg-primary/10 flex items-center justify-center">
                    <TrendingUp className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h2 className="font-display text-2xl font-bold tracking-tight">Top Tier Recommendations</h2>
                    <p className="text-xs text-muted-foreground font-medium">Higher earning potential & faster payouts</p>
                  </div>
                </div>
                <div className="hidden sm:flex h-px flex-1 bg-gradient-to-r from-border/0 via-border to-border/0 mx-8 opacity-50" />
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {aPlusApps.map((app) => (
                  <AppCard key={app.id} app={app} />
                ))}
              </div>
            </section>
          )}

          {/* Other Apps Section */}
          {otherApps.length > 0 && (
            <section className="animate-in fade-in slide-in-from-bottom-8 duration-1000">
              {aPlusApps.length > 0 && (
                <div className="flex items-center gap-4 mb-8">
                  <div className="h-10 w-10 rounded-2xl bg-secondary flex items-center justify-center">
                    <Rocket className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <div>
                    <h2 className="font-display text-2xl font-bold tracking-tight">Alternative Platforms</h2>
                    <p className="text-xs text-muted-foreground font-medium">Stable side earners for daily use</p>
                  </div>
                  <div className="hidden sm:flex h-px flex-1 bg-gradient-to-r from-border/0 via-border to-border/0 ml-8 opacity-50" />
                </div>
              )}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {otherApps.map((app) => (
                  <AppCard key={app.id} app={app} />
                ))}
              </div>
            </section>
          )}

          {filtered.length === 0 && (
            <div className="text-center py-32 bg-card/40 backdrop-blur-sm border border-dashed border-border rounded-3xl animate-in zoom-in-95 duration-500">
              <Search className="h-12 w-12 text-muted-foreground/30 mx-auto mb-4" />
              <p className="text-xl font-bold text-foreground mb-2">No apps found matching your criteria</p>
              <p className="text-muted-foreground max-w-sm mx-auto mb-8">Try adjusting your filters or search terms.</p>
              <button 
                onClick={() => {setSearch(""); setActiveCategory("All");}} 
                className="text-primary font-bold hover:underline"
              >
                Clear All Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

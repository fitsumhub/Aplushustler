import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { Menu, X, TrendingUp, ChevronDown, Youtube, Send, Search, Sun, Moon } from "lucide-react";
import { blogPosts, earningApps } from "@/data/blogData";
import { useData } from "@/context/DataContext";

export default function Layout({ children }: { children: React.ReactNode }) {
  const { categories } = useData();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">(
    () => (localStorage.getItem("theme") as "light" | "dark") || "dark"
  );
  const location = useLocation();
  const navigate = useNavigate();

  // Build nav items from API categories
  // Build nav items from standard sections and API categories
  const standardNavItems = [
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: "Earning Apps", path: "/earning-apps" },
    { name: "Online Jobs", path: "/online-jobs" },
    { name: "Internet Tips", path: "/internet-tips" },
    { name: "Crypto Guides", path: "/crypto-guides" },
  ];

  // Only add dynamic categories that aren't already in our standard items
  const standardPaths = standardNavItems.map(item => item.path);
  const dynamicNavItems = categories
    .filter(cat => !standardPaths.includes(`/${cat.slug}`))
    .map(cat => ({ name: cat.name, path: `/${cat.slug}` }));

  const navItems = [
    ...standardNavItems,
    ...dynamicNavItems,
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?query=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery("");
      setMobileOpen(false);
    }
  };

  const searchResults = searchQuery.trim()
    ? [
      ...blogPosts.map((p) => ({ title: p.title, type: "Article", link: `/blog/${p.slug}` })),
      ...earningApps.map((a) => ({ title: a.name, type: "App", link: `/earning-apps` })),
    ]
      .filter((r) => r.title.toLowerCase().includes(searchQuery.toLowerCase()))
      .slice(0, 5)
    : [];

  useEffect(() => {
    localStorage.setItem("theme", theme);
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  useEffect(() => {
    // Load AdSense script if ID is present in settings
    const savedSettings = localStorage.getItem("admin_settings");
    if (savedSettings) {
      try {
        const { adsenseId } = JSON.parse(savedSettings);
        if (adsenseId && !document.getElementById("adsense-script")) {
          const script = document.createElement("script");
          script.id = "adsense-script";
          script.async = true;
          script.crossOrigin = "anonymous";
          script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseId}`;
          document.head.appendChild(script);
        }
      } catch (e) {
        console.error("Failed to load AdSense configuration");
      }
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top bar */}
      <div className="hero-gradient text-surface-dark-foreground text-xs py-1.5 text-center font-medium tracking-wide">
        🇪🇹 Helping Ethiopians earn online — one hustle at a time
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b">
        <div className="container flex items-center justify-between h-14">
          <Link to="/" className="flex items-center gap-2 font-display font-bold text-xl">
            <img src="/logo.png" alt="A Plus Hustler Logo" className="h-10 w-10 object-contain rounded-full shadow-sm" />
            <span className="hidden xl:inline-block">A Plus Hustler</span>
          </Link>

          {/* Search bar Desktop */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-xs mx-4 relative">
            <div className="relative w-full z-50">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search guides..."
                value={searchQuery}
                onFocus={() => setShowDropdown(true)}
                onBlur={() => setTimeout(() => setShowDropdown(false), 200)}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-16 py-1.5 bg-muted/50 border-none rounded-lg text-xs focus:ring-1 focus:ring-primary/30 transition-all"
              />
              <button
                type="submit"
                className="absolute right-1 top-1/2 -translate-y-1/2 px-2 py-1 bg-primary text-primary-foreground text-[10px] font-bold rounded-md hover:opacity-90 transition-opacity"
              >
                SEARCH
              </button>
            </div>
            {showDropdown && searchResults.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-background border rounded-lg shadow-lg overflow-hidden z-[60] flex flex-col">
                {searchResults.map((res, i) => (
                  <Link
                    key={i}
                    to={res.link}
                    className="px-4 py-2 text-sm hover:bg-muted font-medium flex justify-between items-center"
                    onClick={() => {
                      setSearchQuery('');
                      setShowDropdown(false);
                    }}
                  >
                    <span className="truncate mr-2">{res.title}</span>
                    <span className="text-[10px] text-muted-foreground bg-muted px-2 py-0.5 rounded-full">{res.type}</span>
                  </Link>
                ))}
              </div>
            )}
          </form>

          {/* Desktop nav & Theme */}
          <div className="hidden lg:flex items-center gap-1">
            <nav className="flex items-center gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${location.pathname === item.path
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                    }`}
                >
                  {item.name}
                </Link>
              ))}
            </nav>
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="ml-2 p-2 rounded-md hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>

          {/* Mobile toggle */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2 rounded-md hover:bg-muted"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 rounded-md hover:bg-muted"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile nav */}
        {mobileOpen && (
          <nav className="lg:hidden border-t bg-background p-4 flex flex-col gap-2">
            <form onSubmit={handleSearch} className="relative mb-4 flex flex-col gap-2 relative z-50">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Search everything..."
                    value={searchQuery}
                    onFocus={() => setShowDropdown(true)}
                    onBlur={() => setTimeout(() => setShowDropdown(false), 200)}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-muted border-none rounded-xl text-sm focus:ring-2 focus:ring-primary/20"
                  />
                </div>
                <button type="submit" className="px-4 bg-primary text-primary-foreground rounded-xl text-sm font-bold">
                  Search
                </button>
              </div>

              {showDropdown && searchResults.length > 0 && (
                <div className="absolute top-[52px] w-full bg-background border rounded-lg shadow-lg overflow-hidden flex flex-col">
                  {searchResults.map((res, i) => (
                    <Link
                      key={i}
                      to={res.link}
                      className="px-4 py-3 text-sm hover:bg-muted font-medium flex justify-between items-center border-b last:border-0"
                      onClick={() => {
                        setSearchQuery('');
                        setShowDropdown(false);
                        setMobileOpen(false);
                      }}
                    >
                      <span className="truncate mr-2">{res.title}</span>
                      <span className="text-[10px] text-muted-foreground bg-muted/50 px-2 py-0.5 rounded-full">{res.type}</span>
                    </Link>
                  ))}
                </div>
              )}
            </form>
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileOpen(false)}
                className={`block px-4 py-3 text-sm font-medium rounded-lg ${location.pathname === item.path
                  ? "text-primary bg-primary/5 shadow-sm"
                  : "text-muted-foreground hover:bg-muted"
                  }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>
        )}
      </header>

      {/* Main */}
      <main className="flex-1 page-fade-in relative">
        {children}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-8 right-8 z-[100] h-12 w-12 rounded-full glass-card flex items-center justify-center text-primary border-primary/20 hover:scale-110 active:scale-95 transition-all shadow-xl group"
          aria-label="Back to top"
        >
          <ChevronDown className="h-6 w-6 rotate-180 group-hover:-translate-y-1 transition-transform" />
        </button>
      </main>

      {/* Footer */}
      <footer className="hero-gradient text-surface-dark-foreground">
        <div className="container py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 font-display font-bold text-lg mb-3">
                <img src="/logo.png" alt="A Plus Hustler Logo" className="h-8 w-8 object-contain rounded-full" />
                A Plus Hustler
              </div>
              <p className="text-sm opacity-70 mb-5">
                Helping people in Ethiopia learn how to make money online through guides, apps, and tips.
              </p>
              <div className="flex items-center gap-3">
                <a
                  href="https://www.youtube.com/@aplushustler1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-white/10 rounded-lg hover:bg-white/20 hover:text-primary transition-all group"
                  title="YouTube"
                >
                  <Youtube className="h-5 w-5 group-hover:scale-110 transition-transform" />
                </a>
                <a
                  href="https://t.me/aplushustler"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-white/10 rounded-lg hover:bg-white/20 hover:text-primary transition-all group"
                  title="Telegram"
                >
                  <Send className="h-4 w-4 group-hover:rotate-12 transition-transform" />
                </a>
              </div>
            </div>
            <div>
              <h4 className="font-display font-semibold mb-3">Categories</h4>
              <div className="flex flex-col gap-2 text-sm opacity-70">
                <Link to="/earning-apps" className="hover:opacity-100 transition-opacity">Earning Apps</Link>
                <Link to="/online-jobs" className="hover:opacity-100 transition-opacity">Online Jobs</Link>
                <Link to="/internet-tips" className="hover:opacity-100 transition-opacity">Internet Tips</Link>
                <Link to="/crypto-guides" className="hover:opacity-100 transition-opacity">Crypto Guides</Link>
              </div>
            </div>
            <div>
              <h4 className="font-display font-semibold mb-3">Pages</h4>
              <div className="flex flex-col gap-2 text-sm opacity-70">
                <Link to="/about" className="hover:opacity-100 transition-opacity">About Us</Link>
                <Link to="/contact" className="hover:opacity-100 transition-opacity">Contact</Link>
                <Link to="/privacy" className="hover:opacity-100 transition-opacity">Privacy Policy</Link>
                <Link to="/terms" className="hover:opacity-100 transition-opacity">Terms of Service</Link>
                <Link to="/disclaimer" className="hover:opacity-100 transition-opacity">Disclaimer</Link>
              </div>
            </div>
            <div>
              <h4 className="font-display font-semibold mb-3">Newsletter</h4>
              <p className="text-sm opacity-70 mb-3">Get the latest hustle tips delivered to your inbox.</p>
              <form onSubmit={(e) => {
                e.preventDefault();
                const email = (e.currentTarget.elements.namedItem("email") as HTMLInputElement).value;
                if (email) {
                  import("sonner").then(({ toast }) => toast.success("Subscribed successfully!"));
                  e.currentTarget.reset();
                }
              }} className="flex gap-2">
                <input
                  name="email"
                  type="email"
                  placeholder="Your email"
                  required
                  className="flex-1 px-3 py-2 rounded-md text-sm bg-background/10 border border-surface-dark-foreground/20 placeholder:text-surface-dark-foreground/40 text-surface-dark-foreground"
                />
                <button type="submit" className="px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm font-medium hover:opacity-90 transition-opacity">
                  Join
                </button>
              </form>
            </div>
          </div>
          <div className="border-t border-surface-dark-foreground/10 mt-8 pt-6 text-center text-xs opacity-50">
            © {new Date().getFullYear()} A Plus Hustler. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Search, Clock, User } from "lucide-react";
import { useData } from "@/context/DataContext";
import SEO from "@/components/SEO";

export default function Blog() {
  const { posts, categories } = useData();
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [activeCategory, setActiveCategory] = useState("all");

  useEffect(() => {
    const query = searchParams.get("search");
    if (query !== null) {
      setSearch(query);
    }
  }, [searchParams]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearch(value);
    if (value) {
      setSearchParams({ search: value }, { replace: true });
    } else {
      setSearchParams({}, { replace: true });
    }
  };

  const filtered = posts.filter((post) => {
    const matchSearch =
      post.title.toLowerCase().includes(search.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(search.toLowerCase());
    const matchCat = activeCategory === "all" || post.category === activeCategory;
    return matchSearch && matchCat;
  });

  return (
    <>
      <SEO
        title="Blog — A Plus Hustler"
        description="Read the latest guides on earning money online, online jobs, crypto, and internet tips for Ethiopians."
        keywords="blog, earn online Ethiopia, internet tips, crypto guide Ethiopia"
      />

      <div className="relative overflow-hidden bg-background border-b border-border/40 py-20 mb-12">
        <div className="absolute inset-0 bg-grid opacity-5" />
        <div className="container relative z-10 text-center">
          <h1 className="font-display text-5xl md:text-6xl font-black mb-4 tracking-tight">
            Latest <span className="text-primary text-glow">Guides</span> & Tips
          </h1>
          <p className="text-muted-foreground max-w-xl mx-auto text-lg opacity-80">
            Practical knowledge for the modern Ethiopian digital hustler.
          </p>
        </div>
      </div>

      <div className="container px-4">

        {/* Search */}
        <div className="relative max-w-lg mx-auto mb-8 flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              value={search}
              onChange={handleSearchChange}
              placeholder="Search posts..."
              className="w-full pl-10 pr-4 py-3 border rounded-xl glass-card text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all shadow-sm hover:shadow-md"
            />
          </div>
          <button 
            className="px-6 py-3 bg-primary text-primary-foreground rounded-xl text-sm font-bold hover:opacity-90 transition-opacity shadow-sm shimmer-primary"
          >
            Search
          </button>
        </div>

        {/* Category Filters */}
        <div className="flex gap-2 flex-wrap justify-center mb-10">
          <button
            onClick={() => setActiveCategory("all")}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
              activeCategory === "all"
                ? "bg-primary text-primary-foreground"
                : "bg-muted hover:bg-muted/80 text-muted-foreground"
            }`}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat.slug}
              onClick={() => setActiveCategory(cat.slug)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                activeCategory === cat.slug
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted hover:bg-muted/80 text-muted-foreground"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-20 text-muted-foreground animate-in fade-in duration-500">
            <p className="text-lg font-medium opacity-60">No guides found in this category.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((post) => (
              <Link
                key={post.id}
                to={`/blog/${post.slug}`}
                className="group relative flex flex-col glass-card rounded-[2.5rem] overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-2 border-white/5"
              >
                {/* Image Container with CTR Badges */}
                <div className="relative aspect-[16/10] overflow-hidden">
                  {post.featuredImage && (
                    <div className="w-full h-full relative">
                      <img
                        src={String(post.featuredImage)}
                        alt={post.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      {/* Gradient Overlay for Text Readability */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      
                      {/* Nano Banana Style Clickable Text */}
                      {post.thumbnailText && (
                        <div className="absolute inset-0 flex items-center justify-center p-6 text-center pointer-events-none">
                          <span className="text-2xl md:text-3xl font-black text-white leading-tight tracking-tighter drop-shadow-[0_4px_12px_rgba(0,0,0,0.9)] transform -rotate-[3deg] uppercase scale-100 group-hover:scale-110 transition-transform duration-500">
                            {post.thumbnailText}
                          </span>
                        </div>
                      )}
                    </div>
                  )}
                  
                  {/* Floating Click-Driving Badges */}
                  <div className="absolute top-4 left-4 flex flex-col gap-2">
                    <span className="backdrop-blur-md bg-white/20 dark:bg-black/40 border border-white/20 text-white text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full shadow-lg">
                      {post.category.replace("-", " ")}
                    </span>
                  </div>

                  {/* Read Time Overlay */}
                  <div className="absolute bottom-4 left-4 flex items-center gap-1.5 backdrop-blur-md bg-black/40 text-white/90 px-3 py-1.5 rounded-full text-[10px] font-bold opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                    <Clock className="h-3.5 w-3.5 text-primary" /> {post.readTime}
                  </div>
                </div>

                {/* Content Body */}
                <div className="p-8 flex flex-col flex-1">
                  <div className="flex items-center gap-3 mb-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60">
                    <span className="flex items-center gap-1.5">
                      <User className="h-3 w-3 text-primary" /> {post.author}
                    </span>
                    <span className="h-1 w-1 rounded-full bg-border"></span>
                    <span>March 2026</span>
                  </div>

                  <h2 className="font-display font-bold text-xl mb-4 leading-tight group-hover:text-primary transition-colors line-clamp-2">
                    {post.title}
                  </h2>
                  
                  <p className="text-sm text-muted-foreground line-clamp-3 mb-6 flex-1 leading-relaxed">
                    {post.excerpt}
                  </p>

                  <div className="pt-6 border-t border-border/50 flex items-center justify-between">
                    <span className="text-xs font-black uppercase tracking-widest text-primary group-hover:translate-x-1 transition-transform inline-flex items-center gap-2">
                      Read Guide <span className="text-lg">→</span>
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

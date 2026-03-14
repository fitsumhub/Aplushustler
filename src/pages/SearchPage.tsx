import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Search, Clock, User, ArrowRight, Smartphone, Briefcase, Wifi, Bitcoin } from "lucide-react";
import { useData } from "@/context/DataContext";
import SEO from "@/components/SEO";
import AppCard from "@/components/AppCard";

export default function SearchPage() {
  const { posts, apps } = useData();
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get("query") || "");
  const query = searchParams.get("query") || "";

  useEffect(() => {
    const q = searchParams.get("query");
    if (q !== null) {
      setSearch(q);
    }
  }, [searchParams]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (search.trim()) {
      setSearchParams({ query: search.trim() });
    }
  };

  const filteredPosts = posts.filter((post) =>
    post.title.toLowerCase().includes(query.toLowerCase()) ||
    post.excerpt.toLowerCase().includes(query.toLowerCase()) ||
    post.content.toLowerCase().includes(query.toLowerCase())
  );

  const filteredApps = apps.filter((app) =>
    app.name.toLowerCase().includes(query.toLowerCase()) ||
    app.description.toLowerCase().includes(query.toLowerCase()) ||
    app.category.toLowerCase().includes(query.toLowerCase())
  );

  const totalResults = filteredPosts.length + filteredApps.length;

  return (
    <>
      <SEO
        title={query ? `Search results for "${query}" — A Plus Hustler` : "Search — A Plus Hustler"}
        description="Search for earning apps, online jobs, and guides on A Plus Hustler."
      />

      <div className="container py-12 px-4">
        {/* Search Header */}
        <div className="max-w-2xl mx-auto text-center mb-12">
          <h1 className="font-display text-4xl font-black mb-6">Search Results</h1>
          <form onSubmit={handleSearch} className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search everything..."
                className="w-full pl-12 pr-4 py-4 border-2 border-primary/20 rounded-2xl bg-background text-lg focus:outline-none focus:border-primary transition-all shadow-sm"
              />
            </div>
            <button
              type="submit"
              className="px-8 py-4 bg-primary text-primary-foreground rounded-2xl font-bold hover:shadow-lg transition-all"
            >
              Search
            </button>
          </form>
          {query && (
            <p className="mt-4 text-muted-foreground">
              Found {totalResults} {totalResults === 1 ? "result" : "results"} for "{query}"
            </p>
          )}
        </div>

        {!query ? (
          <div className="text-center py-20">
            <Search className="h-16 w-16 mx-auto mb-4 text-muted-foreground opacity-20" />
            <p className="text-xl text-muted-foreground">Enter a keyword to search our guides and apps.</p>
          </div>
        ) : totalResults === 0 ? (
          <div className="text-center py-20">
            <p className="text-xl text-muted-foreground mb-6">No results found for "{query}".</p>
            <div className="flex justify-center gap-4">
              <Link to="/blog" className="text-primary font-bold hover:underline">Browse Blog</Link>
              <Link to="/earning-apps" className="text-primary font-bold hover:underline">View Apps</Link>
            </div>
          </div>
        ) : (
          <div className="space-y-16">
            {/* App Results */}
            {filteredApps.length > 0 && (
              <section>
                <h2 className="font-display text-2xl font-bold mb-8 flex items-center gap-2">
                  <Smartphone className="h-6 w-6 text-primary" /> Earning Apps ({filteredApps.length})
                </h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredApps.map((app) => (
                    <AppCard key={app.id} app={app} />
                  ))}
                </div>
              </section>
            )}

            {/* Post Results */}
            {filteredPosts.length > 0 && (
              <section>
                <h2 className="font-display text-2xl font-bold mb-8 flex items-center gap-2">
                  <Briefcase className="h-6 w-6 text-primary" /> Guides & Articles ({filteredPosts.length})
                </h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredPosts.map((post) => (
                    <Link
                      key={post.id}
                      to={`/blog/${post.slug}`}
                      className="group bg-card border rounded-xl overflow-hidden hover:shadow-lg transition-all card-hover"
                    >
                      {post.featuredImage && (
                        <div className="aspect-video overflow-hidden bg-muted">
                          <img
                            src={String(post.featuredImage)}
                            alt={post.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                      )}
                      <div className="p-5">
                        <span className="text-xs font-bold uppercase tracking-wider text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                          {post.category.replace("-", " ")}
                        </span>
                        <h3 className="font-display font-bold text-lg mt-3 mb-2 group-hover:text-primary transition-colors line-clamp-2">
                          {post.title}
                        </h3>
                        <p className="text-sm text-muted-foreground line-clamp-3 mb-4">{post.excerpt}</p>
                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <div className="flex items-center gap-2">
                            <User className="h-3 w-3" /> {post.author}
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="h-3 w-3" /> {post.readTime}
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
      </div>
    </>
  );
}

import { useState } from "react";
import { Link } from "react-router-dom";
import { useData } from "@/context/DataContext";
import { Clock, User, ArrowRight, Search as SearchIcon } from "lucide-react";
import SEO from "@/components/SEO";

interface CategoryPageProps {
  category: string;
  title: string;
  description: string;
}

export default function CategoryPage({ category, title, description }: CategoryPageProps) {
  const { posts } = useData();
  const [search, setSearch] = useState("");
  
  const categoryPosts = posts.filter((p) => p.category === category);
  
  const filtered = categoryPosts.filter((post) => {
    const matchSearch =
      post.title.toLowerCase().includes(search.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(search.toLowerCase());
    return matchSearch;
  });

  return (
    <>
      <SEO
        title={`${title} — A Plus Hustler`}
        description={description}
        keywords={`${title.toLowerCase()}, Ethiopia, earn online`}
      />

      <div className="container py-12 px-4">
        <div className="text-center mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-primary bg-primary/10 px-3 py-1 rounded-full">
            Category
          </span>
          <h1 className="font-display text-4xl font-black mt-3 mb-3">{title}</h1>
          <p className="text-muted-foreground max-w-xl mx-auto">{description}</p>
        </div>

        {/* Search */}
        <div className="relative max-w-lg mx-auto mb-10 flex gap-2">
          <div className="relative flex-1">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={`Search in ${title}...`}
              className="w-full pl-10 pr-4 py-3 border rounded-xl bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all shadow-sm hover:shadow-md"
            />
          </div>
          <button 
            className="px-6 py-3 bg-primary text-primary-foreground rounded-xl text-sm font-bold hover:opacity-90 transition-opacity shadow-sm"
          >
            Search
          </button>
        </div>

        {categoryPosts.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-muted-foreground text-lg mb-4">No posts in this category yet.</p>
            <Link to="/blog" className="text-primary hover:underline flex items-center gap-1 justify-center">
              Browse all posts <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 text-muted-foreground">
            <p className="text-lg">No posts found matching your search.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((post) => (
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
                  <h2 className="font-display font-bold text-lg mb-2 group-hover:text-primary transition-colors line-clamp-2">
                    {post.title}
                  </h2>
                  <p className="text-sm text-muted-foreground line-clamp-3 mb-4">{post.excerpt}</p>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <User className="h-3 w-3" /> {post.author}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" /> {post.readTime}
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

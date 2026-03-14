import { PlusCircle, Edit, Trash2, Search, Filter } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import { BlogPost } from "@/data/blogData";

import { useDebounce } from "@/hooks/use-debounce";

interface PostsManagerProps {
  posts: BlogPost[];
  onDelete: (id: string) => void;
  onEdit: (post: BlogPost) => void;
}

export function PostsManager({ posts, onDelete, onEdit }: PostsManagerProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const debouncedSearch = useDebounce(searchQuery, 500);
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredPosts = posts.filter(post => {
    const matchesSearch = 
      post.title.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(debouncedSearch.toLowerCase());
    
    if (activeFilter === "all") return matchesSearch;
    return matchesSearch && post.category === activeFilter;
  });

  const uniqueCategories = Array.from(new Set(posts.map(p => p.category)));

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold">Manage Posts</h1>
          <p className="text-sm text-muted-foreground">You have {posts.length} published articles.</p>
        </div>
        <Link to="/admin/posts/new" className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium flex items-center justify-center gap-2 hover:opacity-90 transition-opacity whitespace-nowrap">
          <PlusCircle className="h-4 w-4" /> New Post
        </Link>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input 
            placeholder="Search posts..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-lg border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>
        <div className="flex gap-2">
          <select 
            value={activeFilter}
            onChange={(e) => setActiveFilter(e.target.value)}
            className="px-4 py-2 border rounded-lg text-sm font-medium bg-card hover:bg-muted transition-colors focus:outline-none"
          >
            <option value="all">All Categories</option>
            {uniqueCategories.map(cat => (
              <option key={cat} value={cat} className="capitalize">{cat.replace("-", " ")}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="bg-card rounded-xl border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted">
              <tr>
                <th className="text-left p-3 font-medium">Title</th>
                <th className="text-left p-3 font-medium hidden sm:table-cell">Category</th>
                <th className="text-left p-3 font-medium hidden md:table-cell">Date</th>
                <th className="text-left p-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredPosts.length > 0 ? (
                filteredPosts.map((post) => (
                  <tr key={post.id} className="border-t hover:bg-muted/50 transition-colors">
                    <td className="p-3">
                      <div className="font-medium line-clamp-1">{post.title}</div>
                      <div className="text-xs text-muted-foreground sm:hidden capitalize">{post.category.replace("-", " ")}</div>
                    </td>
                    <td className="p-3 text-muted-foreground hidden sm:table-cell capitalize">{post.category.replace("-", " ")}</td>
                    <td className="p-3 text-muted-foreground hidden md:table-cell">{post.date}</td>
                    <td className="p-3">
                      <div className="flex gap-2">
                        <button 
                          onClick={() => onEdit(post)}
                          className="p-1.5 bg-muted rounded hover:bg-primary/10 hover:text-primary transition-colors"
                          title="Edit"
                        >
                          <Edit className="h-4 w-4" />
                        </button>
                        <button 
                          onClick={() => {
                            if (confirm("Are you sure you want to delete this post?")) {
                              onDelete(post.id);
                            }
                          }}
                          className="p-1.5 bg-muted rounded hover:bg-destructive/10 hover:text-destructive transition-colors"
                          title="Delete"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="p-8 text-center text-muted-foreground">
                    No posts found matching your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

import { PlusCircle, Edit2, Trash2, LayoutGrid, Search } from "lucide-react";
import { useState } from "react";
import { Category, BlogPost } from "@/data/blogData";

import { useDebounce } from "@/hooks/use-debounce";

interface CategoryManagerProps {
  categories: Category[];
  onDelete: (slug: string) => void;
  onEdit: (category: Category) => void;
  onAdd: () => void;
  posts: BlogPost[]; // To count posts per category
}

export function CategoryManager({ categories, onDelete, onEdit, onAdd, posts }: CategoryManagerProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const debouncedSearch = useDebounce(searchQuery, 500);

  const getPostCount = (slug: string) => {
    return posts.filter(p => p.category === slug).length;
  };

  const filteredCategories = categories.filter(cat => 
    cat.name.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
    cat.description.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
    cat.slug.toLowerCase().includes(debouncedSearch.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold">Content Categories</h1>
          <p className="text-sm text-muted-foreground">Manage the main navigation categories for your hub.</p>
        </div>
        <button 
          onClick={onAdd}
          className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium flex items-center justify-center gap-2 hover:opacity-90 transition-opacity whitespace-nowrap"
        >
          <PlusCircle className="h-4 w-4" /> New Category
        </button>
      </div>

      <div className="flex items-center gap-2 px-4 py-2 bg-card border rounded-lg max-w-md focus-within:ring-2 focus-within:ring-primary/20 transition-all">
        <Search className="h-4 w-4 text-muted-foreground" />
        <input 
          type="text" 
          placeholder="Search categories..." 
          className="flex-1 bg-transparent border-none outline-none text-sm"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredCategories.map((cat) => (
          <div key={cat.slug} className="bg-card border rounded-xl p-5 hover:border-primary/30 transition-colors">
            <div className="flex items-start justify-between mb-4">
              <div className="p-2 bg-primary/10 rounded-lg text-primary">
                <LayoutGrid className="h-5 w-5" />
              </div>
              <div className="flex gap-1">
                <button 
                  onClick={() => onEdit(cat)}
                  className="p-1 hover:text-primary transition-colors"
                >
                  <Edit2 className="h-4 w-4" />
                </button>
                <button 
                  onClick={() => {
                    if (window.confirm(`Are you sure you want to delete the category "${cat.name}"?`)) {
                      onDelete(cat.slug);
                    }
                  }}
                  className="p-1 hover:text-destructive transition-colors"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
            <h3 className="font-display font-bold text-lg mb-1">{cat.name}</h3>
            <p className="text-xs text-muted-foreground mb-4 line-clamp-2">{cat.description}</p>
            <div className="flex items-center justify-between pt-4 border-t">
              <span className="text-[10px] font-mono text-muted-foreground">/{cat.slug}</span>
              <span className="text-xs font-medium px-2 py-0.5 bg-muted rounded-full">
                {getPostCount(cat.slug)} Posts
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

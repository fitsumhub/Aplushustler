import { useState, useEffect } from "react";
import { X, Save } from "lucide-react";
import { Category } from "@/data/blogData";

interface CategoryEditorProps {
  category?: Category;
  onSave: (category: Category) => void;
  onCancel: () => void;
}

export function CategoryEditor({ category, onSave, onCancel }: CategoryEditorProps) {
  const [formData, setFormData] = useState<Category>({
    name: "",
    slug: "",
    description: "",
  });

  useEffect(() => {
    if (category) {
      setFormData(category);
    }
  }, [category]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.slug) return;
    onSave(formData);
  };

  const generateSlug = (name: string) => {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  };

  const handleNameChange = (name: string) => {
    const slug = generateSlug(name);
    setFormData({ ...formData, name, slug: category ? formData.slug : slug });
  };

  return (
    <div className="bg-card border rounded-xl overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-300">
      <div className="p-6 border-b flex items-center justify-between">
        <div>
          <h2 className="font-display text-xl font-bold">{category ? "Edit Category" : "New Category"}</h2>
          <p className="text-sm text-muted-foreground">Define how this category appears across the site.</p>
        </div>
        <button onClick={onCancel} className="p-2 hover:bg-muted rounded-full transition-colors">
          <X className="h-5 w-5" />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-6">
        <div className="grid gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium">Category Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => handleNameChange(e.target.value)}
              placeholder="e.g. Earning Apps"
              className="w-full px-4 py-2 bg-background border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">URL Slug</label>
            <div className="flex items-center">
              <span className="px-3 py-2 bg-muted border border-r-0 rounded-l-lg text-xs text-muted-foreground font-mono">/category/</span>
              <input
                type="text"
                value={formData.slug}
                onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                placeholder="earning-apps"
                className="flex-1 px-4 py-2 bg-background border rounded-r-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all font-mono text-sm"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Briefly describe what goes into this category..."
              rows={3}
              className="w-full px-4 py-2 bg-background border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all resize-none"
              required
            />
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 pt-4 border-t">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 text-sm font-medium hover:bg-muted rounded-lg transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-6 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium flex items-center gap-2 hover:opacity-90 transition-opacity"
          >
            <Save className="h-4 w-4" /> {category ? "Update Category" : "Create Category"}
          </button>
        </div>
      </form>
    </div>
  );
}

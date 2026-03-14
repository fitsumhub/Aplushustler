import { useState, useEffect } from "react";
import { Save, ChevronLeft, Image as ImageIcon, X } from "lucide-react";
import { BlogPost } from "@/data/blogData";
import { useData } from "@/context/DataContext";

interface PostEditorProps {
  post?: BlogPost;
  onSave: (post: BlogPost) => void;
  onCancel: () => void;
}

export function PostEditor({ post, onSave, onCancel }: PostEditorProps) {
  const { categories } = useData();
  const [formData, setFormData] = useState<Partial<BlogPost>>({
    title: "",
    excerpt: "",
    content: "",
    category: categories[0]?.slug || "earning-apps",
    author: "A Plus Hustler",
    tags: [],
    date: new Date().toISOString().split('T')[0],
    readTime: "5 min read",
    featuredImage: ""
  });

  useEffect(() => {
    if (post) {
      setFormData(post);
    }
  }, [post]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...formData,
      id: post?.id || Math.random().toString(36).substr(2, 9),
      slug: formData.title?.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '') || "",
    } as BlogPost);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <button onClick={onCancel} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
          <ChevronLeft className="h-4 w-4" /> Back to list
        </button>
        <h1 className="font-display text-2xl font-bold">{post ? "Edit Post" : "Create New Post"}</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-card border rounded-xl p-6 space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Title</label>
              <input
                required
                value={formData.title}
                onChange={e => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                placeholder="The Ultimate Guide to..."
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Category</label>
              <select
                value={formData.category}
                onChange={e => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
              >
                {categories.map(c => (
                  <option key={c.slug} value={c.slug}>{c.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Excerpt (Meta Description)</label>
            <textarea
              required
              rows={2}
              value={formData.excerpt}
              onChange={e => setFormData({ ...formData, excerpt: e.target.value })}
              className="w-full px-4 py-2 rounded-lg border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
              placeholder="A brief summary for search results..."
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Content (Markdown supported)</label>
            <textarea
              required
              rows={15}
              value={formData.content}
              onChange={e => setFormData({ ...formData, content: e.target.value })}
              className="w-full px-4 py-2 rounded-lg border bg-background text-sm font-mono focus:outline-none focus:ring-2 focus:ring-primary/20"
              placeholder="Write your amazing post here... 
Use ![alt text](url) for images
Use [link text](url) for links
Use **bold text** for emphasis
Use ## for Headers"
            />
          </div>
        </div>

        <div className="bg-card border rounded-xl p-6 space-y-4">
          <h3 className="font-display font-bold text-lg">Settings & Media</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Featured Image URL</label>
                <div className="flex gap-2">
                  <input
                    id="featured-image-url"
                    value={String(formData.featuredImage)}
                    onChange={e => setFormData({ ...formData, featuredImage: e.target.value })}
                    className="flex-1 px-4 py-2 rounded-lg border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                    placeholder="https://images.unsplash.com/..."
                  />
                  <input
                    type="file"
                    id="post-image-upload"
                    className="hidden"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onloadend = () => {
                          setFormData({ ...formData, featuredImage: reader.result as string });
                        };
                        reader.readAsDataURL(file);
                      }
                    }}
                  />
                  <button 
                    type="button" 
                    onClick={() => document.getElementById('post-image-upload')?.click()}
                    className="p-2 border rounded-lg hover:bg-muted transition-colors"
                    title="Upload image"
                  >
                    <ImageIcon className="h-5 w-5" />
                  </button>
                </div>
              </div>
              
              {formData.featuredImage && (
                <div className="relative aspect-video rounded-xl border overflow-hidden bg-muted/30">
                  <img src={String(formData.featuredImage)} alt="Preview" className="w-full h-full object-cover" />
                  <button 
                    type="button"
                    onClick={() => setFormData({ ...formData, featuredImage: "" })}
                    className="absolute top-2 right-2 p-1.5 bg-destructive text-destructive-foreground rounded-full hover:opacity-90 shadow-lg"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Author Name</label>
              <input
                value={formData.author}
                onChange={e => setFormData({ ...formData, author: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-3">
          <button 
            type="button"
            onClick={onCancel}
            className="px-6 py-2 border rounded-lg text-sm font-medium hover:bg-muted transition-colors"
          >
            Cancel
          </button>
          <button 
            type="submit"
            className="px-6 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium flex items-center gap-2 hover:opacity-90 transition-opacity"
          >
            <Save className="h-4 w-4" /> {post ? "Update Post" : "Publish Post"}
          </button>
        </div>
      </form>
    </div>
  );
}

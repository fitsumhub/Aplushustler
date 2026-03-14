import { useState } from "react";
import { Routes, Route, Navigate, useNavigate, useLocation, useSearchParams } from "react-router-dom";
import { Menu } from "lucide-react";
import { toast } from "sonner";

import { AdminSidebar } from "@/components/admin/Sidebar";
import { DashboardOverview } from "@/components/admin/DashboardOverview";
import { PostsManager } from "@/components/admin/PostsManager";
import { PostEditor } from "@/components/admin/PostEditor";
import { AppsManager } from "@/components/admin/AppsManager";
import { AppEditor } from "@/components/admin/AppEditor";
import { CategoryManager } from "@/components/admin/CategoryManager";
import { CategoryEditor } from "@/components/admin/CategoryEditor";
import { AnalyticsDetailed } from "@/components/admin/AnalyticsDetailed";
import { SettingsManager } from "@/components/admin/SettingsManager";

import { useData } from "@/context/DataContext";
import type { BlogPost, EarningApp, Category } from "@/data/blogData";

// ─── Posts Section ──────────────────────────────────────────────────
function PostsSection() {
  const { posts, addPost, updatePost, deletePost } = useData();
  const [editing, setEditing] = useState<BlogPost | null>(null);
  const navigate = useNavigate();
  const location = useLocation();
  
  const isNew = location.pathname.endsWith("/new");

  const handleSave = async (post: BlogPost) => {
    let success = false;
    if (isNew) {
      success = await addPost(post);
      if (success) navigate("/admin/posts");
    } else {
      success = await updatePost(post);
    }
    if (success) setEditing(null);
  };

  const handleDelete = (id: string) => {
    deletePost(id);
  };

  if (isNew || editing) {
    return (
      <PostEditor
        post={editing || undefined}
        onSave={handleSave}
        onCancel={() => {
          if (isNew) navigate("/admin/posts");
          else setEditing(null);
        }}
      />
    );
  }

  return (
    <PostsManager
      posts={posts}
      onDelete={handleDelete}
      onEdit={(post) => setEditing(post)}
    />
  );
}

// ─── Apps Section ────────────────────────────────────────────────────
function AppsSection() {
  const { apps, addApp, updateApp, deleteApp } = useData();
  const [searchParams, setSearchParams] = useSearchParams();
  const [editing, setEditing] = useState<EarningApp | null | "new">(
    searchParams.get("new") === "true" || searchParams.get("action") === "add-payment" ? "new" : null
  );

  const handleSave = async (app: EarningApp) => {
    let success = false;
    if (editing === "new") {
      success = await addApp(app);
    } else {
      success = await updateApp(app);
    }
    if (success) setEditing(null);
  };

  const handleDelete = (id: string) => {
    deleteApp(id);
  };

  if (editing === "new" || (editing && typeof editing === "object")) {
    return (
      <AppEditor
        app={editing === "new" ? undefined : editing}
        onSave={handleSave}
        onCancel={() => {
          setEditing(null);
          setSearchParams({});
        }}
      />
    );
  }

  return (
    <AppsManager
      apps={apps}
      onDelete={handleDelete}
      onEdit={(app) => setEditing(app)}
      onAdd={() => {
        setEditing("new");
        setSearchParams({ new: "true" });
      }}
    />
  );
}

// ─── Categories Section ───────────────────────────────────────────────
function CategoriesSection() {
  const { categories, posts, addCategory, updateCategory, deleteCategory } = useData();
  const [searchParams, setSearchParams] = useSearchParams();
  const [editing, setEditing] = useState<Category | null | "new">(
    searchParams.get("new") === "true" ? "new" : null
  );

  const handleSave = async (cat: Category) => {
    let success = false;
    if (editing === "new") {
      success = await addCategory(cat);
    } else {
      success = await updateCategory(cat);
    }
    if (success) setEditing(null);
  };

  const handleDelete = (slug: string) => {
    deleteCategory(slug);
  };

  return (
    <div className="space-y-6">
      {(editing === "new" || (editing && typeof editing === "object")) && (
        <CategoryEditor
          category={editing === "new" ? undefined : editing}
          onSave={handleSave}
          onCancel={() => {
            setEditing(null);
            setSearchParams({});
          }}
        />
      )}
      <CategoryManager
        categories={categories}
        posts={posts}
        onDelete={handleDelete}
        onEdit={(cat) => setEditing(cat)}
        onAdd={() => {
          setEditing("new");
          setSearchParams({ new: "true" });
        }}
      />
    </div>
  );
}

// ─── Main Dashboard ───────────────────────────────────────────────────
export default function AdminDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-secondary/30 flex">
      <AdminSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="h-16 border-b bg-card/50 backdrop-blur-md flex items-center justify-between px-6 sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button
              id="admin-menu-toggle"
              onClick={() => setSidebarOpen(true)}
              className="p-2 rounded-xl hover:bg-muted lg:hidden transition-colors"
              aria-label="Open sidebar"
            >
              <Menu className="h-5 w-5" />
            </button>
            <h2 className="font-display font-bold text-lg hidden sm:block">A Plus Hustler Control</h2>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">
              FH
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-6 lg:p-10 overflow-auto">
          <div className="max-w-7xl mx-auto">
            <Routes>
              <Route index element={<DashboardOverview />} />
              <Route path="posts" element={<PostsSection />} />
              <Route path="posts/new" element={<PostsSection />} />
              <Route path="apps" element={<AppsSection />} />
              <Route path="categories" element={<CategoriesSection />} />
              <Route path="analytics" element={<AnalyticsDetailed />} />
              <Route path="settings" element={<SettingsManager />} />
              <Route path="*" element={<Navigate to="/admin" replace />} />
            </Routes>
          </div>
        </main>
      </div>
    </div>
  );
}

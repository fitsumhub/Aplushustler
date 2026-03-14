import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard, FileText, PlusCircle, BarChart3, Settings, LogOut,
  TrendingUp, Smartphone, Layers, X
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { toast } from "sonner";

const navItems = [
  { name: "Dashboard", path: "/admin", icon: LayoutDashboard },
  { name: "All Posts", path: "/admin/posts", icon: FileText, subPaths: ["/admin/posts/new"] },
  { name: "Earning Apps", path: "/admin/apps", icon: Smartphone },
  { name: "Categories", path: "/admin/categories", icon: Layers },
  { name: "Analytics", path: "/admin/analytics", icon: BarChart3 },
  { name: "Settings", path: "/admin/settings", icon: Settings },
];

export function AdminSidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    toast.success("Security session terminated.");
    navigate("/");
  };

  const isActive = (item: typeof navItems[0]) => {
    if (location.pathname === item.path) return true;
    if (item.subPaths?.some(path => location.pathname.startsWith(path))) return true;
    return false;
  };

  return (
    <>
      <div 
        className={`fixed inset-0 bg-background/60 backdrop-blur-sm z-40 transition-opacity lg:hidden ${open ? "opacity-100" : "opacity-0 pointer-events-none"}`} 
        onClick={onClose} 
      />
      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-card/80 backdrop-blur-md border-r flex flex-col transition-all duration-300 lg:translate-x-0 ${open ? "translate-x-0 shadow-2xl" : "-translate-x-full"}`}>
        <div className="p-6 border-b flex items-center justify-between bg-background/40">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="h-9 w-9 rounded-xl bg-primary flex items-center justify-center text-primary-foreground font-display font-bold shadow-lg shadow-primary/20 group-hover:scale-105 transition-transform">
              A+
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-sm leading-tight">Admin Portal</span>
              <span className="text-[10px] text-muted-foreground uppercase tracking-widest font-medium">Ethiopia Earner</span>
            </div>
          </Link>
          <button onClick={onClose} className="lg:hidden p-1.5 hover:bg-muted rounded-full transition-colors"><X className="h-5 w-5" /></button>
        </div>
        
        <div className="px-4 py-2 mt-4">
          <p className="text-[11px] font-bold text-muted-foreground/60 uppercase tracking-widest px-3 mb-2">Main Menu</p>
          <nav className="space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all group ${
                  isActive(item)
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                    : "text-muted-foreground hover:text-foreground hover:bg-primary/5"
                }`}
              >
                <item.icon className={`h-4.5 w-4.5 transition-transform group-hover:scale-110 ${isActive(item) ? "text-primary-foreground" : "text-muted-foreground/70 group-hover:text-primary"}`} />
                {item.name}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-auto p-4 border-t bg-background/40">
          <div className="bg-muted/30 rounded-2xl p-4 mb-4 border border-border/50">
            <p className="text-xs font-semibold text-foreground">A Plus Hustler</p>
            <p className="text-[10px] text-muted-foreground truncate">administrator@fitsumhub.com</p>
          </div>
          <button 
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-destructive hover:bg-destructive/10 transition-all border border-transparent hover:border-destructive/20"
          >
            <LogOut className="h-4 w-4" /> Sign Out
          </button>
        </div>
      </aside>
    </>
  );
}

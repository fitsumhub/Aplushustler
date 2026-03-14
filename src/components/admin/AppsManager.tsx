import { PlusCircle, Edit, Trash2, Search, ExternalLink, Star, Smartphone, Tag, Wallet } from "lucide-react";
import { useState } from "react";
import { EarningApp } from "@/data/blogData";

import { useDebounce } from "@/hooks/use-debounce";

interface AppsManagerProps {
  apps: EarningApp[];
  onDelete: (id: string) => void;
  onEdit: (app: EarningApp) => void;
  onAdd: () => void;
}

export function AppsManager({ apps, onDelete, onEdit, onAdd }: AppsManagerProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const debouncedSearch = useDebounce(searchQuery, 500);

  const filteredApps = apps.filter(app => 
    app.name.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
    app.description.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
    app.category.toLowerCase().includes(debouncedSearch.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 bg-card/40 backdrop-blur-md p-6 rounded-3xl border border-border/50">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center">
             <Smartphone className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-black tracking-tight">Earning Ecosystem</h1>
            <p className="text-xs text-muted-foreground font-medium uppercase tracking-widest">Managing {apps.length} Verified Platforms</p>
          </div>
        </div>
        <button 
          onClick={onAdd}
          className="px-6 py-3 bg-primary text-primary-foreground rounded-2xl text-sm font-black flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-95 transition-all shadow-xl shadow-primary/20 whitespace-nowrap"
        >
          <PlusCircle className="h-4 w-4" /> Register New App
        </button>
      </div>

      <div className="relative max-w-md group">
        <div className="absolute inset-0 bg-primary/5 rounded-2xl blur-lg opacity-0 group-focus-within:opacity-100 transition-opacity"></div>
        <div className="relative flex items-center bg-card/60 backdrop-blur-sm border border-border/50 rounded-2xl overflow-hidden focus-within:border-primary/50 transition-all">
          <Search className="ml-4 h-4 w-4 text-muted-foreground" />
          <input 
            placeholder="Search app directory..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-3 pr-4 py-3 bg-transparent text-sm focus:outline-none placeholder:text-muted-foreground/50 font-medium"
          />
        </div>
      </div>

      <div className="bg-card/40 backdrop-blur-md rounded-3xl border border-border/50 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border/30">
                <th className="text-left p-4 font-black text-[10px] uppercase tracking-widest text-muted-foreground/70">Application Details</th>
                <th className="text-left p-4 font-black text-[10px] uppercase tracking-widest text-muted-foreground/70 hidden sm:table-cell">Categorization</th>
                <th className="text-left p-4 font-black text-[10px] uppercase tracking-widest text-muted-foreground/70 hidden md:table-cell">Reputation</th>
                <th className="text-left p-4 font-black text-[10px] uppercase tracking-widest text-muted-foreground/70 hidden lg:table-cell">Earning Yield</th>
                <th className="text-right p-4 font-black text-[10px] uppercase tracking-widest text-muted-foreground/70">Management</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/20">
              {filteredApps.length > 0 ? (
                filteredApps.map((app) => (
                  <tr key={app.id} className="group hover:bg-primary/[0.02] transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-muted/30 border border-border/50 flex items-center justify-center text-2xl shadow-inner group-hover:scale-110 transition-transform">
                          {app.thumbnail ? (
                            <img src={app.thumbnail} className="w-full h-full object-cover rounded-xl" alt="" />
                          ) : (
                            app.icon
                          )}
                        </div>
                        <div className="flex flex-col">
                          <span className="font-bold text-base leading-none mb-1 group-hover:text-primary transition-colors">{app.name}</span>
                          <span className="text-[10px] text-muted-foreground line-clamp-1 max-w-[200px]">{app.description}</span>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 hidden sm:table-cell">
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-secondary text-secondary-foreground text-[10px] font-bold">
                        <Tag className="h-3 w-3 opacity-50" />
                        {app.category}
                      </div>
                    </td>
                    <td className="p-4 hidden md:table-cell">
                      <div className="flex items-center gap-1.5">
                        <div className="flex items-center gap-0.5">
                          {[...Array(5)].map((_, i) => (
                             <Star key={i} className={`h-2.5 w-2.5 ${i < Math.floor(app.rating) ? "fill-warning text-warning" : "text-muted opacity-30"}`} />
                          ))}
                        </div>
                        <span className="text-xs font-black">{app.rating}</span>
                      </div>
                    </td>
                    <td className="p-4 hidden lg:table-cell">
                       <div className="inline-flex items-center gap-1.5 text-primary">
                          <Wallet className="h-3 w-3 opacity-70" />
                          <span className="font-black text-xs">{app.earnings}</span>
                       </div>
                    </td>
                    <td className="p-4">
                      <div className="flex gap-2 justify-end">
                        <a 
                          href={app.link} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="p-2.5 bg-muted/50 rounded-xl hover:bg-primary/10 hover:text-primary transition-all active:scale-90 border border-transparent hover:border-primary/20"
                          title="Open Destination"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </a>
                        <button 
                          onClick={() => onEdit(app)}
                          className="p-2.5 bg-muted/50 rounded-xl hover:bg-primary/10 hover:text-primary transition-all active:scale-90 border border-transparent hover:border-primary/20"
                          title="Modify Entry"
                        >
                          <Edit className="h-4 w-4" />
                        </button>
                        <button 
                          onClick={() => {
                            if (confirm("Delete " + app.name + "? This action is permanent.")) {
                              onDelete(app.id);
                            }
                          }}
                          className="p-2.5 bg-muted/50 rounded-xl hover:bg-destructive/10 hover:text-destructive transition-all active:scale-90 border border-transparent hover:border-destructive/20"
                          title="Revoke App"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="p-20 text-center">
                    <div className="flex flex-col items-center gap-4 animate-pulse">
                      <Search className="h-12 w-12 text-muted-foreground/20" />
                      <p className="text-sm font-bold text-muted-foreground italic truncate max-w-[200px]">
                         Nothing matched "{searchQuery}"
                      </p>
                    </div>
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

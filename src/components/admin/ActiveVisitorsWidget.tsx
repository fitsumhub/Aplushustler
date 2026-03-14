import { useState, useEffect } from "react";
import { Activity, Globe } from "lucide-react";

export function ActiveVisitorsWidget() {
  const [activeUsers, setActiveUsers] = useState(12);
  const [activePages, setActivePages] = useState<{path: string, count: number}[]>([
    { path: "/", count: 5 },
    { path: "/earning-apps", count: 4 },
    { path: "/blog", count: 2 },
    { path: "/crypto-guides", count: 1 },
  ]);

  // Simulate real-time fluctuations
  useEffect(() => {
    const interval = setInterval(() => {
      const change = Math.floor(Math.random() * 5) - 2; // -2 to +2
      
      setActiveUsers(current => {
        const newValue = Math.max(3, current + change);
        const paths = ["/", "/earning-apps", "/blog", "/crypto-guides", "/internet-tips", "/about"];
        const numPathsToShow = Math.floor(Math.random() * 3) + 3; // 3 to 5 paths
        
        let remaining = newValue;
        const newPages = [];
        
        for (let i = 0; i < numPathsToShow - 1; i++) {
          const count = Math.max(1, Math.floor(remaining * (Math.random() * 0.4 + 0.1)));
          newPages.push({ path: paths[i], count });
          remaining -= count;
        }
        newPages.push({ path: paths[numPathsToShow - 1], count: Math.max(1, remaining) });
        
        setActivePages(newPages.sort((a, b) => b.count - a.count));
        
        return newValue;
      });
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-card/60 backdrop-blur-sm border border-border/50 rounded-2xl overflow-hidden flex flex-col h-full shadow-sm hover:shadow-lg transition-all duration-300">
      <div className="p-4 border-b border-border/40 flex justify-between items-center bg-background/40">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-emerald-500/10 rounded-lg">
            <Activity className="h-4 w-4 text-emerald-500" />
          </div>
          <h3 className="font-display font-bold text-sm">Real-time Presence</h3>
        </div>
        <div className="flex items-center gap-2 bg-emerald-500/10 px-2 py-1 rounded-full outline outline-1 outline-emerald-500/20">
          <div className="h-1.5 w-1.5 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.6)]"></div>
          <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-tighter">Live Now</span>
        </div>
      </div>
      
      <div className="p-6 flex-1 flex flex-col">
        <div className="flex flex-col items-center justify-center py-4 relative group">
          <div className="absolute inset-0 bg-primary/5 rounded-full scale-0 group-hover:scale-100 transition-transform duration-700 opacity-50 blur-2xl"></div>
          <p className="text-muted-foreground text-[11px] font-bold uppercase tracking-widest mb-1">Active Users</p>
          <div className="text-6xl font-bold text-primary font-display tracking-tighter drop-shadow-sm transition-all hover:scale-110 duration-500">{activeUsers}</div>
          <div className="flex items-center gap-1.5 mt-2 text-muted-foreground/60">
            <Globe className="h-3 w-3" />
            <span className="text-[10px] font-medium tracking-wide">Global Traffic</span>
          </div>
        </div>
        
        <div className="mt-8">
          <div className="flex items-center justify-between mb-4">
            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Page Distribution</p>
          </div>
          <div className="space-y-4">
            {activePages.map((page) => (
              <div key={page.path} className="group">
                <div className="flex justify-between items-baseline mb-1.5">
                  <span className="text-xs font-semibold text-foreground/80 truncate group-hover:text-primary transition-colors">{page.path}</span>
                  <span className="text-xs font-bold text-primary">{page.count}</span>
                </div>
                <div className="w-full bg-muted/50 h-1.5 rounded-full overflow-hidden border border-border/20">
                  <div 
                    className="bg-primary h-full rounded-full transition-all duration-1000 ease-out relative overflow-hidden" 
                    style={{ width: `${(page.count / activeUsers) * 100}%` }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] animate-[shimmer_2s_infinite]"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

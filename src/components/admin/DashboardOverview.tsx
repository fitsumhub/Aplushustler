import { useNavigate } from "react-router-dom";
import { Eye, Users, FileText, Smartphone } from "lucide-react";
import { StatCard } from "./StatCard";
import { useData } from "@/context/DataContext";
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar
} from 'recharts';
import { ActiveVisitorsWidget } from "./ActiveVisitorsWidget";
import { Plus, CreditCard, LayoutGrid } from "lucide-react";

const quickActions = [
  { 
    label: "New Blog Post", 
    icon: FileText, 
    path: "/admin/posts/new",
    color: "bg-blue-500/10 text-blue-500" 
  },
  { 
    label: "Register App", 
    icon: Smartphone, 
    path: "/admin/apps?new=true",
    color: "bg-emerald-500/10 text-emerald-500" 
  },
  { 
    label: "Add Payment Method", 
    icon: CreditCard, 
    path: "/admin/apps?action=add-payment",
    color: "bg-purple-500/10 text-purple-500" 
  },
  { 
    label: "Add Category", 
    icon: LayoutGrid, 
    path: "/admin/categories?new=true",
    color: "bg-orange-500/10 text-orange-500" 
  },
];

const chartData = [
  { name: 'Mon', views: 400, visitors: 240 },
  { name: 'Tue', views: 300, visitors: 139 },
  { name: 'Wed', views: 200, visitors: 980 },
  { name: 'Thu', views: 278, visitors: 390 },
  { name: 'Fri', views: 189, visitors: 480 },
  { name: 'Sat', views: 239, visitors: 380 },
  { name: 'Sun', views: 349, visitors: 430 },
];

export function DashboardOverview() {
  const navigate = useNavigate();
  const { posts, apps } = useData();

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="font-display text-3xl font-bold tracking-tight">System Overview</h1>
            <p className="text-muted-foreground text-sm">Welcome back. Here's what's happening today.</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">Server Live</span>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            icon={Eye}
            label="Page Views"
            value="12,459"
            change="+14.2%"
            onClick={() => navigate("/admin/analytics")}
          />
          <StatCard
            icon={Users}
            label="Visitors"
            value="3,842"
            change="+8.1%"
            onClick={() => navigate("/admin/analytics")}
          />
          <StatCard
            icon={FileText}
            label="Total Posts"
            value={posts.length}
            change={`+${posts.length > 5 ? 2 : 0} this week`}
            onClick={() => navigate("/admin/posts")}
          />
          <StatCard
            icon={Smartphone}
            label="Earner Apps"
            value={apps.length}
            change={`+${apps.length > 5 ? 1 : 0} new`}
            onClick={() => navigate("/admin/apps")}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {quickActions.map((action) => (
          <button
            key={action.label}
            onClick={() => navigate(action.path)}
            className="flex items-center gap-4 bg-card/60 backdrop-blur-sm border border-border/50 rounded-2xl p-4 hover:bg-primary/5 transition-all group hover:scale-[1.02] active:scale-[0.98] text-left shadow-sm hover:shadow-md"
          >
            <div className={`h-11 w-11 rounded-xl flex items-center justify-center transition-colors ${action.color}`}>
              <action.icon className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">{action.label}</p>
              <div className="flex items-center gap-1 mt-0.5">
                <span className="text-[11px] font-bold text-foreground/70">Execute Action</span>
                <Plus className="h-3 w-3 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-card/60 backdrop-blur-sm border border-border/50 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-display font-bold text-lg">Traffic Insights</h3>
            <select className="bg-muted/50 border-none text-xs font-bold rounded-lg px-2 py-1 outline-none cursor-pointer">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" opacity={0.5} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 600, fill: 'hsl(var(--muted-foreground))'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 600, fill: 'hsl(var(--muted-foreground))'}} />
                <Tooltip 
                  contentStyle={{backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '12px', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                  itemStyle={{color: 'hsl(var(--primary))', fontWeight: 700}}
                />
                <Area type="monotone" dataKey="views" stroke="hsl(var(--primary))" strokeWidth={3} fillOpacity={1} fill="url(#colorViews)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        <ActiveVisitorsWidget />
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-xl font-bold">Recent Content</h2>
          <button onClick={() => navigate("/admin/posts")} className="text-xs font-bold text-primary hover:underline">View All</button>
        </div>
        <div className="bg-card/60 backdrop-blur-sm rounded-2xl border border-border/50 overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-muted/30 border-b border-border/50">
                  <th className="text-left p-4 font-bold text-muted-foreground uppercase tracking-widest text-[10px]">Title</th>
                  <th className="text-left p-4 font-bold text-muted-foreground uppercase tracking-widest text-[10px] hidden sm:table-cell">Category</th>
                  <th className="text-left p-4 font-bold text-muted-foreground uppercase tracking-widest text-[10px] hidden md:table-cell">Date</th>
                  <th className="text-left p-4 font-bold text-muted-foreground uppercase tracking-widest text-[10px]">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/40">
                {posts.slice(0, 5).map((post) => (
                  <tr key={post.id} className="hover:bg-primary/5 transition-colors group">
                    <td className="p-4 font-semibold text-foreground group-hover:text-primary transition-colors">{post.title}</td>
                    <td className="p-4 text-muted-foreground hidden sm:table-cell">
                      <span className="bg-muted px-2.5 py-1 rounded-lg text-[11px] font-bold uppercase tracking-tight capitalize">
                        {post.category?.replace("-", " ") || "Uncategorized"}
                      </span>
                    </td>
                    <td className="p-4 text-muted-foreground hidden md:table-cell font-medium">{post.date}</td>
                    <td className="p-4">
                      <span className="inline-flex items-center gap-1.5 text-[11px] bg-emerald-500/10 text-emerald-500 px-2.5 py-1 rounded-full font-bold">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        Published
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

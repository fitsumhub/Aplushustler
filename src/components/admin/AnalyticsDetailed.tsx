import { Eye, Users, BarChart3, Clock, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { StatCard } from "./StatCard";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line
} from 'recharts';
import { ActiveVisitorsWidget } from "./ActiveVisitorsWidget";

const pageData = [
  { name: "Homepage", views: 4520, unique: 1890 },
  { name: "Best Earning Apps", views: 3210, unique: 1450 },
  { name: "Freelancing Guide", views: 2100, unique: 980 },
  { name: "Crypto Beginners", views: 1890, unique: 760 },
  { name: "Data Saving Tips", views: 1200, unique: 540 },
];

const categoryData = [
  { name: 'Apps', value: 400 },
  { name: 'Jobs', value: 300 },
  { name: 'Tips', value: 300 },
  { name: 'Crypto', value: 200 },
];

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'];

export function AnalyticsDetailed() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-2xl font-bold mb-6">Detailed Analytics</h1>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard icon={Eye} label="Total Views (30d)" value="12,920" change="+18% vs prev" />
          <StatCard icon={Users} label="Unique Visitors" value="5,620" change="+12% vs prev" />
          <StatCard icon={BarChart3} label="Bounce Rate" value="42.3%" change="-4% vs prev" trend="down" />
          <StatCard icon={Clock} label="Avg. Read Time" value="3m 42s" change="+5% vs prev" />
        </div>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3">
          <div className="grid lg:grid-cols-2 gap-6">
            <div className="bg-card border rounded-xl p-6">
              <h3 className="font-display font-bold mb-6">Top Performing Pages</h3>
              <div className="space-y-4">
                {pageData.map((page, i) => (
                  <div key={page.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-4 flex-1">
                      <span className="text-muted-foreground font-mono text-xs w-4">{i + 1}</span>
                      <div className="flex-1">
                        <div className="text-sm font-medium line-clamp-1">{page.name}</div>
                        <div className="w-full bg-muted h-1.5 rounded-full mt-1 overflow-hidden">
                          <div 
                            className="bg-primary h-full rounded-full" 
                            style={{ width: `${(page.views / pageData[0].views) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                    <div className="text-right ml-4">
                      <div className="text-sm font-bold">{page.views.toLocaleString()}</div>
                      <div className="text-[10px] text-muted-foreground">{page.unique.toLocaleString()} unique</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-card border rounded-xl p-6">
              <h3 className="font-display font-bold mb-6">Source Breakdown</h3>
              <div className="h-[250px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={categoryData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '8px'}}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-4">
                {categoryData.map((cat, i) => (
                  <div key={cat.name} className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{backgroundColor: COLORS[i]}}></div>
                    <span className="text-xs font-medium">{cat.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        
        <div className="lg:col-span-1">
          <ActiveVisitorsWidget />
        </div>
      </div>

      <div className="bg-card border rounded-xl p-6">
        <h3 className="font-display font-bold mb-6">Daily Visits</h3>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={[
              { day: '01', val: 400 }, { day: '02', val: 300 }, { day: '03', val: 200 },
              { day: '04', val: 278 }, { day: '05', val: 189 }, { day: '06', val: 239 },
              { day: '07', val: 349 }, { day: '08', val: 400 }, { day: '09', val: 500 },
              { day: '10', val: 450 }, { day: '11', val: 300 }, { day: '12', val: 280 },
            ]}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--muted))" />
              <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fontSize: 12}} />
              <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12}} />
              <Tooltip 
                cursor={{fill: 'hsl(var(--muted))', opacity: 0.4}}
                contentStyle={{backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '8px'}}
              />
              <Bar dataKey="val" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

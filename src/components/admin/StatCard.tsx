import { LucideIcon, ArrowUpRight, ArrowDownRight } from "lucide-react";

interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: string | number;
  change: string;
  trend?: "up" | "down" | "neutral";
  onClick?: () => void;
}

export function StatCard({ icon: Icon, label, value, change, trend = "up", onClick }: StatCardProps) {
  return (
    <div 
      onClick={onClick}
      className={`relative overflow-hidden bg-card/60 backdrop-blur-sm rounded-2xl border border-border/50 p-6 transition-all group ${
        onClick ? "cursor-pointer hover:shadow-2xl hover:shadow-primary/5 hover:border-primary/40 hover:-translate-y-1" : ""
      }`}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex flex-col">
          <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest">{label}</span>
          <p className="font-display text-2xl font-bold mt-1 tracking-tight">{value}</p>
        </div>
        <div className={`p-3 rounded-xl transition-colors ${
          trend === "up" ? "bg-emerald-500/10 text-emerald-500" : trend === "down" ? "bg-rose-500/10 text-rose-500" : "bg-primary/10 text-primary"
        }`}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
      
      <div className={`flex items-center gap-1.5 text-[11px] font-bold py-1 px-2.5 rounded-full w-fit transition-colors ${
        trend === "up" ? "bg-emerald-500/10 text-emerald-500" : trend === "down" ? "bg-rose-500/10 text-rose-500" : "bg-muted text-muted-foreground"
      }`}>
        {trend === "up" && <ArrowUpRight className="h-3 w-3" />}
        {trend === "down" && <ArrowDownRight className="h-3 w-3" />}
        {change}
      </div>

      <div className="absolute -right-4 -bottom-4 opacity-[0.03] group-hover:opacity-[0.06] transition-opacity">
        <Icon className="h-24 w-24 rotate-12" />
      </div>
    </div>
  );
}

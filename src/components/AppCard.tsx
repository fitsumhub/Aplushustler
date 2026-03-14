import { Star, ExternalLink, CreditCard, Share2, Send, ShieldCheck, Zap } from "lucide-react";
import type { EarningApp } from "@/data/blogData";
import { toast } from "sonner";
import { useState } from "react";

export default function AppCard({ app }: { app: EarningApp }) {
  const isAPlus = app.id.startsWith("a");
  const [imageLoaded, setImageLoaded] = useState(false);

  const handleShare = () => {
    const shareUrl = window.location.origin + "/earning-apps?app=" + app.id;
    const shareText = `Check out ${app.name} on A Plus Hustler! ${app.description}`;

    if (navigator.share) {
      navigator.share({
        title: app.name,
        text: shareText,
        url: shareUrl,
      }).catch(console.error);
    } else {
      navigator.clipboard.writeText(`${shareText}\n${shareUrl}`);
      toast.success("Link copied to clipboard!");
      window.open(`https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`, '_blank');
    }
  };

  return (
    <div
      className={`group relative flex flex-col h-full bg-card/40 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-2 hover:border-primary/30 ${isAPlus ? "ring-1 ring-primary/30" : ""
        }`}
    >
      {/* Visual Identity (Image or Gradient) */}
      <div className="relative h-56 overflow-hidden">
        {app.thumbnail ? (
          <div className="w-full h-full relative">
            {!imageLoaded && (
              <div className="absolute inset-0 bg-muted animate-pulse flex items-center justify-center">
                <Sparkles className="h-8 w-8 text-primary/20" />
              </div>
            )}
            <img
              src={app.thumbnail}
              alt={`${app.name} thumbnail`}
              onLoad={() => setImageLoaded(true)}
              loading="lazy"
              className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 ${imageLoaded ? "opacity-100" : "opacity-0"}`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-90"></div>
            
            {/* Nano Banana Style Large Clickable Text */}
            {app.thumbnailText && (
              <div className="absolute inset-0 flex items-center justify-center p-6 text-center pointer-events-none">
                <h4 className="text-3xl font-black text-white leading-tight tracking-tighter drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)] transform -rotate-[5deg] uppercase scale-110 group-hover:scale-125 transition-all duration-500 bg-black/30 backdrop-blur-sm px-5 py-2.5 rounded-2xl border border-white/10 ring-1 ring-white/20">
                  {app.thumbnailText}
                </h4>
              </div>
            )}

            {/* Real App Logo overlay */}
            {app.icon && app.icon.startsWith("http") && (
              <div className="absolute bottom-4 right-4 h-14 w-14 p-2.5 bg-white shadow-2xl rounded-2xl border border-white/20 transform transition-all group-hover:scale-110 group-hover:-rotate-6 translate-y-4 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 duration-500 overflow-hidden">
                <img src={app.icon} alt={`${app.name} logo`} className="w-full h-full object-contain" />
              </div>
            )}
          </div>
        ) : (
          <div className={`w-full h-full bg-gradient-to-br ${app.gradientClass ?? "from-blue-600 to-cyan-500"} flex items-center justify-center relative p-8`}>
            {app.icon && app.icon.startsWith("http") ? (
              <img 
                src={app.icon} 
                alt={app.name} 
                className="max-h-24 max-w-full object-contain filter drop-shadow-2xl transform transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3"
              />
            ) : (
              <span className="text-7xl transform transition-transform duration-500 group-hover:scale-125 group-hover:rotate-6 drop-shadow-2xl">{app.icon}</span>
            )}
            <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
          </div>
        )}

        {/* Floating Badges */}
        <div className="absolute top-5 left-5 flex flex-col gap-2">
          {isAPlus && (
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary text-primary-foreground text-[10px] font-black uppercase tracking-widest shadow-lg shadow-primary/30 glow-primary">
              <ShieldCheck className="h-3.5 w-3.5" /> A+ Verified
            </div>
          )}
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-white text-[10px] font-bold uppercase tracking-widest leading-none">
            <Zap className="h-3.5 w-3.5 text-warning" /> {app.earnings}
          </div>
        </div>

        <button
          onClick={handleShare}
          className="absolute top-5 right-5 p-2.5 bg-white/10 backdrop-blur-md border border-white/10 rounded-xl text-white hover:bg-primary transition-all duration-300 opacity-0 group-hover:opacity-100 translate-y-[-10px] group-hover:translate-y-0"
        >
          <Share2 className="h-4 w-4" />
        </button>
      </div>

      {/* Content Body */}
      <div className="p-8 flex flex-col flex-1 relative">
        <div className="flex items-center justify-between gap-3 mb-5">
          <div className="flex flex-col">
            <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-1.5">{app.category}</span>
            <h3 className="font-display font-black text-2xl tracking-tight group-hover:text-primary transition-colors leading-none">{app.name}</h3>
          </div>
          <div className="flex items-center gap-1.5 bg-warning/10 text-warning px-3 py-1.5 rounded-xl border border-warning/20">
            <Star className="h-3.5 w-3.5 fill-current" />
            <span className="text-xs font-black">{app.rating}</span>
          </div>
        </div>

        <p className="text-sm text-muted-foreground leading-relaxed mb-8 flex-1 opacity-80 group-hover:opacity-100 transition-opacity">
          {app.description}
        </p>

        {/* Payment Network Section */}
        {app.paymentMethods && app.paymentMethods.length > 0 && (
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <div className="h-px w-4 bg-primary/30" />
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">Payout Network</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {app.paymentMethods.map(method => (
                <span key={method} className="text-[10px] bg-primary/5 border border-primary/10 px-3 py-2 rounded-xl text-foreground font-black hover:bg-primary/10 hover:border-primary/30 transition-all cursor-default uppercase">
                  {method}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Action Button */}
        <div className="flex gap-3">
          {app.link && app.link !== "#" && (
            <a
              href={app.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-[3] flex items-center justify-center gap-3 py-4.5 rounded-[1.25rem] bg-primary text-primary-foreground text-sm font-black shadow-2xl shadow-primary/20 hover:scale-[1.05] active:scale-95 transition-all overflow-hidden relative group/btn shimmer-primary animate-click-pulse border-2 border-primary-foreground/10"
            >
              <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover/btn:translate-x-[100%] transition-transform duration-700"></div>
              <span>START EARNING</span>
              <Zap className="h-4.5 w-4.5 fill-current animate-pulse text-yellow-300" />
            </a>
          )}
          <button
            onClick={handleShare}
            className="flex-1 flex items-center justify-center rounded-[1.25rem] bg-muted/30 border border-border/50 hover:bg-primary/10 hover:border-primary/40 transition-all active:scale-90"
          >
            <Send className="h-5.5 w-5.5 text-muted-foreground" />
          </button>
        </div>
      </div>
    </div>
  );
}

// Helper SVG/Component
function Sparkles({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
      <path d="M5 3v4" /><path d="M19 17v4" /><path d="M3 5h4" /><path d="M17 19h4" />
    </svg>
  );
}

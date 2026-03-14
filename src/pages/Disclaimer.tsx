import SEO from "@/components/SEO";
import { AlertTriangle, Info, ShieldAlert, BadgeCheck, ExternalLink } from "lucide-react";

export default function Disclaimer() {
  return (
    <>
      <SEO
        title="Disclaimer — A Plus Hustler Ethiopia"
        description="Clear understanding is key. Essential information about the limitations and nature of earning guides on A Plus Hustler."
        keywords="disclaimer, earnings disclaimer, A Plus Hustler"
      />
      
      <div className="relative overflow-hidden min-h-screen">
        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-amber-500/5 rounded-full blur-[140px] -z-10" />

        <div className="container max-w-4xl py-20 px-4">
          <div className="mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-500 text-xs font-bold tracking-wider uppercase mb-6">
              <ShieldAlert className="h-3.5 w-3.5" /> Legal Transparency
            </div>
            <h1 className="font-display text-5xl font-black mb-4 tracking-tight">Disclaimer</h1>
            <p className="text-muted-foreground font-medium flex items-center gap-2 italic">
              Effective as of March 14, 2026
            </p>
          </div>

          <div className="grid lg:grid-cols-1 gap-12">
            {/* Critical Alert */}
            <div className="flex gap-4 p-8 bg-amber-500/5 border border-amber-500/20 rounded-[2rem] relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <AlertTriangle className="h-24 w-24" />
              </div>
              <div className="h-12 w-12 rounded-2xl bg-amber-500/20 flex items-center justify-center text-amber-600 shrink-0">
                <AlertTriangle className="h-6 w-6" />
              </div>
              <div className="relative z-10">
                <h2 className="text-xl font-black mb-2 text-amber-900 dark:text-amber-100">Financial & Earnings Notice</h2>
                <p className="text-amber-800/80 dark:text-amber-200/80 leading-relaxed font-medium">
                  The content on A Plus Hustler is provided for <strong>educational and informational purposes only</strong>. We are not financial advisors. Online earning potential is subjective and depends on variables outside our control.
                </p>
              </div>
            </div>

            <div className="prose prose-lg dark:prose-invert max-w-none space-y-16">
              <section>
                <div className="flex items-center gap-4 mb-8">
                  <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <Info className="h-5 w-5" />
                  </div>
                  <h2 className="font-display text-2xl font-black m-0 tracking-tight">No Guarantees</h2>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  While we strive to provide accurate and up-to-date income estimates (e.g., "$10/day"), these are <strong>examples of what is possible</strong>, not guarantees of what you will earn. Your results will vary according to your effort, location, and technical proficiency.
                </p>
              </section>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="p-8 bg-muted/40 rounded-3xl border">
                  <div className="font-display font-black text-lg mb-4 flex items-center gap-2">
                    <BadgeCheck className="h-5 w-5 text-green-500" /> Platform Integrity
                  </div>
                  <p className="text-sm text-muted-foreground m-0 leading-relaxed">
                    We manually vet every platform mentioned. However, we are not responsible for third-party changes in payout rates, account bans, or platform closures. Use all third-party apps at your own risk.
                  </p>
                </div>
                <div className="p-8 bg-muted/40 rounded-3xl border">
                  <div className="font-display font-black text-lg mb-4 flex items-center gap-2">
                    <ExternalLink className="h-5 w-5 text-blue-500" /> Affiliate Disclosure
                  </div>
                  <p className="text-sm text-muted-foreground m-0 leading-relaxed">
                    Some links on this site are affiliate links. This means we may earn a small commission if you sign up, at no extra cost to you. This helps us keep our high-quality guides free for everyone.
                  </p>
                </div>
              </div>

              <section className="pt-8 border-t">
                <h3 className="font-display font-bold text-xl mb-4">Investment & Crypto Risk</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Cryptocurrency trading and investment carry a high level of risk and may not be suitable for all users. Never invest money you cannot afford to lose. Always perform your own thorough research (DYOR) before committing financial resources to any platform.
                </p>
              </section>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

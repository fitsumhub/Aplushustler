import { Youtube, Send, TrendingUp, Users, FileText, ArrowRight, ShieldCheck, Zap, Globe, Target } from "lucide-react";
import { Link } from "react-router-dom";
import SEO from "@/components/SEO";

const stats = [
  { label: "Community Members", value: "10,000+", icon: Users },
  { label: "Expert Guides", value: "50+", icon: FileText },
  { label: "Verified Apps", value: "20+", icon: ShieldCheck },
  { label: "Monthly Readers", value: "5,000+", icon: Globe },
];

export default function About() {
  return (
    <>
      <SEO
        title="About Us — A Plus Hustler Ethiopia"
        description="Discover the story behind A Plus Hustler — Ethiopia's premier gateway to the digital economy and online earning opportunities."
        keywords="about A Plus Hustler, Ethiopia digital economy, online jobs Ethiopia, earn money online"
      />

      <div className="relative overflow-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-gradient-to-b from-primary/5 to-transparent pointer-events-none -z-10" />
        <div className="absolute top-[-10%] right-[-5%] w-[400px] h-[400px] bg-primary/10 rounded-full blur-[120px] pointer-events-none -z-10" />
        <div className="absolute bottom-[20%] left-[-5%] w-[300px] h-[300px] bg-secondary/10 rounded-full blur-[100px] pointer-events-none -z-10" />

        <div className="container max-w-5xl py-20 px-4">
          {/* Hero Section */}
          <div className="text-center mb-20 animate-in fade-in slide-in-from-bottom-5 duration-700">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold tracking-wider uppercase mb-6">
              <Zap className="h-3 w-3" /> Empowering Ethiopia
            </div>
            <h1 className="font-display text-5xl md:text-7xl font-black mb-8 leading-[1.1] tracking-tight">
              Bridging the <span className="text-primary italic">Digital Divide</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed font-medium">
              A Plus Hustler is more than a blog. We are Ethiopia's premier digital economy resource, dedicated to unlocking global opportunities for local talent.
            </p>
          </div>

          {/* Core Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
            {stats.map((stat, i) => (
              <div 
                key={stat.label} 
                className="group relative bg-card/40 backdrop-blur-md border border-white/10 dark:border-white/5 rounded-2xl p-6 transition-all duration-300 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2.5 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                    <stat.icon className="h-5 w-5" />
                  </div>
                </div>
                <div className="font-display text-3xl font-black mb-1 group-hover:text-primary transition-colors">{stat.value}</div>
                <div className="text-xs font-bold text-muted-foreground uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* The Story Section */}
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
            <div className="space-y-6">
              <h2 className="font-display text-3xl md:text-4xl font-bold leading-tight">
                Why We <span className="text-primary underline decoration-primary/30 underline-offset-8">Started</span>
              </h2>
              <div className="prose prose-lg dark:prose-invert">
                <p className="text-muted-foreground leading-relaxed">
                  In 2024, we noticed a massive gap. While thousands of Ethiopians were searching for ways to earn online, the tools and information available were either outdated, irrelevant to our region, or outright scams.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  <strong>A Plus Hustler</strong> was born to change that. We decided to build a platform that doesn't just list apps, but provides <strong>battle-tested blueprints</strong> for digital success. We spend hundreds of hours researching, verifying, and documenting local withdrawal methods like Telebirr and CBE Birr so you don't have to.
                </p>
              </div>
              <div className="flex flex-wrap gap-4 pt-4">
                <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 border border-secondary/20 text-sm font-semibold">
                  <Target className="h-4 w-4 text-secondary" /> Local Focus
                </div>
                <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-sm font-semibold">
                  <ShieldCheck className="h-4 w-4 text-primary" /> Verified Content
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-video rounded-3xl overflow-hidden shadow-2xl border border-white/20 transform rotate-2 hover:rotate-0 transition-transform duration-500">
                <img 
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1000" 
                  alt="Team Collaboration" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-background border border-border p-6 rounded-2xl shadow-xl max-w-[200px] hidden md:block">
                <div className="text-primary font-black text-2xl mb-1">100%</div>
                <div className="text-xs font-bold text-muted-foreground uppercase leading-tight">Committed to User Success</div>
              </div>
            </div>
          </div>

          {/* Values Grid */}
          <div className="bg-muted/30 backdrop-blur-sm border border-border rounded-[2.5rem] p-8 md:p-16 mb-24">
            <div className="text-center mb-16">
              <h2 className="font-display text-4xl font-bold mb-4 text-center">Our Editorial Values</h2>
              <p className="text-muted-foreground max-w-xl mx-auto">The principles that guide every single piece of content we publish.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-12">
              {[
                { 
                  title: "Transparency First", 
                  desc: "If an app has high fees or a difficult withdrawal process, we tell you upfront. No sugar-coating.",
                  color: "bg-blue-500"
                },
                { 
                  title: "Local Accessibility", 
                  desc: "We prioritize earning methods that work for Ethiopians without international bank accounts.",
                  color: "bg-green-500"
                },
                { 
                  title: "Security & Safety", 
                  desc: "We manually audit platforms to protect our community from phishing, Ponzis, and data theft.",
                  color: "bg-purple-500"
                },
              ].map((value) => (
                <div key={value.title} className="relative">
                  <div className={`w-12 h-1 mb-6 rounded-full ${value.color}`} />
                  <h3 className="font-display font-black text-xl mb-3">{value.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{value.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA / Social */}
          <div className="hero-gradient rounded-[3rem] p-10 md:p-20 text-center text-surface-dark-foreground relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -mr-32 -mt-32 group-hover:bg-white/10 transition-colors duration-500" />
            <div className="relative z-10">
              <h2 className="font-display text-4xl md:text-5xl font-black mb-6">Join the Hustle</h2>
              <p className="text-xl opacity-80 max-w-2xl mx-auto mb-10">
                Thousands of Ethiopians are already earning more. Don't fall behind. Connect with us on social media for daily tips.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <a
                  href="https://www.youtube.com/@aplushustler1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 px-8 py-4 bg-white text-black rounded-full hover:scale-105 transition-all font-bold shadow-xl shadow-black/20"
                >
                  <Youtube className="h-5 w-5 text-red-600" /> YouTube
                </a>
                <a
                  href="https://t.me/aplushustler"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 px-8 py-4 bg-white/10 border border-white/20 backdrop-blur-md rounded-full hover:bg-white/20 hover:scale-105 transition-all font-bold"
                >
                  <Send className="h-5 w-5 text-blue-400" /> Telegram
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

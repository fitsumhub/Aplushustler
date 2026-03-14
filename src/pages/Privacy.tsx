import SEO from "@/components/SEO";
import { Shield, Lock, Eye, Share2, Cookie, Mail } from "lucide-react";

export default function Privacy() {
  return (
    <>
      <SEO
        title="Privacy Policy — A Plus Hustler Ethiopia"
        description="Your privacy is our priority. Read how A Plus Hustler protects your data while helping you navigate the digital economy."
        keywords="privacy policy, data protection, Ethiopia earning hub"
      />
      
      <div className="relative overflow-hidden min-h-screen">
        {/* Background Gradients */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -z-10" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-secondary/5 rounded-full blur-[100px] -z-10" />

        <div className="container max-w-4xl py-20 px-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-16 pb-12 border-b">
            <div>
              <h1 className="font-display text-5xl font-black mb-4 tracking-tight">Privacy Policy</h1>
              <p className="text-muted-foreground font-medium flex items-center gap-2">
                <Lock className="h-4 w-4 text-primary" /> Last updated: March 14, 2026
              </p>
            </div>
            <div className="p-4 bg-muted rounded-2xl border flex items-center gap-4">
              <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Shield className="h-5 w-5 text-primary" />
              </div>
              <div className="text-sm">
                <div className="font-bold">Trust Verified</div>
                <div className="text-muted-foreground text-xs">Standard Data Protection</div>
              </div>
            </div>
          </div>

          <div className="prose prose-lg dark:prose-invert max-w-none space-y-16">
            <section className="relative">
              <div className="flex items-center gap-4 mb-6">
                <div className="h-10 w-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-500 shrink-0">
                  <Eye className="h-5 w-5" />
                </div>
                <h2 className="font-display text-2xl font-bold m-0 italic">1. Information Collection</h2>
              </div>
              <p className="text-muted-foreground leading-relaxed leading-8">
                At <strong>A Plus Hustler</strong>, we believe in radical transparency. We collect only the minimum amount of information necessary to provide you with the highest quality earning guides.
              </p>
              <div className="grid md:grid-cols-2 gap-4 mt-8">
                {[
                  { title: "Direct Data", desc: "Email addresses provided for newsletter subscriptions and contact form messages." },
                  { title: "Usage Data", desc: "Anonymous analytics including page views, time spent, and regional traffic patterns." },
                ].map((item, i) => (
                  <div key={i} className="bg-card border rounded-2xl p-6">
                    <h3 className="text-base font-bold mb-2 m-0 uppercase tracking-wider text-primary">{item.title}</h3>
                    <p className="text-sm text-muted-foreground m-0 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <div className="flex items-center gap-4 mb-6">
                <div className="h-10 w-10 rounded-xl bg-green-500/10 flex items-center justify-center text-green-500 shrink-0">
                  <Share2 className="h-5 w-5" />
                </div>
                <h2 className="font-display text-2xl font-bold m-0 italic">2. Data Utilization</h2>
              </div>
              <p className="text-muted-foreground leading-relaxed">Your data is used exclusively to enhance your experience and protect the community. We use information to:</p>
              <ul className="grid md:grid-cols-2 gap-x-12 gap-y-2 list-none p-0 mt-6">
                {[
                  "Deliver requested earning guides",
                  "Improve website performance",
                  "Prevent fraudulent activities",
                  "Provide localized financial tips",
                  "Analyze trending opportunities",
                  "Respond to support inquiries"
                ].map((text, i) => (
                  <li key={i} className="flex items-start gap-3 text-muted-foreground text-sm">
                    <div className="h-1.5 w-1.5 rounded-full bg-primary mt-2 shrink-0" />
                    {text}
                  </li>
                ))}
              </ul>
            </section>

            <section className="bg-muted/30 rounded-[2.5rem] p-8 md:p-12 border">
              <div className="flex items-center gap-4 mb-6">
                <div className="h-10 w-10 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-500 shrink-0">
                  <Cookie className="h-5 w-5" />
                </div>
                <h2 className="font-display text-2xl font-bold m-0 italic">3. Cookies & Ads</h2>
              </div>
              <p className="text-muted-foreground mb-6">
                We use cookies to personalize content and ads, to provide social media features and to analyze our traffic. Our partners, such as <strong>Google AdSense</strong>, may also use cookies and web beacons to collect information as a result of ad serving on our website.
              </p>
              <div className="bg-background/50 border rounded-2xl p-6 italic text-sm text-muted-foreground">
                Note: You can always disable cookies through your browser settings, though some site features may function differently.
              </div>
            </section>

            <section>
              <div className="flex items-center gap-4 mb-6">
                <div className="h-10 w-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-500 shrink-0">
                  <Mail className="h-5 w-5" />
                </div>
                <h2 className="font-display text-2xl font-bold m-0 italic">4. Reach Out</h2>
              </div>
              <p className="text-muted-foreground mb-8">
                Questions regarding your privacy? Our data protection team is ready to assist you in making informed decisions about your information.
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="/contact" className="px-6 py-3 bg-primary text-primary-foreground rounded-2xl font-bold hover:scale-105 transition-transform">
                  Contact Support
                </a>
                <a href="https://t.me/aplushustler" target="_blank" rel="noopener noreferrer" className="px-6 py-3 bg-card border rounded-2xl font-bold hover:bg-muted transition-colors">
                  Join Telegram
                </a>
              </div>
            </section>
          </div>
        </div>
      </div>
    </>
  );
}

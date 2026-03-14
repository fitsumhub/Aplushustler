import { useState } from "react";
import { Send, Mail, MessageSquare, Youtube, MapPin, Loader2, Sparkles } from "lucide-react";
import { toast } from "sonner";
import SEO from "@/components/SEO";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      toast.success("Message sent! We'll reply within 24 hours.");
      setForm({ name: "", email: "", message: "" });
      setSending(false);
    }, 1500);
  };

  return (
    <>
      <SEO
        title="Contact Us — A Plus Hustler Ethiopia"
        description="Connect with Ethiopia's leading digital economy hub. We're here to help you navigate your online earning journey."
        keywords="contact A Plus Hustler, Ethiopia earning help, online jobs support"
      />

      <div className="relative overflow-hidden min-h-screen">
        {/* Background Accents */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-gradient-to-b from-primary/5 to-transparent -z-10" />
        <div className="absolute top-[20%] right-[-5%] w-[300px] h-[300px] bg-primary/10 rounded-full blur-[100px] -z-10" />

        <div className="container max-w-6xl py-20 px-4">
          <div className="text-center mb-20 animate-in fade-in slide-in-from-bottom-5 duration-700">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold tracking-wider uppercase mb-6">
              <Sparkles className="h-3.5 w-3.5" /> Support 24/7
            </div>
            <h1 className="font-display text-5xl md:text-6xl font-black mb-6 tracking-tight">
              Let's <span className="text-primary italic">Connect</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-medium">
              Whether you're a beginner looking for guidance or a platform seeking collaboration, our team is ready to help you thrive in the digital economy.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-12 items-start">
            {/* Contact Information Cards */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-card/40 backdrop-blur-md border rounded-[2rem] p-8 hover:border-primary/50 transition-colors shadow-sm">
                <h2 className="font-display text-2xl font-bold mb-8">Direct Channels</h2>
                <div className="space-y-6">
                  <a
                    href="https://t.me/aplushustler"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-5 p-4 rounded-2xl hover:bg-primary/5 transition-all group"
                  >
                    <div className="w-14 h-14 bg-blue-500/10 text-blue-500 rounded-2xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                      <Send className="h-6 w-6" />
                    </div>
                    <div>
                      <div className="font-black text-lg">Telegram</div>
                      <div className="text-muted-foreground">@aplushustler</div>
                    </div>
                  </a>
                  
                  <a
                    href="https://www.youtube.com/@aplushustler1"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-5 p-4 rounded-2xl hover:bg-primary/5 transition-all group"
                  >
                    <div className="w-14 h-14 bg-red-500/10 text-red-500 rounded-2xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                      <Youtube className="h-6 w-6" />
                    </div>
                    <div>
                      <div className="font-black text-lg">YouTube</div>
                      <div className="text-muted-foreground">@aplushustler1</div>
                    </div>
                  </a>

                  <div className="flex items-center gap-5 p-4 rounded-2xl group">
                    <div className="w-14 h-14 bg-green-500/10 text-green-500 rounded-2xl flex items-center justify-center shrink-0">
                      <MapPin className="h-6 w-6" />
                    </div>
                    <div>
                      <div className="font-black text-lg">Location</div>
                      <div className="text-muted-foreground">Addis Ababa, Ethiopia</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-primary/5 border border-primary/20 rounded-[2rem] p-8 relative overflow-hidden group">
                <MessageSquare className="h-10 w-10 text-primary/20 absolute bottom-[-10px] right-[-10px] rotate-12 group-hover:scale-150 transition-transform duration-700" />
                <h3 className="font-display font-bold text-xl mb-3">Response Time</h3>
                <p className="text-muted-foreground leading-relaxed italic">
                  "We prioritize our community. Expect a personalized response from our experts within 24 hours."
                </p>
              </div>
            </div>

            {/* Form Card */}
            <div className="lg:col-span-7">
              <div className="bg-card border rounded-[2.5rem] p-8 md:p-12 shadow-2xl shadow-primary/5">
                <h2 className="font-display text-3xl font-black mb-8">Send a Message</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold ml-1 uppercase tracking-tight text-muted-foreground/70">Full Name</label>
                      <input
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Abebe Bikila"
                        className="w-full px-6 py-4 border rounded-2xl bg-muted/30 focus:bg-background transition-colors text-base focus:outline-none focus:ring-2 focus:ring-primary/20 ring-offset-2 ring-offset-background"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold ml-1 uppercase tracking-tight text-muted-foreground/70">Email Address</label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="your@email.com"
                        className="w-full px-6 py-4 border rounded-2xl bg-muted/30 focus:bg-background transition-colors text-base focus:outline-none focus:ring-2 focus:ring-primary/20 ring-offset-2 ring-offset-background"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold ml-1 uppercase tracking-tight text-muted-foreground/70">Message</label>
                    <textarea
                      required
                      rows={6}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell us how we can help you today..."
                      className="w-full px-6 py-4 border rounded-2xl bg-muted/30 focus:bg-background transition-colors text-base focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none ring-offset-2 ring-offset-background"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={sending}
                    className="w-full py-5 bg-primary text-primary-foreground rounded-[2rem] font-black flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-60 shadow-xl shadow-primary/20"
                  >
                    {sending ? (
                      <><Loader2 className="h-5 w-5 animate-spin" /> Processing...</>
                    ) : (
                      <><Send className="h-5 w-5" /> Send Discovery Request</>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

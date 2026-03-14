import SEO from "@/components/SEO";
import { Scale, FileCheck, Ban, RefreshCcw, HelpCircle, HardDrive } from "lucide-react";

export default function Terms() {
  return (
    <>
      <SEO
        title="Terms of Service — A Plus Hustler Ethiopia"
        description="Transparent terms for a trusted community. Read the guidelines for using A Plus Hustler's resources."
        keywords="terms of service, user agreement, A Plus Hustler Ethiopia"
      />
      
      <div className="relative overflow-hidden min-h-screen">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px] -z-10" />

        <div className="container max-w-4xl py-20 px-4">
          <div className="mb-16 pb-12 border-b">
            <h1 className="font-display text-5xl font-black mb-4 tracking-tight">Terms of Service</h1>
            <p className="text-muted-foreground font-medium flex items-center gap-2">
              <Scale className="h-4 w-4 text-primary" /> Last updated: March 14, 2026
            </p>
          </div>

          <div className="prose prose-lg dark:prose-invert max-w-none space-y-16">
            <section>
              <div className="flex items-center gap-4 mb-8">
                <div className="h-10 w-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-500 shrink-0">
                  <FileCheck className="h-5 w-5" />
                </div>
                <h2 className="font-display text-2xl font-black m-0 tracking-tight italic">1. Agreement to Terms</h2>
              </div>
              <p className="text-muted-foreground leading-relaxed leading-8">
                By accessing <strong>A Plus Hustler</strong>, you agree to comply with and be bound by these Terms of Service. These terms govern your access to and use of our earning guides, reviews, and community resources. If you disagree with any part of these terms, you may not access our services.
              </p>
            </section>

            <section>
              <div className="flex items-center gap-4 mb-8">
                <div className="h-10 w-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-500 shrink-0">
                  <HardDrive className="h-5 w-5" />
                </div>
                <h2 className="font-display text-2xl font-black m-0 tracking-tight italic">2. Intellectual Property</h2>
              </div>
              <p className="text-muted-foreground leading-relaxed mb-8">
                The content, features, and functionality of A Plus Hustler are and will remain the exclusive property of the site owners. Our original content is protected by international copyright and trademark laws.
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-card border rounded-2xl p-6">
                  <div className="font-bold text-green-500 mb-2 flex items-center gap-2">
                    <FileCheck className="h-4 w-4" /> Permitted Use
                  </div>
                  <ul className="list-none p-0 m-0 space-y-2 text-sm text-muted-foreground">
                    <li>✓ Reading for personal education</li>
                    <li>✓ Sharing links with attribution</li>
                    <li>✓ Implementing earning strategies</li>
                  </ul>
                </div>
                <div className="bg-card border rounded-2xl p-6">
                  <div className="font-bold text-red-500 mb-2 flex items-center gap-2">
                    <Ban className="h-4 w-4" /> Prohibited Use
                  </div>
                  <ul className="list-none p-0 m-0 space-y-2 text-sm text-muted-foreground">
                    <li>✗ Scraping or automated harvesting</li>
                    <li>✗ Republishing without permission</li>
                    <li>✗ Commercial resale of our guides</li>
                  </ul>
                </div>
              </div>
            </section>

            <section className="bg-muted/30 rounded-[2.5rem] p-8 md:p-12 border">
              <div className="flex items-center gap-4 mb-6">
                <div className="h-10 w-10 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-500 shrink-0">
                  <RefreshCcw className="h-5 w-5" />
                </div>
                <h2 className="font-display text-2xl font-bold m-0 italic">3. Content Accuracy</h2>
              </div>
              <p className="text-muted-foreground m-0 leading-relaxed">
                While we strive for 100% accuracy, the digital economy moves fast. We reserve the right to modify content to reflect current market conditions, platform updates, or regulatory changes without prior notice.
              </p>
            </section>

            <section>
              <div className="flex items-center gap-4 mb-8">
                <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <HelpCircle className="h-5 w-5" />
                </div>
                <h2 className="font-display text-2xl font-black m-0 tracking-tight italic">4. Limitation of Liability</h2>
              </div>
              <p className="text-muted-foreground leading-relaxed mb-8">
                In no event shall A Plus Hustler be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your use of our content.
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="/contact" className="px-8 py-4 bg-primary text-primary-foreground rounded-full font-bold hover:scale-105 transition-transform shadow-lg shadow-primary/20">
                  I Have a Question
                </a>
              </div>
            </section>
          </div>
        </div>
      </div>
    </>
  );
}

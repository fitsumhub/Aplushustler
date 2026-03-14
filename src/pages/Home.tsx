import { Link } from "react-router-dom";
import { ArrowRight, Star, TrendingUp, Smartphone, Wifi, Bitcoin, Briefcase, Zap } from "lucide-react";
import { useData } from "@/context/DataContext";
import AppCard from "@/components/AppCard";
import SEO from "@/components/SEO";

const categoryCards = [
  {
    icon: Smartphone,
    title: "Earning Apps",
    description: "Discover the best apps to earn real money online from Ethiopia.",
    path: "/earning-apps",
    gradient: "from-blue-600 to-cyan-500",
  },
  {
    icon: Briefcase,
    title: "Online Jobs",
    description: "Find legitimate remote jobs and side hustles that pay in USD.",
    path: "/online-jobs",
    gradient: "from-blue-500 to-indigo-600",
  },
  {
    icon: Wifi,
    title: "Internet Tips",
    description: "Save mobile data and browse smarter in Ethiopia.",
    path: "/internet-tips",
    gradient: "from-violet-500 to-purple-600",
  },
  {
    icon: Bitcoin,
    title: "Crypto Guides",
    description: "Learn cryptocurrency basics and trading tips for beginners.",
    path: "/crypto-guides",
    gradient: "from-orange-500 to-amber-600",
  },
];

export default function Home() {
  const { posts, apps, categories } = useData();
  const featuredPosts = posts.filter((p) => p.featured).slice(0, 3);
  const featuredApps = apps.filter((a) => a.id.startsWith("a")).slice(0, 3);

  // Generate category cards from API data
  const categoryCards = categories.map((cat, index) => {
    const gradients = [
      "from-blue-600 to-cyan-500",
      "from-indigo-600 to-blue-500",
      "from-violet-600 to-fuchsia-500",
      "from-blue-500 to-emerald-400",
    ];
    const icons = [Smartphone, Briefcase, Wifi, Bitcoin];
    return {
      icon: icons[index % icons.length],
      title: cat.name,
      description: cat.description,
      path: `/${cat.slug}`,
      gradient: gradients[index % gradients.length],
    };
  });

  return (
    <>
      <SEO
        title="A Plus Hustler — Make Money Online in Ethiopia"
        description="Your #1 guide for earning money online in Ethiopia. Discover earning apps, online jobs, crypto guides, and internet tips tailored for Ethiopians."
        keywords="make money online Ethiopia, earning apps Ethiopia, online jobs Ethiopia, crypto Ethiopia"
      />

      {/* Hero */}
      <section className="hero-gradient py-28 px-4 text-center text-surface-dark-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-surface-dark/40" />
        <div className="scanner-line opacity-20" />
        
        {/* Animated Background Blobs */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/20 rounded-full blur-[120px] animate-blob" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-cyan-500/20 rounded-full blur-[120px] animate-blob [animation-delay:2s]" />
        
        <div className="container relative z-10">
          <span className="cyber-badge-outline mb-8">
            🚀 The Future of Digital Hustle
          </span>
          <h1 className="font-display text-5xl md:text-8xl font-black mb-8 leading-[1.05] tracking-tight text-glow">
            Earn Money Online <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-400">from Ethiopia</span>
          </h1>
          <p className="text-lg md:text-xl opacity-70 max-w-2xl mx-auto mb-12 leading-relaxed">
            Discover earning apps, online jobs, crypto guides, and internet tips — everything you need to build a real income online.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              to="/earning-apps"
              className="px-8 py-4 bg-primary text-white font-black rounded-2xl hover:scale-105 transition-all flex items-center gap-3 shadow-2xl shadow-primary/20 shimmer-primary animate-click-pulse border-2 border-white/10"
            >
              Get Started Now <Zap className="h-5 w-5 fill-current animate-pulse text-yellow-300" />
            </Link>
            <Link
              to="/blog"
              className="px-8 py-4 bg-white/5 border border-white/10 text-white font-bold rounded-2xl hover:bg-white/10 hover:border-white/20 transition-all backdrop-blur-md"
            >
              Read Latest Guides
            </Link>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-10">
            Explore Topics
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {categoryCards.map((cat) => (
              <Link
                key={cat.path}
                to={cat.path}
                className="group bg-card border rounded-xl p-6 hover:shadow-md transition-all card-hover"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${cat.gradient} flex items-center justify-center mb-4 shadow-md group-hover:scale-110 transition-transform`}>
                  <cat.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-display font-bold text-lg mb-1">{cat.title}</h3>
                <p className="text-sm text-muted-foreground">{cat.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Apps */}
      {featuredApps.length > 0 && (
        <section className="py-16 px-4">
          <div className="container">
            <div className="flex items-center justify-between mb-10">
              <div>
                <h2 className="font-display text-2xl md:text-3xl font-bold">⭐ Top Earning Apps</h2>
                <p className="text-muted-foreground mt-1">Hand-picked apps for Ethiopians</p>
              </div>
              <Link
                to="/earning-apps"
                className="flex items-center gap-1 text-primary text-sm font-semibold hover:underline"
              >
                View All <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {featuredApps.map((app) => (
                <AppCard key={app.id} app={app} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Featured Blog Posts */}
      {featuredPosts.length > 0 && (
        <section className="py-16 px-4 bg-muted/30">
          <div className="container">
            <div className="flex items-center justify-between mb-10">
              <div>
                <h2 className="font-display text-2xl md:text-3xl font-bold">Latest Guides</h2>
                <p className="text-muted-foreground mt-1">Expert tips for Ethiopian hustlers</p>
              </div>
              <Link
                to="/blog"
                className="flex items-center gap-1 text-primary text-sm font-semibold hover:underline"
              >
                All Posts <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {featuredPosts.map((post) => (
                <Link
                  key={post.id}
                  to={`/blog/${post.slug}`}
                  className="group bg-card border rounded-xl overflow-hidden card-hover hover:shadow-md transition-all"
                >
                  {post.featuredImage && (
                    <div className="aspect-video overflow-hidden bg-muted">
                      <img
                        src={String(post.featuredImage)}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  )}
                  <div className="p-5">
                    <span className="text-xs font-bold uppercase tracking-wider text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                      {post.category.replace("-", " ")}
                    </span>
                    <h3 className="font-display font-bold text-lg mt-2 mb-1 group-hover:text-primary transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">{post.excerpt}</p>
                    <div className="flex items-center gap-2 mt-3 text-xs text-muted-foreground">
                      <span>{post.author}</span>
                      <span>·</span>
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Banner */}
      <section className="py-16 px-4">
        <div className="container">
          <div className="hero-gradient rounded-3xl p-12 text-center text-surface-dark-foreground relative overflow-hidden">
            <div className="absolute inset-0 bg-grid opacity-5" />
            <div className="relative z-10">
              <TrendingUp className="h-12 w-12 mx-auto mb-6 text-cyan-400 glow-primary" />
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-4 tracking-tight">
                Start Your Online Hustle Today
              </h2>
              <p className="opacity-70 max-w-xl mx-auto mb-8 text-lg">
                Join thousands of Ethiopians who are already earning online. No experience needed — just a phone and Wi-Fi.
              </p>
              <Link
                to="/earning-apps"
                className="inline-flex items-center gap-3 px-8 py-4 bg-white text-primary font-bold rounded-2xl hover:scale-105 transition-all shadow-2xl hover:shadow-primary/20"
              >
                Get Started <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

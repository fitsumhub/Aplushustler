import { useParams, Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Clock, User, Tag, Calendar } from "lucide-react";
import { useData } from "@/context/DataContext";
import SEO from "@/components/SEO";

// Simple markdown renderer
function renderMarkdown(content: string): string {
  return content
    // Headers
    .replace(/^### (.+)$/gm, '<h3 class="font-display font-bold text-xl mt-6 mb-2">$1</h3>')
    .replace(/^## (.+)$/gm, '<h2 class="font-display font-bold text-2xl mt-8 mb-3 border-b pb-2">$1</h2>')
    .replace(/^# (.+)$/gm, '<h1 class="font-display font-bold text-3xl mt-8 mb-4">$1</h1>')
    // Bold
    .replace(/\*\*(.+?)\*\*/g, '<strong class="font-semibold">$1</strong>')
    // Italic
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    // Blockquote
    .replace(/^> (.+)$/gm, '<blockquote class="border-l-4 border-primary pl-4 my-4 text-muted-foreground italic bg-primary/5 py-2 pr-4 rounded-r-lg">$1</blockquote>')
    // Images
    .replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img src="$2" alt="$1" class="w-full rounded-xl my-6 object-cover max-h-96" />')
    // Links
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" class="text-primary underline hover:opacity-80">$1</a>')
    // Unordered lists
    .replace(/^- (.+)$/gm, '<li class="ml-4 list-disc text-muted-foreground">$1</li>')
    .replace(/(<li.*<\/li>\n?)+/g, '<ul class="space-y-1 my-4">$&</ul>')
    // Ordered lists
    .replace(/^\d+\. (.+)$/gm, '<li class="ml-4 list-decimal text-muted-foreground">$1</li>')
    // Paragraphs
    .replace(/^(?!<[h|b|u|l|i|a])(.+)$/gm, '<p class="text-muted-foreground leading-relaxed my-3">$1</p>')
    // Horizontal rule
    .replace(/^---$/gm, '<hr class="my-6 border-border" />')
    // Line breaks
    .replace(/\n\n/g, '<br/>');
}

export default function BlogPost() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { posts } = useData();
  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="container py-20 text-center">
        <h1 className="font-display text-3xl font-bold mb-4">Post Not Found</h1>
        <p className="text-muted-foreground mb-6">This post may have been removed or the URL is incorrect.</p>
        <Link to="/blog" className="text-primary hover:underline">← Back to Blog</Link>
      </div>
    );
  }

  return (
    <>
      <SEO
        title={`${post.title} — A Plus Hustler`}
        description={post.excerpt}
        keywords={post.tags.join(", ")}
        image={String(post.featuredImage)}
      />

      <article className="container max-w-3xl py-10 px-4">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8 group"
        >
          <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
          Back
        </button>

        <header className="mb-8">
          <span className="text-xs font-bold uppercase tracking-wider text-primary bg-primary/10 px-3 py-1 rounded-full">
            {post.category.replace("-", " ")}
          </span>
          <h1 className="font-display text-3xl md:text-4xl font-black mt-4 mb-4 leading-tight">
            {post.title}
          </h1>
          <p className="text-lg text-muted-foreground mb-5">{post.excerpt}</p>
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground border-b pb-5">
            <span className="flex items-center gap-1.5">
              <User className="h-4 w-4" /> {post.author}
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4" /> {post.date}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-4 w-4" /> {post.readTime}
            </span>
          </div>
        </header>

        {post.featuredImage && (
          <div className="aspect-video rounded-2xl overflow-hidden mb-8 bg-muted">
            <img
              src={String(post.featuredImage)}
              alt={post.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        <div
          className="prose-content text-base leading-relaxed"
          dangerouslySetInnerHTML={{ __html: renderMarkdown(post.content) }}
        />

        {post.tags.length > 0 && (
          <div className="mt-10 pt-6 border-t flex items-center gap-2 flex-wrap">
            <Tag className="h-4 w-4 text-muted-foreground" />
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs bg-muted px-3 py-1 rounded-full text-muted-foreground font-medium"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        <div className="mt-10 p-6 bg-muted/50 rounded-xl border">
          <h3 className="font-display font-bold text-lg mb-2">Want more hustle tips?</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Join our Telegram channel for daily earning opportunities and updates.
          </p>
          <a
            href="https://t.me/aplushustler"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground rounded-lg text-sm font-bold hover:opacity-90 transition-opacity"
          >
            Join Telegram Channel
          </a>
        </div>
      </article>
    </>
  );
}

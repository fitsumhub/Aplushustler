import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title: string;
  description: string;
  keywords?: string;
  name?: string;
  type?: string;
  image?: string;
  url?: string;
  datePublished?: string;
  authorName?: string;
}

export default function SEO({ 
  title, 
  description,
  keywords,
  name = 'A Plus Hustler', 
  type = 'website', 
  image = '/og-image.png', 
  url,
  datePublished,
  authorName = 'A Plus Hustler'
}: SEOProps) {
  const defaultUrl = window.location.origin + window.location.pathname;
  const canonicalUrl = url || defaultUrl;
  
  const structuredData = type === 'article' ? {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": title,
    "description": description,
    "image": image.startsWith('http') ? image : `${window.location.origin}${image}`,
    "datePublished": datePublished,
    "author": {
      "@type": "Person",
      "name": authorName
    },
    "publisher": {
      "@type": "Organization",
      "name": "A Plus Hustler",
      "logo": {
        "@type": "ImageObject",
        "url": `${window.location.origin}/logo.png`
      }
    }
  } : {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": name,
    "url": window.location.origin,
    "description": description,
    "publisher": {
      "@type": "Organization",
      "name": "A Plus Hustler",
      "logo": {
        "@type": "ImageObject",
        "url": `${window.location.origin}/logo.png`
      }
    }
  };

  return (
    <Helmet>
      {/* Standard metadata tags */}
      <title>{title}</title>
      <meta name='description' content={description} />
      {keywords && <meta name='keywords' content={keywords} />}
      <link rel="canonical" href={canonicalUrl} />
      
      {/* OpenGraph tags */}
      <meta property='og:type' content={type} />
      <meta property='og:title' content={title} />
      <meta property='og:description' content={description} />
      <meta property='og:url' content={canonicalUrl} />
      <meta property='og:site_name' content="A Plus Hustler" />
      {image && <meta property='og:image' content={image.startsWith('http') ? image : `${window.location.origin}${image}`} />}
      
      {/* Twitter tags */}
      <meta name='twitter:creator' content="@aplushustler" />
      <meta name='twitter:card' content={type === 'article' ? 'summary_large_image' : 'summary'} />
      <meta name='twitter:title' content={title} />
      <meta name='twitter:description' content={description} />
      {image && <meta name='twitter:image' content={image.startsWith('http') ? image : `${window.location.origin}${image}`} />}

      {/* Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify(structuredData)}
      </script>
    </Helmet>
  );
}

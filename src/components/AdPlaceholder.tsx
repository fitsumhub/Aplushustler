import { useEffect, useRef } from 'react';

export default function AdPlaceholder({ label = "Advertisement", slotId, format = "auto" }: { label?: string, slotId?: string, format?: string }) {
  const isProduction = true; // Typically check import.meta.env.PROD
  const adRef = useRef<HTMLModElement>(null);

  useEffect(() => {
    // Initialize ad if in production and slotId exists
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const ads = (window as any).adsbygoogle;
    if (isProduction && slotId && ads) {
      try {
        ads.push({});
      } catch (e) {
        console.error("AdSense error", e);
      }
    }
  }, [slotId]);

  if (slotId && isProduction) {
    return (
      <div className="my-6 min-h-[100px] w-full bg-muted/10 flex justify-center overflow-hidden">
        <ins className="adsbygoogle"
          style={{ display: 'block', width: '100%' }}
          data-ad-client="ca-pub-XXXXXXXXXXXXXXXX" // This should ideally come from context/settings
          data-ad-slot={slotId}
          data-ad-format={format}
          data-full-width-responsive="true"></ins>
      </div>
    );
  }

  return (
    <div className="ad-placeholder my-6">
      <span>{label} — AdSense Ready</span>
    </div>
  );
}

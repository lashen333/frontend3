// NO "use client"
import Hero from "@/components/Hero";

type Search = {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
};

const DEFAULT_VARIANT = {
  id: "default",
  title: "AI-Driven Landing Page Optimization",
  subheading: "Serve the best hero for every visitor—UTM & behavior aware.",
  ctaText: "Start Optimizing",
};

export default async function Page({
  searchParams,
}: {
  searchParams: Search;
}) {
  const API = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

  const hasAnyUTM = Object.values(searchParams ?? {}).some(Boolean);

  let variant = DEFAULT_VARIANT;

  if (hasAnyUTM) {
    try {
      const res = await fetch(`${API}/api/resolve`, {
        method: "POST",
        cache: "no-store",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          utm_source: searchParams.utm_source,
          utm_medium: searchParams.utm_medium,
          utm_campaign: searchParams.utm_campaign,
          utm_content: searchParams.utm_content,
          utm_term: searchParams.utm_term,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        variant = data?.variant ?? DEFAULT_VARIANT;
      }
    } catch {
      // fall back silently
    }
  }

  return (
    <main>
      <Hero
        title={variant.title}
        subheading={variant.subheading}
        ctaText={variant.ctaText}
        ctaHref="#get-started"
        eyebrow="Aenigm3 Labs"
      />
    </main>
  );
}

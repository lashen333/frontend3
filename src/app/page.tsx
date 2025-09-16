// src\app\page.tsx
import Hero from "@/components/Hero";
import { headers } from "next/headers";

type SearchParams = Record<string, string | string[] | undefined>;

type Variant = {
  id: string;
  title: string;
  subheading: string;
  ctaText: string;

};

const DEFAULT_VARIANT: Variant = {
  id: "default",
  title: "AI-Driven Landing Page Optimization",
  subheading: "Serve the best hero for every visitor—UTM & behavior aware.",
  ctaText: "Start Optimizing",
};

function toQueryString(sp: SearchParams) {
  const qs = new URLSearchParams();
  for (const [k, v] of Object.entries(sp)) {
    if (Array.isArray(v)) v.forEach((item) => item != null && qs.append(k, item));
    else if (v != null) qs.append(k, v);
  }
  const s = qs.toString();
  return s ? `?${s}` : "";
}

const first = (v: string | string[] | undefined) =>
  Array.isArray(v) ? v[0] : v;

export default async function Page({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const sp = await searchParams;

  const hdrs = await headers();
  const referrer = hdrs.get("referer") ?? undefined;
  const userAgent = hdrs.get("user-agent") ?? undefined;

  const path = "/";

  const raw_url = path + toQueryString(sp);

  const API = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

  let variant: Variant = DEFAULT_VARIANT;

  try {
    const res = await fetch(`${API}/api/resolve`, {
      method: "POST",
      cache: "no-store",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        site_id: "demo-landing-page",
        path,
        raw_url,
        referrer,
        user_agent: userAgent,
        utm_campaign: first(sp.utm_campaign),

      }),
    });
    if (!res.ok) {
      console.error(`[Personalization] HTTP ${res.status} ${res.statusText}`);

    } else {
      const data = await res.json();
      const maybe = data?.variant as Partial<Variant> | undefined;
      if (maybe?.title && maybe?.subheading && maybe?.ctaText) {
        variant = {
          id: maybe.id ?? "resolved",
          title: maybe.title,
          subheading: maybe.subheading,
          ctaText: maybe.ctaText,
        };
      } else {
        console.error("[Personalization] Missing required fields in response:", data);

      }
    }
  } catch (err) {
    console.error("[Personalization] Request failed:", err);
  }
  return (
    <main>
      <Hero
        title={variant.title}
        subheading={variant.subheading}
        ctaText={variant.ctaText}
        ctaHref="#get-started"
        eyebrow="Landing Page Optimization"
      />
    </main>
  );
}



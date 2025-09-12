// src\components\Hero.tsx
"use client";

type HeroProps = {
    title?: string;
    subheading?: string;
    ctaText?: string;
    onCta?: () => void;
    ctaHref?: string;
    eyebrow?: string;

};

export default function Hero({
    title ,
    subheading,
    ctaText,
    onCta,
    ctaHref = "#",
    eyebrow,
}: HeroProps) {
    return (
        <section className="relative isolate"
            aria-labelledby="hero-title">
            {/*Soft radial glow background */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10"
                style={{
                    background:
                        "radial-gradient(60rem 30rem at 30% -10%, rgba(236,72,153,.25) 0%, transparent 55%)," + // pink-500
                        "radial-gradient(55rem 28rem at 110% 10%, rgba(99,102,241,.20) 0%, transparent 55%)," + // indigo-500
                        "linear-gradient(to bottom, hsl(0 0% 2%), hsl(0 0% 6%))",

                }}
            />
            <div className="mx-auto max-w-5xl px-6 py-20 sm:py-28 text-center text-white">
                {eyebrow && (
                    <p className="mb-3 text-sm/6 tracking-wide text-white/70">
                        {eyebrow}
                    </p>
                )}


                <h1
                    id="hero-title"
                    className="mx-auto max-w-3xl text-balance text-4xl font-bold sm:text-5xl md:text-6xl"
                >
                    {title}
                </h1>

                <p className="mx-auto mt-4 max-w-2xl text-pretty text-base/7 text-white/80 sm:text-lg/8">
                    {subheading}
                </p>

                <div className="mt-8 flex justify-center">
                    {onCta ? (
                        <button
                            type="button"
                            onClick={onCta}
                            data-cta="primary"
                            className="rounded-xl px-6 py-3 text-sm font-semibold bg-pink-600 hover:bg-pink-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-300 active:scale-[0.99] transition"
                        >
                            {ctaText}
                        </button>
                    ) : (
                        <a
                            href={ctaHref}
                            data-cta="primary"
                            className="rounded-xl px-6 py-3 text-sm font-semibold bg-pink-600 hover:bg-pink-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-300 active:scale-[0.99] transition"
                        >
                            {ctaText}
                        </a>
                    )}
                </div>
            </div>
        </section>
    );
}

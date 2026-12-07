import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { astrophysicsEntries, astrophysicsIntro } from "@/data/astrophysics";
import { profile } from "@/data/profile";
import { siteConfig, socialImage } from "@/lib/seo";

const title = "Astrophysics";
const description = `${profile.fullName}: machine learning for periodic variable stars, Rubin/LSST light curves, a hackathon win, an LSST@LATAM poster and an MNRAS manuscript.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/astrophysics" },
  openGraph: {
    type: "website",
    url: "/astrophysics",
    title: `${title} | ${siteConfig.name}`,
    description,
    siteName: siteConfig.name,
    locale: "en_US",
    images: [socialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | ${siteConfig.name}`,
    description,
    creator: siteConfig.twitter,
    images: [socialImage],
  },
};

const linkClass =
  "inline-flex min-h-10 items-center rounded-sm text-sm text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground";

export default function AstrophysicsPage() {
  return (
    <div lang="en" className="pt-8 pb-24 md:pt-10">
      <div className="column pb-12">
        <Link href="/" className="meta rounded-sm transition-colors hover:text-foreground">
          ← {profile.name}
        </Link>
      </div>

      <section aria-labelledby="astrophysics-heading" className="column">
        <h1 id="astrophysics-heading" className="label">
          Astrophysics &amp; astroinformatics
        </h1>
        <p className="mt-5 text-base leading-[1.7] text-muted-foreground">{astrophysicsIntro}</p>

        <ol className="mt-12 flex flex-col gap-14">
          {astrophysicsEntries.map((entry) => (
            <li key={entry.id} id={entry.id} className="flex scroll-mt-12 flex-col gap-1 sm:flex-row sm:gap-6">
              <p className="meta shrink-0 uppercase sm:w-[9.25rem] sm:pt-1">{entry.date}</p>

              <div className="min-w-0">
                <h2 className="text-base font-medium text-foreground">{entry.title}</h2>
                <p className="mt-0.5 text-sm text-muted-foreground">{entry.context}</p>
                <p className="mt-3 text-base leading-[1.7] text-muted-foreground">{entry.summary}</p>

                {entry.points ? (
                  <ul className="mt-3 flex list-disc flex-col gap-2 pl-5 text-base leading-[1.7] text-muted-foreground">
                    {entry.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                ) : null}

                {entry.id === "lsst-latam" ? (
                  <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <figure>
                      <a href="/astrophysics/lsst-latam-2026-poster.pdf" target="_blank" rel="noopener noreferrer">
                        <Image
                          src="/astrophysics/lsst-latam-poster.jpg"
                          alt="Poster: Scalable Multiclass Classification of Periodic Variable Stars in Preparation for Rubin LSST"
                          width={1325}
                          height={1873}
                          sizes="(min-width: 640px) 300px, 100vw"
                          className="h-auto w-full rounded-md border border-border"
                        />
                      </a>
                      <figcaption className="meta mt-2">The poster (A0). Click for the PDF.</figcaption>
                    </figure>
                    <figure>
                      <Image
                        src="/astrophysics/flash-talk.jpg"
                        alt="Ernesto giving his flash talk at LSST@LATAM 2026, IFT-UNESP auditorium"
                        width={1600}
                        height={1200}
                        sizes="(min-width: 640px) 300px, 100vw"
                        className="h-auto w-full rounded-md border border-border"
                      />
                      <figcaption className="meta mt-2">Flash talk at IFT-UNESP, São Paulo.</figcaption>
                    </figure>
                  </div>
                ) : null}

                {entry.links ? (
                  <ul className="mt-3 flex flex-wrap gap-x-5">
                    {entry.links.map((link) => {
                      const external = link.href.startsWith("http");
                      return (
                        <li key={link.href}>
                          <a
                            href={link.href}
                            className={linkClass}
                            {...(external || link.href.endsWith(".pdf")
                              ? { target: "_blank", rel: "noopener noreferrer" }
                              : {})}
                          >
                            {link.label} ↗
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}

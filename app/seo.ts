import type { Metadata } from "next";

export const author = "Thanaruban Thanugaran";
const deployment = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
export const site = new URL(
  process.env.SITE_URL ||
    (deployment ? `https://${deployment}` : `http://localhost:${process.env.PORT || 3000}`)
);

export const homeDescription =
  "Full-stack developer in Sri Lanka studying at Uva Wellassa University. Explore my work on MedSync and TaskFlow, from React interfaces to PHP and Node.js APIs.";

type PageInfo = {
  title: string;
  description: string;
  path: string;
  image: string;
  alt: string;
};

export function pageMetadata({ title, description, path, image, alt }: PageInfo): Metadata {
  const url = new URL(path, site);
  const images = [{ url: new URL(`/share/${image}.png`, site), width: 1200, height: 630, alt }];
  return {
    title, description,
    alternates: { canonical: url },
    openGraph: {
      type: path === "/" ? "website" : "article",
      title, description, url, siteName: author, locale: "en_LK", images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

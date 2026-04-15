import { allServices } from "@/content/services";
import { solutions } from "@/content/solutions";
import { projects } from "@/content/projects";
import { getAllBlogPosts } from "@/lib/blog-data";

export type SearchHit = {
  title: string;
  href: string;
  excerpt: string;
  type: "service" | "solution" | "project" | "blog" | "page";
};

function norm(s: string) {
  return s.toLowerCase().trim();
}

export async function searchSite(query: string, limit = 24): Promise<SearchHit[]> {
  const q = norm(query);
  if (q.length < 2) return [];

  const posts = await getAllBlogPosts();
  const hits: SearchHit[] = [];

  const staticPages: SearchHit[] = [
    {
      title: "خانه",
      href: "/",
      excerpt: "معرفی Whilber-AI و خدمات هوش مصنوعی",
      type: "page",
    },
    {
      title: "درباره ما",
      href: "/about",
      excerpt: "تیم و سوابق پروژه‌ها",
      type: "page",
    },
    {
      title: "تماس با ما",
      href: "/contact",
      excerpt: "فرم تماس و پشتیبانی",
      type: "page",
    },
    {
      title: "جستجو",
      href: "/search",
      excerpt: "جستجو در خدمات و محتوا",
      type: "page",
    },
  ];

  for (const p of staticPages) {
    if (norm(p.title).includes(q) || norm(p.excerpt).includes(q)) hits.push(p);
  }

  for (const s of allServices) {
    const blob = `${s.titleFa} ${s.summaryFa} ${s.tags.join(" ")}`;
    if (norm(blob).includes(q)) {
      hits.push({
        title: s.titleFa,
        href: `/services/${s.slug}`,
        excerpt: s.summaryFa,
        type: "service",
      });
    }
  }

  for (const s of solutions) {
    const blob = `${s.titleFa} ${s.summaryFa} ${s.challengesFa} ${s.offeringsFa}`;
    if (norm(blob).includes(q)) {
      hits.push({
        title: s.titleFa,
        href: `/solutions/${s.slug}`,
        excerpt: s.summaryFa,
        type: "solution",
      });
    }
  }

  for (const p of projects) {
    const blob = `${p.titleFa} ${p.summaryFa} ${p.sectorFa} ${p.regionFa}`;
    if (norm(blob).includes(q)) {
      hits.push({
        title: p.titleFa,
        href: `/projects/${p.slug}`,
        excerpt: p.summaryFa,
        type: "project",
      });
    }
  }

  for (const post of posts) {
    const blob = `${post.titleFa} ${post.excerptFa}`;
    if (norm(blob).includes(q)) {
      hits.push({
        title: post.titleFa,
        href: `/blog/${post.slug}`,
        excerpt: post.excerptFa,
        type: "blog",
      });
    }
  }

  return hits.slice(0, limit);
}

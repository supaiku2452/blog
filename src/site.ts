import { getCollection } from "astro:content";

export const SITE = {
  title: "janjan's tech blog",
  description: "janjanの技術ブログ",
  author: "janjan",
  summary:
    "who web developer like full-stack engineer and interested in react/typescript/javascript/and more...",
  github: "https://github.com/supaiku2452",
  twitter: "https://twitter.com/supaiku2452",
};

export async function getPosts() {
  const posts = await getCollection("blog");
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export function formatDate(date: Date) {
  return date.toISOString().slice(0, 10);
}

export const postPath = (id: string) => `/${id}/`;
export const tagPath = (tag: string) => `/tags/${tag}/`;

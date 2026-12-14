import { stegaClean } from "next-sanity";

export const postHref = (slug?: string | null) => `/blog/${stegaClean(slug) ?? ""}`;

const dateFormat = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export const formatDate = (date: string) => dateFormat.format(new Date(stegaClean(date)));

// About 200 words of 6 characters (with the space) a minute.
export const readingMinutes = (characters?: number | null) => Math.max(1, Math.round((characters ?? 0) / 1200));

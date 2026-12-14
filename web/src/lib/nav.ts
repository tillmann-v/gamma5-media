// Marks the link of the page you are on. Links to a section of the home page ("/#faq") are never marked.
export function ariaCurrent(pathname: string, href: string) {
  if (href.includes("#")) return undefined;
  if (pathname === href) return "page" as const;
  // A case or a post belongs to its section: /work/<slug> marks "Work".
  return pathname.startsWith(`${href}/`) ? ("true" as const) : undefined;
}

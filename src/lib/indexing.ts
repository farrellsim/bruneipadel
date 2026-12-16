/**
 * Search engines may index the site only when ALLOW_INDEXING is "true".
 *
 * The prototype on bruneipadel.vercel.app leaves it unset, so Google never
 * lists it next to the live bruneipadelleague.com. Set it in Vercel when the
 * site moves to that domain.
 */
export function indexingAllowed(env: Record<string, string | undefined> = process.env): boolean {
  return env.ALLOW_INDEXING === "true";
}

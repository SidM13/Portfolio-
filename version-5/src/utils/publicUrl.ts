/** Resolve a file in /public against the deploy base (/Portfolio-V3/). */
export function publicUrl(path: string): string {
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;
}

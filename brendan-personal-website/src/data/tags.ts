// Single source of truth for changelog tags.
// Add a tag here first, then use its id in changelog.ts entries.
export const TAGS = [
  { id: "career", label: "career" },
  { id: "side-projects", label: "side-projects" },
  { id: "leisure", label: "leisure" },
] as const;

export type TagId = (typeof TAGS)[number]["id"];

export const TAG_IDS = new Set<TagId>(TAGS.map((t) => t.id));

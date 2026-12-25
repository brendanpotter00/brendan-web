// Adding a project = one object here (newest first).
// links: { label: url } pairs rendered in order.
export interface Project {
  name: string;
  description: string;
  links: Record<string, string>;
}

export const PROJECTS: Project[] = [
  {
    name: "onesecondswe.dev",
    description:
      "Candidate-first job portal. AI classification + alerts; your own personal recruiter.",
    links: { live: "https://onesecondswe.dev" },
  },
  {
    name: "Spotify Uncovered",
    description:
      "Web app that analyzes and visualizes your Spotify metadata. Led a 5-person team.",
    links: {
      live: "https://brendanpotter00.github.io/Spotify_Uncovered_v2/",
      repo: "https://github.com/brendanpotter00/Spotify_Uncovered_v2",
    },
  },
  {
    name: "Market Predictor",
    description:
      "Neural network predicting next-day stock closes from 60 days of history.",
    links: { repo: "https://github.com/brendanpotter00/Stock-Price-Predictor" },
  },
];

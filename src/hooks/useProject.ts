import data from "@/data/project.json";
import type { Project } from "@/types/project";

// Plain accessor today; swap the body for a fetch/context later without touching components.
// The cast is needed because TypeScript widens the JSON's string literals (e.g. kind: "tour").
export function useProject(): Project {
  return data as Project;
}

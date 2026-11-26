import data from "virtual:portfolio";
import { parsePortfolio } from "./parse.ts";

export type { Experience, ExternalLink, Portfolio, Profile, Project, SectionId, SkillGroup, TechName } from "./types.ts";

export const portfolio = parsePortfolio(data);

import data from "virtual:portfolio";
import { parsePortfolio } from "./parse.ts";

export type {
  CalendarDate,
  Certification,
  PortfolioEvent,
  Experience,
  Highlight,
  ExternalLink,
  Note,
  Portfolio,
  Post,
  Profile,
  Project,
  PublishStatus,
  SectionId,
  SkillGroup,
  Stat,
  TechName,
  YearMonth,
} from "./types.ts";

export const portfolio = parsePortfolio(data);

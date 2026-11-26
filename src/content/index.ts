import data from "virtual:portfolio";
import { parsePortfolio } from "./parse.ts";

export type {
  CalendarDate,
  Certification,
  PortfolioEvent,
  Experience,
  ExternalLink,
  Note,
  Portfolio,
  Post,
  Profile,
  Project,
  PublishStatus,
  SectionId,
  SkillGroup,
  TechName,
  YearMonth,
} from "./types.ts";

export const portfolio = parsePortfolio(data);

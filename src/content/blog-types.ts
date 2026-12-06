import type { BiString } from "./detail-types";

// A block of article body content. `html` fields carry trusted, hand-authored
// markup (just <strong>/<em> inline formatting, ported verbatim from the
// original article HTML) — never user input — rendered via
// dangerouslySetInnerHTML, the same trusted-HTML pattern already used for
// footer_title elsewhere in this project.
export type BlogBlock =
  | { type: "p"; html: BiString }
  | { type: "callout"; html: BiString }
  | { type: "ul"; items: BiString[] };

export interface BlogSection {
  id: string;
  heading: BiString;
  blocks: BlogBlock[];
}

export interface BlogPost {
  slug: string;
  category: BiString;
  date: BiString;
  readTime: BiString;
  title: BiString;
  lead: BiString;
  sections: BlogSection[];
}

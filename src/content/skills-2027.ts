// Findings from the World Economic Forum's Future of Jobs Report 2027 (published
// December 2026), shown as slides on the home page. Every number below is read
// from the report itself; `source` says where. The wording is ours. Check a
// figure against the PDF before changing it, and keep the count small enough
// that the slides stay a teaser, not a summary of the report.
export const SKILLS_REPORT = {
  title: "Future of Jobs Report 2027",
  publisher: "World Economic Forum",
  url: "https://reports.weforum.org/docs/WEF_Future_of_Jobs_Report_2027.pdf",
};

export type SkillSlide = {
  stat: string;
  kicker: string; // two or three words above the number
  text: string;
  source: string; // where in the report the number appears
  learn?: { course: string; lesson?: string }; // where to learn it here
};

export const skillSlides: SkillSlide[] = [
  {
    stat: "53%",
    kicker: "The top core skill",
    text: "of surveyed employers call AI literacy a core skill for their workforce in 2027. AI skills now head the ranking of 34.",
    source: "Figure 3.3",
    learn: { course: "ai-foundations" },
  },
  {
    stat: "52%",
    kicker: "Second on the list",
    text: "name AI, automation and data application as core. The report ties it to being able to build and deploy AI, not only to understand it.",
    source: "Figure 3.3 and section 3.2",
    learn: { course: "build-with-llm-apis" },
  },
  {
    stat: "7 of 10",
    kicker: "Not only technical",
    text: "of the leading core skills are non-technical: resilience, analytical thinking, creativity, collaboration, curiosity and leadership.",
    source: "Executive summary",
    learn: { course: "ai-solution-designer" },
  },
  {
    stat: "82%",
    kicker: "Still rising",
    text: "of employers expect AI literacy to be used more by 2032. For AI, automation and data application the figure is 80%.",
    source: "Figure 3.6",
  },
  {
    stat: "7 hours",
    kicker: "Quick to start",
    text: "is the estimated time to reach beginner level in AI literacy, and about 20 to reach advanced. Applying AI takes longer: about 136 hours to beginner level.",
    source: "Box 3.2, Coursera data",
    learn: { course: "ai-foundations" },
  },
  {
    stat: "27%",
    kicker: "Security counts",
    text: "of employers call cybersecurity and networks a core skill, and it ranks third among the skills expected to grow fastest by 2032.",
    source: "Figures 3.3 and 3.6",
    learn: { course: "agents-fundamentals", lesson: "safety-and-control" },
  },
  {
    stat: "13%",
    kicker: "A shift, not an end",
    text: "call programming a core skill, down from 17% in the previous edition. The report notes it still takes the second-largest share of learning time on Coursera.",
    source: "Section 3.2 and Box 3.2",
    learn: { course: "python-and-data-essentials" },
  },
];

// Recent happenings in AI, shown on /news and as a teaser on the home page.
// A weekly job drafts new entries here for review. Keep every entry factual,
// written in our own words, dated by when the source published, and linked to
// the original. Prefer the lab's own page over press coverage.
// image is the article's own preview image (the og:image its page declares),
// shown as the thumbnail. Copy it from the page, never invent one; leave it out
// when the page has none and the site draws an illustration instead.
export type NewsCategory = "models" | "open" | "ideas" | "business" | "policy";

export type NewsItem = {
  date: string; // YYYY-MM-DD, when the source published
  category: NewsCategory;
  title: string;
  summary: string;
  source: string; // who published it, shown next to the link
  url: string;
  image?: string;
  learn?: { course: string; lesson: string }; // the lesson that explains the idea
};

export const newsCategories: Record<NewsCategory, { label: string; color: string }> = {
  models: { label: "Frontier models", color: "#10b981" },
  open: { label: "Open models", color: "#38bdf8" },
  ideas: { label: "Research & ideas", color: "#a78bfa" },
  business: { label: "Business", color: "#fbbf24" },
  policy: { label: "Policy & safety", color: "#f472b6" },
};

// The day the list was last reviewed, shown at the top of the page.
export const newsReviewed = "2026-12-14";

export const news: NewsItem[] = [
  {
    date: "2026-12-11",
    category: "models",
    title: "OpenAI releases GPT-6.3 Astra",
    summary:
      "OpenAI released GPT-6.3 Astra as its new flagship model. It can take in audio and video directly rather than through transcripts and still frames, and adds a “persistent mode” in Codex and the Responses API that lets it work on one request for hours. API prices are unchanged from GPT-6.2 Astra; the benchmark comparisons are OpenAI’s own.",
    source: "OpenAI",
    url: "https://openai.com/index/introducing-gpt-6-3-astra",
    image: "https://cdn.openai.com/mdx-assets/53ee3208-92f2-4220-bf6a-045fcc4ed950/d04bac52-f7d9-4cdb-8046-d4de651ee1ea.318c52cd.jpg",
    learn: { course: "agents-fundamentals", lesson: "planning-and-memory" },
  },
  {
    date: "2026-12-10",
    category: "policy",
    title: "Anthropic raises its misalignment and AI R&D risk ratings",
    summary:
      "Anthropic published two updates to its August 2026 Risk Report. It now rates catastrophic misalignment risk “low” but higher than in August, and AI R&D automation risk “uncertain” rather than “low”. It says it has delayed pretraining of its next frontier model until January while it works on security and alignment. These are Anthropic’s own assessments.",
    source: "Anthropic",
    url: "https://www.anthropic.com/news/risk-report-updates",
    image: "https://assets.claude.com/b045a1480ff2256200b6f35aa7ed5cf75a3fda97.jpg",
    learn: { course: "evaluate-and-use-ai-responsibly", lesson: "oversight-and-governance" },
  },
  {
    date: "2026-12-10",
    category: "policy",
    title: "Google’s SynthID Detector now reads C2PA content credentials",
    summary:
      "Google says SynthID Detector now checks uploaded images, video and audio for C2PA Content Credentials as well as SynthID watermarks from Google and partners such as OpenAI, NVIDIA and Apple. Google Cloud also made its Verify AI API generally available for images. Both are tools for checking where AI-generated media came from.",
    source: "Google",
    url: "https://blog.google/innovation-and-ai/technology/ai/new-updates-to-synthid-detector/",
    image: "https://storage.googleapis.com/gweb-uniblog-publish-prod/images/SynthID_Detector_-_Content_Credentials.max-1440x810.png",
  },
  {
    date: "2026-12-09",
    category: "policy",
    title: "OpenAI estimates the water and power behind a ChatGPT query",
    summary:
      "OpenAI published its own estimate, based on real requests and data-center records from July 2026, of the electricity and water used to answer ChatGPT and Codex queries. It reports a median query at 0.33 watt-hours, with usage depending heavily on the task, and publishes a technical report with its methods and limits. It is a company self-study, so treat the figures as OpenAI’s.",
    source: "OpenAI",
    url: "https://openai.com/index/how-much-water-and-electricity-does-ai-use",
    image: "https://images.ctfassets.net/kftzwdyauwt9/7Aae6wokZ2a4HDnvg2n2sD/a3684220c0b37e946e680650fa819426/how-much-water-and-electricity-does-ai-use-social.png?w=1600&h=900&fit=fill",
  },
  {
    date: "2026-11-05",
    category: "models",
    title: "Google releases Gemini Omni 1.2 Flash for video generation",
    summary:
      "Google says Gemini Omni 1.2 Flash is now generally available in the Gemini API and Gemini for business. It generates and edits video clips up to 15 seconds (up from 10 in Omni 1.1), supports editing a clip across several conversational turns, and is priced 30% lower, at $0.07 per second for 720p video. The quality improvements are Google’s own claims.",
    source: "Google",
    url: "https://blog.google/innovation-and-ai/technology/developers-tools/introducing-gemini-omni-1-2-flash/",
    image: "https://storage.googleapis.com/gweb-uniblog-publish-prod/images/gemini-omni-1.2_FZLql41.width-1300.png",
  },
  {
    date: "2026-11-04",
    category: "policy",
    title: "Google shares how it evaluates AI for health",
    summary:
      "Google published a whitepaper, written with two outside health experts, on evaluating AI used for health needs across accuracy, safety and usefulness. It combines closed-question benchmarks, automated raters and expert human review, and covers both common and high-risk scenarios. A useful template for anyone who has to test an AI system in a sensitive domain.",
    source: "Google",
    url: "https://blog.google/innovation-and-ai/technology/health/evaluating-health-ai-at-scale/",
    image: "https://storage.googleapis.com/gweb-uniblog-publish-prod/images/Health_AI_Evals_inline.max-1440x810.png",
    learn: { course: "evaluate-and-use-ai-responsibly", lesson: "evals-you-can-trust" },
  },
  {
    date: "2026-10-30",
    category: "ideas",
    title: "Trending: models that only use part of themselves",
    summary:
      "Mistral Large 4 is listed at about 1 trillion parameters with 52 billion active, and Meta’s new open model is reported at 816 billion with 42 billion active. Both quote a total and an “active” size, the mark of a mixture-of-experts design: only a few expert sub-networks run for each token, so a huge model costs far less to run.",
    source: "Mistral",
    url: "https://mistral.ai/news/mistral-large-4/",
    learn: { course: "ai-foundations", lesson: "how-llms-work" },
  },
  {
    date: "2026-10-30",
    category: "ideas",
    title: "Google gets a first AI response from a chip in orbit",
    summary:
      "Google Research says its Project Suncatcher prototype satellite sent back the first AI response from a data-center-class TPU in space, which the team calls its “Hello World” milestone. It is an early test of running AI compute off the ground.",
    source: "Google",
    url: "https://blog.google/innovation-and-ai/models-and-research/google-research/project-suncatcher-satellite-response/",
    image: "https://i.ytimg.com/vi_webp/epqzfAi16us/maxresdefault.webp",
  },
  {
    date: "2026-10-30",
    category: "policy",
    title: "OpenAI on how websites can signal AI training preferences",
    summary:
      "OpenAI published its approach to making it easier for website owners to say whether their content may be used to train AI. The question of who controls training data is one to watch if you build on or publish web content.",
    source: "OpenAI",
    url: "https://openai.com/index/helping-websites-express-ai-training-preferences",
    learn: { course: "evaluate-and-use-ai-responsibly", lesson: "privacy-and-data" },
  },
  {
    date: "2026-10-29",
    category: "policy",
    title: "OpenAI publishes an updated Model Spec",
    summary:
      "OpenAI released a new version of its Model Spec, the public document describing how its models are meant to behave. The same week it also wrote about how it detects misalignment in frontier models.",
    source: "OpenAI",
    url: "https://openai.com/index/updated-model-spec",
    learn: { course: "evaluate-and-use-ai-responsibly", lesson: "oversight-and-governance" },
  },
  {
    date: "2026-10-28",
    category: "models",
    title: "Google announces Gemini 4 Carbon",
    summary:
      "Google calls Gemini 4 Carbon its strongest model, with state-of-the-art cybersecurity and long-horizon capabilities. Long-horizon means staying on task over many steps, which is what agents depend on.",
    source: "Google",
    url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-carbon/",
    image: "https://storage.googleapis.com/gweb-uniblog-publish-prod/images/gemini_carbon_102726_social_share.width-1300.png",
    learn: { course: "agents-fundamentals", lesson: "the-agent-loop" },
  },
  {
    date: "2026-10-28",
    category: "business",
    title: "OpenAI and ServiceNow expand their partnership",
    summary:
      "OpenAI and ServiceNow announced a wider partnership covering enterprise workflows, one more sign of AI labs working through the software companies that businesses already use.",
    source: "OpenAI",
    url: "https://openai.com/index/openai-servicenow-partnership-expansion",
  },
  {
    date: "2026-10-26",
    category: "business",
    title: "Anthropic files for an IPO",
    summary:
      "Anthropic filed an S-1 with the US SEC for a proposed initial public offering, planning to list on Nasdaq under the symbol ANT. The registration is not yet effective, and the number of shares and price range have not been set.",
    source: "Anthropic",
    url: "https://www.anthropic.com/news/s1-sec",
    image: "https://www-cdn.anthropic.com/images/4zrzovbb/website/6d4a0d28992ade92d6fa63646fd9c9d318245c6c-2400x1260.jpg",
  },
];

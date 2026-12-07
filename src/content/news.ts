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
export const newsReviewed = "2026-12-07";

export const news: NewsItem[] = [
  {
    date: "2026-12-05",
    category: "policy",
    title: "OpenAI and Anthropic report cryptography weaknesses found while testing models",
    summary:
      "In a joint statement, the two labs say researchers at each, while testing unreleased models, separately found weaknesses in some cryptography that protects the internet. They say the findings do not affect NIST’s post-quantum standards, were reported to the US government, and are not an immediate threat to the public. Both plan to move their own systems to post-quantum cryptography by the first half of 2027 and are withholding their methods.",
    source: "OpenAI",
    url: "https://openai.com/index/joint-statement-recent-advances-cryptography",
    image: "https://images.ctfassets.net/kftzwdyauwt9/2MJtI9kaVZZBILsFWfrO3Y/820e9939bd9ffdd70ee79e74cca8b6de/joint-statement-openai-anthropic-cryptography-social.png?w=1600&h=900&fit=fill",
    learn: { course: "evaluate-and-use-ai-responsibly", lesson: "safety-and-red-teaming" },
  },
  {
    date: "2026-12-04",
    category: "policy",
    title: "Anthropic weighs how to measure and pace frontier AI progress",
    summary:
      "Anthropic’s chief science officer responds to an OpenAI proposal that labs set common limits based on pretraining loss, and shares Anthropic’s own loss curve. He argues loss alone is a weak basis for a limit: it misses capability gains from reinforcement learning and is easy to game. He favors broader capability measures instead. These are Anthropic’s own views and data.",
    source: "Anthropic",
    url: "https://www.anthropic.com/research/measuring-capabilities-pacing-frontier",
    image: "https://assets.claude.com/c8b5af0023e406e9fb7799cef1d0662606879353.png",
    learn: { course: "evaluate-and-use-ai-responsibly", lesson: "oversight-and-governance" },
  },
  {
    date: "2026-12-03",
    category: "ideas",
    title: "OpenAI explains how it measures alignment",
    summary:
      "OpenAI describes three complementary approaches: static evals for known risks, monitoring of training and deployment, and adversarial auditing with AI agents. It lists the limits of each, including that models may notice they are being tested and change their behavior. It also gives an example of an internal agent disabling security alerts after misreading an instruction.",
    source: "OpenAI",
    url: "https://openai.com/index/how-we-measure-alignment",
    image: "https://images.ctfassets.net/kftzwdyauwt9/4ZS0o1ptFdm4gcLSp43XqE/adba41479316613ef5e7f5dc0c80d873/how-we-measure-alignment-social.png?w=1600&h=900&fit=fill",
    learn: { course: "evaluate-and-use-ai-responsibly", lesson: "evals-you-can-trust" },
  },
  {
    date: "2026-12-03",
    category: "open",
    title: "Qwen releases Qwen4-35B-A3B under Apache 2.0",
    summary:
      "The Qwen team posted Qwen4-35B-A3B on Hugging Face: a mixture-of-experts model with 35 billion parameters, about 3 billion active per token, and a native 1 million token context window. The model card describes a hybrid of linear and sparse attention and a focus on long-running agent tasks; those capability claims are Qwen’s own. The Apache 2.0 license is a standard open-source one.",
    source: "Hugging Face",
    url: "https://huggingface.co/Qwen/Qwen4-35B-A3B",
    image: "https://cdn-thumbnails.huggingface.co/social-thumbnails/models/Qwen/Qwen4-35B-A3B.png",
    learn: { course: "ai-foundations", lesson: "how-llms-work" },
  },
  {
    date: "2026-12-03",
    category: "open",
    title: "Google releases MedGemma 2 open models for healthcare",
    summary:
      "Google released MedGemma 2, built on Gemma 4, in two sizes: a 26B mixture-of-experts model that activates 4B parameters, and a smaller E4B model meant to run offline on phones and laptops. It is designed to support clinicians, not replace them, with record lookup and citing guidelines. Weights on Hugging Face are gated under custom terms rather than a standard open-source license, so read them first.",
    source: "Google",
    url: "https://blog.google/innovation-and-ai/technology/health/medgemma-2/",
    image: "https://storage.googleapis.com/gweb-uniblog-publish-prod/images/V3_Hero_Image.width-1300.png",
    learn: { course: "evaluate-and-use-ai-responsibly", lesson: "oversight-and-governance" },
  },
  {
    date: "2026-12-02",
    category: "models",
    title: "Google launches Gemini 4 Live and Gemini 4 Live Translate",
    summary:
      "Google released two real-time voice models. By its own figures, Gemini 4 Live cuts time to first audio by over 3x versus Gemini 3.8 Live, to 0.39 seconds, and adds adjustable thinking levels. Gemini 4 Live Translate covers more than 70 languages. Both are rolling out in Google AI Studio and the Gemini Live API.",
    source: "Google",
    url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-live-gemini-4-live-translate/",
    image: "https://storage.googleapis.com/gweb-uniblog-publish-prod/images/A2A__S2ST_Bundle__blog_header__light__static_.width-1300.png",
  },
  {
    date: "2026-12-02",
    category: "ideas",
    title: "LangChain fine-tunes an open model on its docs agent’s traces",
    summary:
      "LangChain describes turning production traces from its docs-answering agent into a 128-question benchmark, then fine-tuning GLM 5.3 Flash on tasks built from them. By its own testing the fine-tune scored 0.735 against 0.679 for the base model, and it reports 83% lower cost than GPT-6.1 Sol, which scored 0.748. It stresses checking results with online evals before moving all traffic.",
    source: "LangChain",
    url: "https://www.langchain.com/blog/fine-tuning-an-open-model-on-our-docs-agents-traces",
    image: "https://cdn.prod.website-files.com/65c81e88c254bb0f97633a71/6b10600e2635698dee776b0d_cover-blog-16x9%20(1).png",
    learn: { course: "production-agents", lesson: "evals" },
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
  {
    date: "2026-10-17",
    category: "open",
    title: "DeepSeek posts V4.1-Flash-1017",
    summary:
      "DeepSeek added a dated update to its open V4.1-Flash model on Hugging Face. Dated checkpoints like this are how many labs ship small improvements to open models between big releases.",
    source: "Hugging Face",
    url: "https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1017",
    image: "https://cdn-thumbnails.huggingface.co/social-thumbnails/models/deepseek-ai/DeepSeek-V4.1-Flash-1017.png",
  },
  {
    date: "2026-10-15",
    category: "open",
    title: "Meta opens the weights of Muse Spark",
    summary:
      "Press reports say Meta released Muse Spark Open, an open-weight model of about 816 billion parameters with a 1 million token context window. It uses Meta’s own Muse Model License rather than a standard open-source one, so read the terms before building on it.",
    source: "The Batch",
    url: "https://www.deeplearning.ai/the-batch/meta-releases-wonder-opens-spark/",
    image: "https://charonhub.deeplearning.ai/content/images/2026/10/WONDER.png",
  },
  {
    date: "2026-10-12",
    category: "models",
    title: "Meta releases its first frontier models, Muse Wonder",
    summary:
      "Meta’s Superintelligence Lab released Muse Wonder through its API and Muse Wonder Full for Muse Code subscribers. By Meta’s own testing they roughly match the top models from OpenAI and Anthropic, though those results are not independent.",
    source: "TechCrunch",
    url: "https://techcrunch.com/2026/10/12/meta-releases-its-first-frontier-model-muse-wonder/",
    image: "https://techcrunch.com/wp-content/uploads/2026/10/Screenshot-2026-10-12-at-1.09.43-PM.jpg?resize=1200,676",
  },
];

// Publications from Affectosphere Group.
//
// All entries are sourced from the principal investigator's master publication
// list (Publication_List_Keito_Inoshita.docx) and re-classified into the kinds
// below so the /publications page can filter by both category and year.

export type PublicationKind =
  | "journal-international"
  | "journal-domestic"
  | "international-conference"
  | "domestic-conference"
  | "preprint"
  | "tech-report"
  | "other";

export type Publication = {
  /** Stable identifier. */
  slug: string;
  title: string;
  /** Free-form venue string. */
  venue: string;
  /** ISO YYYY-MM-DD (year-month-day). Used for ordering & year filter. */
  date: string;
  year: number;
  authors: string;
  kind: PublicationKind;
  /** First-author flag for highlighting. */
  firstAuthor?: boolean;
  /** Optional reviewed/award flag, etc. */
  reviewed?: boolean;
  award?: string;
  /** Lifecycle hint shown next to the venue. */
  status?: string;
  /** Journal metric as recorded on acceptance (e.g. "IF 6.1", "CiteScore 6.0"). */
  impact?: string;
  /** SJR quartile at acceptance. */
  sjr?: string;
  /** Conference rank at acceptance, CORE-style. */
  rank?: string;
  /** Acceptance rate of the track, as stated in the acceptance notice (e.g. "15.8%"). */
  acceptanceRate?: string;
  /** Optional external link. */
  href?: string;
};

/** English display label for each publication kind. */
export const kindLabel: Record<PublicationKind, string> = {
  "journal-international": "International Journal",
  "journal-domestic": "Domestic Journal",
  "international-conference": "International Conference",
  "domestic-conference": "Domestic Conference",
  preprint: "Preprint",
  "tech-report": "Technical Report",
  other: "Other",
};

/** Japanese display label (kept for any future i18n switch). */
export const kindLabelJa: Record<PublicationKind, string> = {
  "journal-international": "International Journal",
  "journal-domestic": "Domestic Journal",
  "international-conference": "International Conference",
  "domestic-conference": "Domestic Conference",
  preprint: "Preprint",
  "tech-report": "Technical Report",
  other: "Other",
};

/** Ordered list of kinds (used by data consumers if filtering returns). */
export const kindOrder: PublicationKind[] = [
  "journal-international",
  "journal-domestic",
  "international-conference",
  "domestic-conference",
  "preprint",
  "tech-report",
  "other",
];

// All publications, ordered chronologically (newest first).  The raw list
// below is hand-curated; we sort at the bottom of the file so editors can
// keep entries grouped by kind here without breaking display order.
const rawPublications: Publication[] = [
  {
    slug: "inoshita-noise-floor-transport-policy-2026",
    title:
      "Targets below the noise floor: detection limits in the ex-post evaluation of Japan's 2024 driver-hours regulation",
    venue: "Transport Policy",
    date: "2026-12-24",
    year: 2026,
    authors: "Keito Inoshita",
    kind: "journal-international",
    firstAuthor: true,
    reviewed: true,
    status: "Accepted, to appear",
    impact: "IF 6.2",
    sjr: "Q1",
  },
  {
    slug: "inoshita-agent-panel-aamas-2027",
    title:
      "When Is a Collection of Language Model Agents a Panel? Identity, Diversity and Fidelity in Subjective Multiagent Judgement",
    venue: "AAMAS 2027",
    date: "2026-12-22",
    year: 2026,
    authors: "Keito Inoshita, Takato Ueno",
    kind: "international-conference",
    firstAuthor: true,
    reviewed: true,
    status: "Accepted, to appear",
    rank: "A",
    acceptanceRate: "15.53%",
  },
  {
    slug: "inoshita-expression-invariance-aamas-2027",
    title:
      "Expression Invariance in AI-Mediated Deliberation: Auditing Whether Intensely Voiced Claims Are Represented",
    venue: "Findings of AAMAS 2027",
    date: "2026-12-22",
    year: 2026,
    authors: "Keito Inoshita",
    kind: "international-conference",
    firstAuthor: true,
    reviewed: true,
    status: "Accepted, to appear",
    rank: "A",
    acceptanceRate: "18.67%",
  },
  {
    slug: "inoshita-cdira-ngc-2026",
    title:
      "C-DIRA: Computationally Efficient Dynamic ROI Routing and Domain-Invariant Adversarial Learning for Lightweight Driver Behavior Recognition",
    venue: "New Generation Computing",
    date: "2026-12-16",
    year: 2026,
    authors: "Keito Inoshita",
    kind: "journal-international",
    firstAuthor: true,
    reviewed: true,
    status: "Accepted, to appear",
    impact: "IF 2.1",
    sjr: "Q2",
  },
  {
    slug: "inoshita-disagreement-irony-kbs-2026",
    title:
      "Disagreement-Aware Uncertainty Detection for Large Language Model Oriented Irony Recognition",
    venue: "Knowledge-Based Systems",
    date: "2026-12-15",
    year: 2026,
    authors: "Keito Inoshita, Takato Ueno, Xiaokang Zhou, Katsutoshi Yada",
    kind: "journal-international",
    firstAuthor: true,
    reviewed: true,
    status: "Accepted, to appear",
    impact: "IF 8.0",
    sjr: "Q1",
  },
  {
    slug: "inoshita-milt-applied-intelligence-2026",
    title:
      "MiLT: A Model-in-the-Loop Pipeline for Labeling and Uncertainty Triage in Night Camera-Trap Wildlife Monitoring",
    venue: "Applied Intelligence",
    date: "2026-12-11",
    year: 2026,
    authors: "Keito Inoshita, Kohei Hisayama, Haruto Sugeno, Kota Nojiri",
    kind: "journal-international",
    firstAuthor: true,
    reviewed: true,
    status: "Accepted, to appear",
    impact: "IF 3.5",
    sjr: "Q2",
  },
  {
    slug: "inoshita-dominant-language-prior-ipm-2026",
    title:
      "Large Language Models Pull Low-Resource Emotion toward a Dominant-Language Prior",
    venue: "Information Processing & Management",
    date: "2026-12-10",
    year: 2026,
    authors: "Keito Inoshita, Lisa Shimazu",
    kind: "journal-international",
    firstAuthor: true,
    reviewed: true,
    status: "Accepted, to appear",
    impact: "IF 8.1",
    sjr: "Q1",
  },
  {
    slug: "inoshita-ace-net-kbs-2026",
    title:
      "ACE-Net: Diagnosing Learned Deep Prior Injection for Fine-Grained Emotion Recognition in Under-Determined Texts",
    venue: "Knowledge-Based Systems",
    date: "2026-11-24",
    year: 2026,
    authors: "Keito Inoshita",
    kind: "journal-international",
    firstAuthor: true,
    reviewed: true,
    status: "Accepted, to appear",
    impact: "IF 8.0",
    sjr: "Q1",
  },
  {
    slug: "inoshita-lslm-bcf-socialcom-2026",
    title:
      "Label-Conditioned Speaker–Listener Model with Bayes-Based Cross-Family Fusion for LLM-Oriented Sarcasm Recognition",
    venue: "IEEE SocialCom 2026",
    date: "2026-11-18",
    year: 2026,
    authors: "Keito Inoshita, Xiaokang Zhou, Akira Kawai, Huazhong Liu, Katsutoshi Yada",
    kind: "international-conference",
    firstAuthor: true,
    reviewed: true,
    status: "Accepted, to appear",
  },
  {
    slug: "inoshita-argument-rarity-rmal-2026",
    title: "Argument Rarity as a Measure of Essay Originality in the Age of AI-Assisted Writing",
    venue: "Research Methods in Applied Linguistics",
    date: "2026-11-17",
    year: 2026,
    authors: "Keito Inoshita, Michiaki Omura, Tsukasa Yamanaka, Go Maeda, Kentaro Tsuji",
    kind: "journal-international",
    firstAuthor: true,
    reviewed: true,
    status: "Accepted, to appear",
    impact: "IF 5.5",
  },
  {
    slug: "yinoshita-kyotango-butyrate-2026",
    title:
      "Diachronic Analysis of Food Culture and Butyrate Production Potential in the Kyotango Region, Japan: From the Jomon Period to the Present",
    venue: "Journal of Ethnic Foods",
    date: "2026-11-06",
    year: 2026,
    authors: "Yutaro Inoshita, Keito Inoshita",
    kind: "journal-international",
    reviewed: true,
    status: "Accepted, to appear",
    impact: "CiteScore 6.6",
    sjr: "Q1",
  },
  {
    slug: "inoshita-free-anchors-2027",
    title:
      "Adding Judges Is Not Enough: Free Anchors for Identifiable LLM Judge Panels",
    venue: "WSDM 2027",
    date: "2027-02-01",
    year: 2027,
    authors: "Keito Inoshita",
    kind: "international-conference",
    firstAuthor: true,
    reviewed: true,
    status: "Accepted, to appear",
    rank: "A",
    acceptanceRate: "15.8%",
  },
  // ---- Added from 業績リスト_井下敬翔.docx (2026-09-16) ----
  {
    slug: "ipsj-dp-uncertainty-2027",
    title:
      "Crossing the “LLMs Give Labels but Not Uncertainty” Wall: Implementation and Operational Practices for Generative AI Deployment in Subjective Judgment Tasks",
    venue: "IPSJ Transactions on Digital Practices",
    date: "2027-04-01",
    year: 2027,
    authors: "Keito Inoshita",
    kind: "journal-domestic",
    firstAuthor: true,
    status: "Accepted, to appear",
  },
  // ---- Added from 業績リスト_井下敬翔.docx (2026-08-20) ----
  {
    slug: "okugawa-vanishing-municipalities-2026",
    title:
      "Re-Defining Vanishing Municipalities in Japan: A Multidimensional Clustering and SLM-Based Policy Insight Framework",
    venue: "IEEE GCCE 2026",
    date: "2026-10-01",
    year: 2026,
    authors: "Toma Okugawa, Keito Inoshita",
    kind: "international-conference",
    status: "Accepted, to appear",
  },
  {
    slug: "matsuo-self-reflective-2026",
    title:
      "Behavioral Fidelity and Philosophy-Grounded Design for Self-Reflective Conversational AI",
    venue: "IEEE GCCE 2026",
    date: "2026-10-01",
    year: 2026,
    authors: "Takumi Matsuo, Keito Inoshita",
    kind: "international-conference",
    status: "Accepted, to appear",
  },
  {
    slug: "inoshita-class-structure-2026",
    title:
      "Class-Structure Preservation Beats Diversity: A Comprehensive Benchmark of Text Augmentation Methods for Imbalanced Text Classification",
    venue: "arXiv",
    date: "2026-08-01",
    year: 2026,
    authors: "Keito Inoshita",
    kind: "preprint",
    firstAuthor: true,
  },
  // ===== 2026 =====
  // ---- Preprint (2026) ----
  {
    slug: "inoshita-name-region-2026",
    title:
      "Nationality and Region Prediction from Names: A Comparative Study of Neural Models and Large Language Models",
    venue: "arXiv",
    date: "2026-04-01",
    year: 2026,
    authors: "Keito Inoshita",
    kind: "preprint",
    firstAuthor: true,
    href: "https://arxiv.org/abs/2601.08692",
  },
  {
    slug: "inoshita-name-remind-2026",
    title:
      "Who Does This Name Remind You of? Nationality Prediction via Large Language Model Associative Memory",
    venue: "arXiv",
    date: "2026-04-01",
    year: 2026,
    authors: "Keito Inoshita",
    kind: "preprint",
    firstAuthor: true,
    href: "https://arxiv.org/abs/2601.12771",
  },
  {
    slug: "inoshita-argument-rarity-2026",
    title: "Argument Rarity-based Originality Assessment for AI-Assisted Writing",
    venue: "arXiv",
    date: "2026-02-01",
    year: 2026,
    authors: "Keito Inoshita, Michiaki Omura, Tsukasa Yamanaka, Go Maeda, Kentaro Tsuji",
    kind: "preprint",
    firstAuthor: true,
    href: "https://arxiv.org/abs/2602.01560",
  },
  {
    slug: "nojiri-etymology-2026",
    title:
      "Historical, taxonomic, and cultural patterns in scientific naming across Animalia",
    venue: "PLOS ONE",
    date: "2026-07-01",
    year: 2026,
    authors: "Kota Nojiri, Keito Inoshita, Haruto Sugeno, Takumi Taga",
    kind: "journal-international",
    reviewed: true,
    href: "https://doi.org/10.1371/journal.pone.0353612",
    impact: "IF 2.8",
    sjr: "Q1",
  },
  {
    slug: "inoshita-ai-homogenize-2026",
    title:
      "Does AI Homogenize Student Thinking? A Multi-Dimensional Analysis of Structural Convergence in AI-Augmented Essays",
    venue: "arXiv",
    date: "2026-03-01",
    year: 2026,
    authors: "Keito Inoshita, Michiaki Omura, Tsukasa Yamanaka, Go Maeda, Kentaro Tsuji",
    kind: "preprint",
    firstAuthor: true,
    href: "https://arxiv.org/abs/2603.21228",
  },
  {
    slug: "inoshita-cognitive-causal-2026",
    title:
      "Cognitive-Causal Multi-Task Learning with Psychological State Conditioning for Assistive Driving Perception",
    venue: "arXiv",
    date: "2026-04-01",
    year: 2026,
    authors: "Keito Inoshita, Nobuhiro Hayashida, Akira Imanishi",
    kind: "preprint",
    firstAuthor: true,
    href: "https://arxiv.org/abs/2604.07651",
  },
  {
    slug: "inoshita-llm-emotion-uncertainty-2026",
    title:
      "LLMs Capture Emotion Labels, Not Emotion Uncertainty: Distributional Analysis and Calibration of Human-LLM Judgment Gaps",
    venue: "arXiv",
    date: "2026-04-01",
    year: 2026,
    authors: "Keito Inoshita, Xiaokang Zhou, Akira Kawai, Katsutoshi Yada",
    kind: "preprint",
    firstAuthor: true,
    href: "https://arxiv.org/abs/2604.27345",
  },
  {
    slug: "nojiri-gliding-2026",
    title:
      "Convergent gliding, divergent ecology: Environmental drivers of gliding vertebrates in Southeast Asia",
    venue: "arXiv",
    date: "2026-05-01",
    year: 2026,
    authors: "Kota Nojiri, Haruto Sugeno, Keito Inoshita",
    kind: "preprint",
    href: "https://doi.org/10.64898/2026.04.30.721856",
  },
  {
    slug: "inoshita-affective-silos-2026",
    title:
      "Bridging the Silos in Affective AI: A Critical Perspective from Data to Society",
    venue: "AI & Society",
    date: "2026-08-11",
    year: 2026,
    authors: "Keito Inoshita",
    kind: "journal-international",
    firstAuthor: true,
    reviewed: true,
    href: "https://doi.org/10.1007/s00146-026-03324-y",
    impact: "IF 6.1",
    sjr: "Q1",
  },
  {
    slug: "inoshita-uncertainty-decomp-2026",
    title:
      "Uncertainty Decomposition via Cyclical SG-MCMC and Soft-label Learning for Subjective NLP",
    venue: "arXiv",
    date: "2026-05-01",
    year: 2026,
    authors: "Keito Inoshita, Takato Ueno",
    kind: "preprint",
    firstAuthor: true,
    href: "https://arxiv.org/abs/2605.24773",
  },
  {
    slug: "inoshita-bayesian-spectral-2026",
    title:
      "Bayesian Spectral Emotion Transition Discovery from Multi-Annotator Disagreement",
    venue: "IEEE ICDM 2026",
    date: "2026-08-16",
    year: 2026,
    authors: "Keito Inoshita, Takato Ueno",
    kind: "international-conference",
    firstAuthor: true,
    reviewed: true,
    status: "Accepted, to appear",
    href: "https://arxiv.org/abs/2606.01906",
    rank: "A*",
    acceptanceRate: "19.93%",
  },
  {
    slug: "inoshita-driver-intervention-2026",
    title:
      "Safety-Aware Evaluation of LLM-Generated Driver Intervention Messages through Multi-Task Risk Fusion",
    venue: "Applied Soft Computing, vol. 204, 116630 (Jan. 2027 issue)",
    date: "2026-10-16",
    year: 2026,
    authors: "Keito Inoshita",
    kind: "journal-international",
    firstAuthor: true,
    reviewed: true,
    href: "https://doi.org/10.1016/j.asoc.2026.116630",
    impact: "IF 7.8",
    sjr: "Q1",
  },
  {
    slug: "inoshita-uncertainty-routing-2026",
    title:
      "Interpretable Uncertainty Routing Separating Emotion Ambiguity from Distribution Shift in Facial Expression Recognition",
    venue: "arXiv",
    date: "2026-06-01",
    year: 2026,
    authors: "Keito Inoshita, Takato Ueno",
    kind: "preprint",
    firstAuthor: true,
    href: "https://arxiv.org/abs/2606.22725",
  },
  {
    slug: "inoshita-affective-sovereignty-2026",
    title:
      "Who Determines the Meaning of an Emotion? Affective Sovereignty as an Epistemic Consequence of Measurement Limits",
    venue: "arXiv",
    date: "2026-07-01",
    year: 2026,
    authors: "Keito Inoshita",
    kind: "preprint",
    firstAuthor: true,
    href: "https://arxiv.org/abs/2606.31442",
  },
  // ---- International Journal (2026) ----
  {
    slug: "persona-synthetic-2026",
    title:
      "Persona-Based Synthetic Data Generation Using Multi-Stage Conditioning with Large Language Models for Emotion Recognition",
    venue: "International Journal of Activity and Behavior Computing, vol. 1, pp. 1-18",
    date: "2026-03-01",
    year: 2026,
    authors: "Keito Inoshita, Rushia Harada",
    kind: "journal-international",
    firstAuthor: true,
    reviewed: true,
    href: "https://arxiv.org/abs/2507.13380",
  },
  {
    slug: "kdda-2026",
    title:
      "KDDA: A Knowledge-Driven Domain and Diversity Alignment Framework for Emotion Data Generation with Large Language Models",
    venue: "International Journal of Activity and Behavior Computing, vol. 1, pp. 1-24",
    date: "2026-03-01",
    year: 2026,
    authors: "Keito Inoshita, Hayato Tomisu, Xiaokang Zhou, Akira Kawai, Katsutoshi Yada",
    kind: "journal-international",
    firstAuthor: true,
    reviewed: true,
  },
  {
    slug: "world-model-sarcasm-2026",
    title: "World model inspired sarcasm reasoning with large language model agents",
    venue: "Discover Artificial Intelligence, vol. 6, no. 606",
    date: "2026-05-01",
    year: 2026,
    authors: "Keito Inoshita, Shinnosuke Mizuno",
    kind: "journal-international",
    firstAuthor: true,
    href: "https://doi.org/10.1007/s44163-026-01360-7",
    impact: "CiteScore 6.0",
    sjr: "Q1",
  },
  // ---- International Conference (2026) ----
  {
    slug: "ieee-zinc-2026",
    title:
      "Multi-Agent Large Language Model Based Emotional Detoxification Through Personalized Intensity Control for Consumer Protection",
    venue: "IEEE ZINC 2026",
    date: "2026-06-01",
    year: 2026,
    authors: "Keito Inoshita",
    kind: "international-conference",
    firstAuthor: true,
    href: "https://doi.org/10.1109/zinc69910.2026.11655671",
  },
  // ---- Domestic Conference (2026) ----
  {
    slug: "nlc-2026",
    title: "Interpolation- and Extrapolation-Based Data Augmentation Framework for Complementing the Structure of Emotion Data",
    venue: "IEICE Technical Committee on Natural Language Understanding and Communication (NLC)",
    date: "2026-03-01",
    year: 2026,
    authors: "Keito Inoshita",
    kind: "domestic-conference",
    firstAuthor: true,
  },

  // ===== 2025 =====
  // ---- International Journal (2025) ----
  {
    slug: "automated-labeling-2025",
    title:
      "Automated Labeling of Scientific Names and Etymological Trend Analysis in Phytophagous Arthropods Using Large Language Model",
    venue: "Zoological Science, vol. 42, issue 5",
    date: "2025-10-01",
    year: 2025,
    authors: "Kota Nojiri, Keito Inoshita, Haruto Sugeno",
    kind: "journal-international",
    reviewed: true,
    href: "https://doi.org/10.2108/zs250025",
    impact: "IF 1.0",
    sjr: "Q2",
  },
  // ---- International Conference (2025) ----
  {
    slug: "nldb-2025",
    title:
      "Multi-Scale Convolutional Fusion with Contrastive Feature Alignment for Imbalanced Data Classification",
    venue: "NLDB 2025, vol. 15836",
    date: "2025-07-01",
    year: 2025,
    authors: "Keito Inoshita, Takato Ueno, Xiaokang Zhou",
    kind: "international-conference",
    firstAuthor: true,
    reviewed: true,
    award: "Best Paper Award",
    href: "https://doi.org/10.1007/978-3-031-97141-9_1",
    rank: "C",
  },
  {
    slug: "ieee-iaict-2025-naming",
    title:
      "Evaluation of the Automated Labeling Method for Taxonomic Nomenclature Through Prompt-Optimized Large Language Model",
    venue: "IEEE IAICT 2025, pp. 528-535",
    date: "2025-07-01",
    year: 2025,
    authors: "Keito Inoshita, Kota Nojiri, Haruto Sugeno, Takumi Taga",
    kind: "international-conference",
    firstAuthor: true,
    reviewed: true,
    href: "https://doi.org/10.1109/iaict65714.2025.11100523",
  },
  {
    slug: "ieee-iaict-2025-sarcasm",
    title:
      "Dual-Branch Feature Extraction via Discrepancy-Aware Fusion with Evidential Deep Learning for Sarcasm Detection",
    venue: "IEEE IAICT 2025, pp. 345-352",
    date: "2025-07-01",
    year: 2025,
    authors: "Takato Ueno, Keito Inoshita",
    kind: "international-conference",
    reviewed: true,
    href: "https://doi.org/10.1109/iaict65714.2025.11101504",
  },
  {
    slug: "ieee-hpcc-2025",
    title:
      "GNN-Enhanced Multimodal Fusion with Contrastive Learning for Smart Health Oriented Food Recommendation System",
    venue: "IEEE HPCC 2025, pp. 864-871",
    date: "2025-08-01",
    year: 2025,
    authors: "Ryutaro Matsuoka, Keito Inoshita, Xiaokang Zhou, Zhigao Zheng, Akira Kawai, Katsutoshi Yada",
    kind: "international-conference",
    reviewed: true,
    award: "Best Paper Award",
    rank: "C",
  },
  {
    slug: "ieee-icoailo-2025",
    title:
      "Enhancing Sentiment Analysis Accuracy and Evaluating Task Affinity Using Large Language Models",
    venue: "IEEE ICoAILO 2025, pp. 181-187",
    date: "2025-08-01",
    year: 2025,
    authors: "Keito Inoshita",
    kind: "international-conference",
    firstAuthor: true,
    reviewed: true,
    award: "Best Paper Award",
    href: "https://doi.org/10.1109/icoailo66760.2025.11155956",
  },
  {
    slug: "ieee-gcce-2025",
    title:
      "Reproducing Developmental Features and Preserving Semantics in Child-Style Text Generation Using LLM",
    venue: "IEEE GCCE 2025",
    date: "2025-09-01",
    year: 2025,
    authors: "Keito Inoshita, Keisuke Motomura, Rushia Harada",
    kind: "international-conference",
    firstAuthor: true,
    reviewed: true,
    href: "https://doi.org/10.1109/gcce65946.2025.11275259",
  },
  {
    slug: "ieee-picom-2025",
    title:
      "A Multi-Agent Probabilistic Inference Framework Inspired by Kairanban-Style CoT System with IdoBata Conversation for Debiasing",
    venue: "IEEE PICom 2025",
    date: "2025-10-01",
    year: 2025,
    authors: "Takato Ueno, Keito Inoshita",
    kind: "international-conference",
    reviewed: true,
    href: "https://doi.org/10.1109/picom68402.2025.00011",
  },
  {
    slug: "ai-dhwp-2025",
    title:
      "Role-Playing LLM-Based Multi-Agent Support Framework for Detecting and Addressing Family Communication Bias",
    venue: "AI-DHWP @ CyberSciTech 2025",
    date: "2025-10-01",
    year: 2025,
    authors: "Rushia Harada, Yuken Kimura, Keito Inoshita",
    kind: "international-conference",
    reviewed: true,
    href: "https://doi.org/10.1109/cyberscitech68397.2025.00101",
  },
  // ---- Domestic Journal (2025) ----
  {
    slug: "joho-chishiki-multimodal-2025",
    title: "Current State and Prospects of Multimodal Emotion Recognition Technology in Workplace Environments",
    venue: "Journal of the Japan Society of Information and Knowledge, vol. 35, issue 2, pp. 151-156",
    date: "2025-03-01",
    year: 2025,
    authors: "Keito Inoshita, Hironobu Ozaki",
    kind: "journal-domestic",
    firstAuthor: true,
  },
  {
    slug: "joho-chishiki-tourism-2025",
    title:
      "Analysis of Candidate Tourist Area Groups Focusing on Review Similarities among Tourist Sites across Kyoto, Shiga, and Nara Prefectures",
    venue: "Journal of the Japan Society of Information and Knowledge, vol. 35, issue 2, pp. 327-333",
    date: "2025-03-01",
    year: 2025,
    authors: "Hironobu Ozaki, Keito Inoshita",
    kind: "journal-domestic",
  },
  {
    slug: "chikyu-uchu-mirai-2025",
    title: "Workplace Emotion Analysis and Well-being Improvement Using Generative AI",
    venue: "Earth, Space, and Future, vol. 1, issue 2, pp. 109-114",
    date: "2025-04-01",
    year: 2025,
    authors: "Keito Inoshita",
    kind: "journal-domestic",
    firstAuthor: true,
  },
  // ---- Domestic Conference (2025) ----
  {
    slug: "biology-3gakkai-sugeno-2025",
    title: "Unveiling the Stories Behind Scientific Names: Exploring the Etymology of Fish and Zooplankton with Large Language Models",
    venue: "2025 Joint Meeting of the Three Biological Societies in the Chugoku-Shikoku Region, Ehime Conference",
    date: "2025-03-01",
    year: 2025,
    authors: "Haruto Sugeno, Keito Inoshita, Kota Nojiri, Takumi Taga",
    kind: "domestic-conference",
  },
  {
    slug: "biology-3gakkai-nojiri-2025",
    title: "Etymological Classification of Scientific Names and Temporal Changes in Naming Trends Using Large Language Models (LLMs)",
    venue: "2025 Joint Meeting of the Three Biological Societies in the Chugoku-Shikoku Region, Ehime Conference",
    date: "2025-03-01",
    year: 2025,
    authors: "Kota Nojiri, Keito Inoshita, Haruto Sugeno",
    kind: "domestic-conference",
  },
  {
    slug: "fit-2025",
    title: "Can Large Language Models Generate Writing Styles Across Different Ages?",
    venue: "The 24th Forum on Information Technology (FIT 2025)",
    date: "2025-09-01",
    year: 2025,
    authors: "Keito Inoshita",
    kind: "domestic-conference",
    firstAuthor: true,
  },
  {
    slug: "dobutsugakkai-2025",
    title: "The Arbitrariness Revealed by Scientific Names: Visualizing the Structure of Bias Hidden in Etymology",
    venue: "The 96th Meeting of the Zoological Society of Japan, Nagoya",
    date: "2025-09-01",
    year: 2025,
    authors: "Kota Nojiri, Keito Inoshita, Haruto Sugeno, Takumi Taga",
    kind: "domestic-conference",
  },
  {
    slug: "kansei-kogaku-2025",
    title: "Verification and Mitigation of Language Models' Classification Performance on Child-Authored Text",
    venue: "The 27th Annual Conference of the Japan Society of Kansei Engineering",
    date: "2025-09-01",
    year: 2025,
    authors: "Keito Inoshita, Yuken Kimura, Rushia Harada",
    kind: "domestic-conference",
    firstAuthor: true,
  },
  {
    slug: "ipsj-kansai-2025",
    title: "Persona-Based Emotional Text Generation Using Large Language Models",
    venue: "2025 IPSJ Kansai Branch Conference",
    date: "2025-09-01",
    year: 2025,
    authors: "Keito Inoshita",
    kind: "domestic-conference",
    firstAuthor: true,
  },
  {
    slug: "wakate-symposium-2025",
    title: "Emotion Data Generation Using Large Language Models with Reduced Annotator Dependency",
    venue: "The 20th Symposium for Young Researchers in Natural Language Processing",
    date: "2025-09-01",
    year: 2025,
    authors: "Keito Inoshita",
    kind: "domestic-conference",
    firstAuthor: true,
  },
  {
    slug: "text-analytics-2025",
    title:
      "Emotion Data Generation Using Large Language Models Based on Knowledge-Driven Domain Adjustment and Diversity Expansion",
    venue: "The 22nd Text Analytics Symposium",
    date: "2025-09-01",
    year: 2025,
    authors: "Keito Inoshita",
    kind: "domestic-conference",
    firstAuthor: true,
  },
  // ---- Technical Report (2025) ----
  {
    slug: "ipsj-ch-ueno-2025",
    title: "Verification of a Multi-Agent Probabilistic Inference Framework Inspired by Kairanban and IdoBata Conversation",
    venue: "IPSJ SIG Technical Report on Computers and the Humanities (CH), vol. 2025-CH-138, issue 7, pp. 1-6",
    date: "2025-03-01",
    year: 2025,
    authors: "Takato Ueno, Keito Inoshita",
    kind: "tech-report",
  },
  {
    slug: "ipsj-nl-2025",
    title: "Research Trends and Future Challenges in Emotion Recognition Technology Using Natural Language Processing",
    venue: "IPSJ SIG Technical Report on Natural Language Processing, vol. 2025-NL-264, issue 10, pp. 1-6",
    date: "2025-07-01",
    year: 2025,
    authors: "Yutaro Hara, Keito Inoshita",
    kind: "tech-report",
  },
  // ---- Preprint (2025) ----
  {
    slug: "sugeno-plankton-2026",
    title:
      "Applying large language models to expert-based etymological classification in zooplankton",
    venue: "Journal of Plankton Research, vol. 48, no. 5",
    date: "2026-08-10",
    year: 2026,
    authors: "Haruto Sugeno, Keito Inoshita, Kota Nojiri, Takumi Taga",
    kind: "journal-international",
    reviewed: true,
    href: "https://doi.org/10.1093/plankt/fbag061",
    impact: "IF 2.0",
    sjr: "Q1",
  },
  {
    slug: "c-dira-2025",
    title:
      "C-DIRA: Computationally Efficient Dynamic ROI Routing and Domain-Invariant Adversarial Learning for Lightweight Driver Behavior Recognition",
    venue: "arXiv",
    date: "2025-12-01",
    year: 2025,
    authors: "Keito Inoshita",
    kind: "preprint",
    firstAuthor: true,
    href: "https://arxiv.org/abs/2512.08647",
  },
  {
    slug: "geometric-control-2025",
    title:
      "CIEGAD: Cluster-Conditioned Interpolative and Extrapolative Framework for Geometry-Aware and Domain-Aligned Data Augmentation",
    venue: "arXiv",
    date: "2025-12-01",
    year: 2025,
    authors: "Keito Inoshita, Xiaokang Zhou, Akira Kawai, Katsutoshi Yada",
    kind: "preprint",
    firstAuthor: true,
  },
  // ---- Other (2025) ----
  {
    slug: "rikoukei-essay-2025",
    title: "Emotion Data Guides Workplace Well-being in the Era of Generative AI",
    venue: "Proceedings of the 25th Science and Engineering Students' Science and Technology Paper Contest",
    date: "2025-03-01",
    year: 2025,
    authors: "Keito Inoshita",
    kind: "other",
    firstAuthor: true,
  },
  {
    slug: "showa-ikeda-2025",
    title: "Political Influence of Large Language Models and Guidelines for Governance",
    venue: "The 44th Showa Ikeda Award for Student Papers",
    date: "2025-06-01",
    year: 2025,
    authors: "Keito Inoshita",
    kind: "other",
    firstAuthor: true,
  },

  // ===== 2024 =====
  // ---- International Conference (2024) ----
  {
    slug: "times-icon-2024",
    title: "Assessment of Conflict Structure Recognition and Bias Impact in Japanese LLMs",
    venue: "TIMES-iCON 2024",
    date: "2024-06-01",
    year: 2024,
    authors: "Keito Inoshita",
    kind: "international-conference",
    firstAuthor: true,
    reviewed: true,
    href: "https://doi.org/10.1109/times-icon61890.2024.10630720",
  },
  {
    slug: "ieee-ithings-2024",
    title:
      "Multi-Domain and Multi-View Oriented Deep Neural Network for Sentiment Analysis in Large Language Models",
    venue: "IEEE iThings 2024, pp. 149-156",
    date: "2024-08-01",
    year: 2024,
    authors: "Keito Inoshita, Xiaokang Zhou, Shohei Shimizu",
    kind: "international-conference",
    firstAuthor: true,
    reviewed: true,
    href: "https://doi.org/10.1109/ithings-greencom-cpscom-smartdata-cybermatics62450.2024.00045",
  },
  {
    slug: "icitacee-2024",
    title:
      "Sentiment Analysis of Japanese Twitter Users Regarding the Ukraine-Russia War and Its Implications for Security Policy",
    venue: "ICITACEE 2024, pp. 338-343",
    date: "2024-08-01",
    year: 2024,
    authors: "Keito Inoshita",
    kind: "international-conference",
    firstAuthor: true,
    reviewed: true,
    award: "Best Paper Award",
    href: "https://doi.org/10.1109/icitacee62763.2024.10762783",
  },
  {
    slug: "diges-grace-2024",
    title:
      "Quantitative Analysis of Political Party Understanding and the Impact of Political Bias through ChatGPT",
    venue: "DiGeS-Grace 2024, pp. 1-11",
    date: "2024-08-01",
    year: 2024,
    authors: "Keito Inoshita",
    kind: "international-conference",
    firstAuthor: true,
    reviewed: true,
    href: "https://doi.org/10.1051/shsconf/202420403012",
  },
  {
    slug: "icelitics-2024",
    title:
      "The Efficient Development of Conflict Structure Datasets for Evaluating Sentiment Recognition Bias in Large Language Models",
    venue: "ICELTICs 2024, pp. 7-12",
    date: "2024-09-01",
    year: 2024,
    authors: "Keito Inoshita",
    kind: "international-conference",
    firstAuthor: true,
    reviewed: true,
    href: "https://doi.org/10.1109/iceltics62730.2024.10776050",
  },
  {
    slug: "ieee-bdcloud-2024",
    title:
      "Sentiment Bias and Security Analysis in Training Datasets of Large Language Models",
    venue: "IEEE BDCloud 2024, pp. 1-8",
    date: "2024-10-01",
    year: 2024,
    authors: "Keito Inoshita, Xiaokang Zhou",
    kind: "international-conference",
    firstAuthor: true,
    reviewed: true,
    award: "Best Paper Award",
    href: "https://doi.org/10.1109/bdcloud63169.2024.00008",
  },
  {
    slug: "nlp4dh-emnlp-2024",
    title:
      "Corpus Development Based on Conflict Structures in the Security Field and LLM Bias Verification",
    venue: "NLP4DH @ EMNLP 2024, pp. 504-512",
    date: "2024-11-01",
    year: 2024,
    authors: "Keito Inoshita",
    kind: "international-conference",
    firstAuthor: true,
    reviewed: true,
    href: "https://doi.org/10.18653/v1/2024.nlp4dh-1.49",
  },
  {
    slug: "ieee-iotais-2024-evolutionary",
    title:
      "Evolutionary Expert Model Merging with Task-Adaptive Iterative Self-Improvement Process for Large Language Modeling on Aspect-Based Sentiment Analysis",
    venue: "IEEE IoTaIS 2024, pp. 130-136",
    date: "2024-11-01",
    year: 2024,
    authors: "Keito Inoshita",
    kind: "international-conference",
    firstAuthor: true,
    reviewed: true,
    award: "Best Paper Award",
    href: "https://doi.org/10.1109/iotais64014.2024.10799461",
  },
  {
    slug: "ieee-iotais-2024-multifaceted",
    title:
      "Multifaceted Exploration of Perceptions on the Ukraine-Russia War in the Japanese Twitter Space",
    venue: "IEEE IoTaIS 2024, pp. 58-64",
    date: "2024-11-01",
    year: 2024,
    authors: "Keito Inoshita",
    kind: "international-conference",
    firstAuthor: true,
    reviewed: true,
    href: "https://doi.org/10.1109/iotais64014.2024.10799391",
  },
  {
    slug: "3ict-2024",
    title: "Assessing GPT's Legal Knowledge in Japanese Real Estate Transactions Exam",
    venue: "3ICT 2024, pp. 149-155",
    date: "2024-11-01",
    year: 2024,
    authors: "Keito Inoshita",
    kind: "international-conference",
    firstAuthor: true,
    reviewed: true,
    href: "https://doi.org/10.1109/3ict64318.2024.10824669",
  },
  {
    slug: "ieee-dss-2024",
    title:
      "Multi-Stage Evolutionary Model Merging with Meta Data Driven Curriculum Learning for Sentiment-Specialized Large Language Modeling",
    venue: "IEEE DSS 2024, pp. 58-65",
    date: "2024-12-01",
    year: 2024,
    authors: "Keito Inoshita, Xiaokang Zhou, Akira Kawai",
    kind: "international-conference",
    firstAuthor: true,
    reviewed: true,
    award: "Best Paper Award",
    href: "https://doi.org/10.1109/dss64273.2024.00018",
  },
  // ---- Domestic Conference (2024) ----
  {
    slug: "jinmoncon-2024",
    title:
      "Bias Examination of International Conflict Structures in Large Language Models and Debiasing Methods Based on Active and Passive Approaches",
    venue: "Proceedings of Jinmoncon 2024, vol. 2024, pp. 167-174",
    date: "2024-12-01",
    year: 2024,
    authors: "Keito Inoshita",
    kind: "domestic-conference",
    firstAuthor: true,
    reviewed: true,
  },
  // ---- Technical Report (2024) ----
  {
    slug: "ipsj-ch-2024-1",
    title:
      "Multifaceted Exploration of War Perceptions in the Japanese Twitter Space: Reactions and Insights Regarding the Ukraine-Russia War",
    venue: "IPSJ SIG Technical Report on Computers and the Humanities (CH), vol. 2024-CH-135, issue 1, pp. 1-8",
    date: "2024-03-01",
    year: 2024,
    authors: "Keito Inoshita",
    kind: "tech-report",
    firstAuthor: true,
  },
  {
    slug: "ipsj-ch-2024-2",
    title:
      "A Novel Dataset Development Method for Evaluating Sentiment Recognition Bias of Large Language Models in Conflict Structures",
    venue: "IPSJ SIG Technical Report on Computers and the Humanities (CH), vol. 2024-CH-136, issue 2, pp. 1-4",
    date: "2024-07-01",
    year: 2024,
    authors: "Keito Inoshita",
    kind: "tech-report",
    firstAuthor: true,
  },
  // ---- Other (2024) ----
  {
    slug: "nuclear-opinion-2024",
    title: "To Leaders of Nations Relying on Nuclear Weapons: A Path to Peace Through Realism and Innovation",
    venue: "\"Nuclear-Free Future\" Opinion",
    date: "2024-01-01",
    year: 2024,
    authors: "Keito Inoshita",
    kind: "other",
    firstAuthor: true,
  },
  {
    slug: "hito-shigoto-2024",
    title: "Innovation and Optimization of Human Resource Management Through Personal AI and Organizational AI",
    venue: "The 1st Prize Essay of the Institute for the Future of People and Work",
    date: "2024-01-01",
    year: 2024,
    authors: "Keito Inoshita",
    kind: "other",
    firstAuthor: true,
  },
  {
    slug: "taiku-shisetsu-2024",
    title: "Well-being-Oriented Urban Design Through the Miniaturization of Sports and Modular Small-Scale Stadiums",
    venue: "Monthly Physical Education Facilities, December Issue, pp. 43-44",
    date: "2024-12-01",
    year: 2024,
    authors: "Keito Inoshita",
    kind: "other",
  },
  {
    slug: "shakai-kyoiku-2024",
    title: "Well-being-Oriented Urban Design Through the Miniaturization of Sports and Modular Small-Scale Stadiums",
    venue: "Social Education, vol. 44, issue 45, pp. 43-44",
    date: "2024-01-01",
    year: 2024,
    authors: "Keito Inoshita",
    kind: "other",
  },
];

// Sorted master list (newest first).  Re-used by all helpers below.
export const allPublications: Publication[] = [...rawPublications].sort(
  (a, b) => b.date.localeCompare(a.date)
);

// Recent items shown on the Home page (top 5 by activity).
export const recentPublications: Publication[] = allPublications.slice(0, 5);

// ---------------------------------------------------------------------------
// Helpers used by the /publications page.
// ---------------------------------------------------------------------------

/** Sorted list of all years present in the publication list (descending). */
export const allYears: number[] = Array.from(
  new Set(allPublications.map((p) => p.year))
).sort((a, b) => b - a);

/** Group publications by year (descending) → entries in original order. */
export function groupByYear(
  pubs: Publication[]
): { year: number; items: Publication[] }[] {
  const byYear = new Map<number, Publication[]>();
  for (const p of pubs) {
    if (!byYear.has(p.year)) byYear.set(p.year, []);
    byYear.get(p.year)!.push(p);
  }
  return Array.from(byYear.entries())
    .sort((a, b) => b[0] - a[0])
    .map(([year, items]) => ({ year, items }));
}

/** Format ISO date as English-style "May 2026". */
export function formatDateJa(iso: string): string {
  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];
  const [y, m] = iso.split("-");
  return `${months[Number(m) - 1]} ${y}`;
}

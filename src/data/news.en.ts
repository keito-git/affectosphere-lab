// Recent news entries shown on Home and in the News timeline (English).
// Each item can have a detail page at /en/news/{slug}/ (see src/pages/en/news/[slug].astro).

export type NewsEntry = {
  title: string;
  authors?: string;
  venue: string;
  summary?: string;
  href?: string;
};

export type NewsItem = {
  date: string; // ISO YYYY-MM-DD
  label: string;
  body: string;
  slug?: string;
  title?: string;
  summary?: string;
  entries?: NewsEntry[];
  links?: { label: string; url: string }[];
};

// All news items in reverse-chronological order.  Add new items at the top.
export const allNews: NewsItem[] = [
  {
    date: "2026-12-29",
    label: "Lab",
    body: "Our research highlights of 2026: 15 international journal papers, 8 international conference papers and 4 awards.",
    slug: "20261229-2026-year-in-review",
    title: "Research highlights of 2026",
    summary:
      "This page summarizes the papers accepted or published in 2026 and the awards received this year. Fifteen papers appeared in or were accepted to international journals (12 as first author), and eight to international conferences (6 as first author). Four of the conference papers are at venues ranked A* or A in the CORE conference ranking. The impact factors of the journals carrying the first-author papers add up to 55.3. We thank all our collaborators.",
    entries: [
      {
        venue: "International journals (12 first-author papers)",
        title: "Transport Policy and others",
        summary:
          "Transport Policy (IF 6.2), Information Processing & Management (IF 8.1), Knowledge-Based Systems (IF 8.0, two papers), Applied Soft Computing (IF 7.8), AI & Society (IF 6.1), Research Methods in Applied Linguistics (IF 5.5), Applied Intelligence (IF 3.5), New Generation Computing (IF 2.1), Discover Artificial Intelligence, and International Journal of Activity and Behavior Computing (two papers).",
      },
      {
        venue: "International journals (3 co-authored papers)",
        title: "PLOS ONE and others",
        summary:
          "PLOS ONE (IF 2.8), Journal of Plankton Research (IF 2.0), and Journal of Ethnic Foods.",
      },
      {
        venue: "International conferences (8 papers)",
        title: "ICDM, WSDM, AAMAS and others",
        summary:
          "IEEE ICDM 2026 (CORE A*, acceptance rate 19.93%), WSDM 2027 (CORE A, 15.8%), AAMAS 2027 Proceedings (CORE A, 15.53%), Findings of AAMAS 2027 (18.67%), IEEE SocialCom 2026, IEEE ZINC 2026, and IEEE GCCE 2026 (two co-authored papers). WSDM 2027 and AAMAS 2027 accepted the papers in 2026 and take place in 2027.",
      },
      {
        venue: "Awards (4)",
        title: "Grand Prize, 26th Freight Railway Paper Award, and others",
        summary:
          "Grand Prize, 26th Freight Railway Paper Award (Japan Freight Railway Company); Excellence Award, 3rd Prize Essay Contest (Mercer Japan, Institute for the Future of People and Work); Student Award, GeoSciAI2026 (Meteorology Task); Grand Prize, AI Grand Prix (10th Workshop, Japan Society of Educational Information).",
      },
    ],
  },
  {
    date: "2026-12-24",
    label: "Paper",
    body: "Inoshita's single-author paper was accepted to Transport Policy (IF 6.2).",
    slug: "20261224-transport-policy-noise-floor",
    title: "Single-author paper accepted to Transport Policy",
    entries: [
      {
        title:
          "Targets below the noise floor: detection limits in the ex-post evaluation of Japan's 2024 driver-hours regulation",
        authors: "Keito Inoshita",
        venue: "Transport Policy (Elsevier, IF 6.2, Q1, SJR 1.435)",
        summary:
          "Ex-post evaluations of transport policy ask whether an intervention changed an outcome, but rarely whether the monitoring data could have detected a change of the size the policy promised. This study asks that prior question for Japan's April 2024 cap of 960 overtime hours a year on truck drivers. A government review projected a 14.2% loss of road freight capacity without countermeasures and assigned 10 million tonnes of the gap to rail and coastal shipping. Structural time-series counterfactuals are calibrated with placebo interventions, converted into the smallest change each indicator can resolve, and set against the magnitudes in the policy documents. Three findings follow. First, a loss of realised road throughput of the projected size did not occur. After calibration, commercial road tonnage resolves changes of 7.3%, about half the projected loss, and the verdict holds in all 34 robustness checks. This bounds lost throughput but cannot test the capacity projection, which volume statistics do not observe. Second, the modal-shift assumption cannot be verified as written. Its 10 million tonne increment is 2.9% of the rail and coastal aggregate and is not detectable in any check. Read as the 360 million tonne level the same table names, it is ruled out in 27 of 33 checks, but not after calibration, and most of that gap lies between the package's undated no-measures base and the estimated counterfactual. Third, the verifiability of a target is fixed when it is drafted: by its magnitude, its allocation across segments, the monitoring indicator, the horizon, and the specification and dating of its no-measures base.",
      },
    ],
  },
  {
    date: "2026-12-22",
    label: "Paper",
    body: "Two of Inoshita's first-author papers were accepted to AAMAS 2027 (one in the Proceedings and one in the Findings).",
    slug: "20261222-aamas2027-two-papers",
    title: "Two first-author papers accepted to AAMAS 2027",
    entries: [
      {
        title:
          "When Is a Collection of Language Model Agents a Panel? Identity, Diversity and Fidelity in Subjective Multiagent Judgement",
        authors: "Keito Inoshita, Takato Ueno",
        venue: "AAMAS 2027 Proceedings (CORE A, acceptance rate 15.53%)",
        summary:
          "Collections of language model outputs are increasingly assembled into panels and consumed as though they were panels of human annotators. On subjective tasks this cannot be checked in the usual way, because panel diagnostics are built on correlated errors and no correct answer exists. We introduce identity-diversity panel diagnostics, four measurements that require no ground truth and read every agent panel against a human panel labelling the same items under the same protocol: a judge main effect against a within-item permutation null, an effective panel size, an item-fidelity rate, and a rank correlation locating disagreement. Experiments on four corpora spanning emotion, offensiveness, inference and irony in nine languages, across six constructions and eight models, show that judge identity and panel diversity are separate properties and that prompting buys only the first. Repeated sampling carries no judge identity at all, invariantly across temperature, model family, prompt wording and corpus; persona conditioning creates it decisively; neither approaches human panel diversity. Diversity alone is in any case purchasable, an untuned 1.5B model attaining more of it than five people while labelling below the label marginal. One round of exchange makes matters worse, and whether it erases judge identity depends on how the round is worded rather than on communication itself. Only identities learned from annotator histories approach human diversity while remaining item-sensitive, and among panels that track the item, effective size predicts how much their disagreement is worth for routing annotation.",
      },
      {
        title:
          "Expression Invariance in AI-Mediated Deliberation: Auditing Whether Intensely Voiced Claims Are Represented",
        authors: "Keito Inoshita",
        venue: "Findings of AAMAS 2027 (acceptance rate 18.67%)",
        summary:
          "Language models now write the group statement of a deliberation, deciding whose points the group is said to hold. Representation guarantees for such mediators are stated over the content participants supply, so they cannot see a mediator that treats the same content differently depending on how intensely it is voiced, the bias democratic theory attributes to deliberative norms. We define expression invariance, a representational analogue of the invariance axioms of social choice, and prove that it is logically independent of justified representation, that normalising every opinion into one register enforces it exactly, and that this route buys invariance at a rate set by the content normalisation destroys. Auditing the axiom is constrained by its own counterfactual, since in the most intensely voiced opinions the affective wording carries propositions rather than decorating them, so we audit in two nested layers: an experiment on the opinions for which a content-preserving rewrite can be built, and an observational estimate over the whole corpus, inside which that experiment sits. On 2,106 five-person deliberations from a deployed mediator, and on 384 paired comparisons under each of three backends, neither layer finds the penalty the worry predicts, and a placebo generated without the participant's own opinion matches it. Measuring where that counterfactual cannot be built delimits the support on which experimental audits of expression can operate.",
      },
    ],
  },
  {
    date: "2026-12-16",
    label: "Paper",
    body: "Inoshita's single-author paper was accepted to New Generation Computing (IF 2.1).",
    slug: "20261216-ngc-cdira",
    title: "Single-author paper accepted to New Generation Computing",
    entries: [
      {
        title:
          "C-DIRA: Computationally Efficient Dynamic ROI Routing and Domain-Invariant Adversarial Learning for Lightweight Driver Behavior Recognition",
        authors: "Keito Inoshita",
        venue: "New Generation Computing (Springer, IF 2.1, Q2, SJR 0.600)",
        summary:
          "Recognizing distracted driver behaviors from in-vehicle cameras is important for preventing traffic crashes, and it requires lightweight models that run on resource-constrained in-vehicle devices. However, existing methods that exploit local cues increase computation by running external detectors, and handling inter-driver variation has typically required driver identity annotations. Moreover, the widely used image-level evaluation may overestimate performance on unseen drivers. In this study, we propose C-DIRA, a driver behavior recognition model that integrates a conditional region-of-interest path reusing the feature map of a lightweight backbone and adversarial learning with pseudo-domains obtained by clustering. The model is evaluated under a driver-disjoint protocol on the State Farm dataset and on the external 3MDAD dataset, with comparisons against eleven baseline methods, statistical tests, and CPU measurements. Under image-level evaluation, the accuracies of most models concentrate between 0.989 and 0.997, whereas under driver-disjoint evaluation they spread from 0.636 to 0.890. C-DIRA attains 61.2M FLOPs, the lowest level among the compared models, and a CPU latency of 1.24 ms with 8-bit quantization, while retaining accuracy comparable to its single-backbone counterpart. Furthermore, C-DIRA yields accuracies higher by 0.062 under JPEG compression and by 0.027 on 3MDAD than the same backbone alone, and these gains are already obtained by the global classifier without computing the region-of-interest path. A comparison of routing criteria also shows that confidence-based criteria are more effective than the learned routing head. These results indicate that robustness to compression and generalization to external data can be improved without increasing inference cost, and suggest that the selection of images for the region-of-interest path is key to the performance of conditional computation.",
      },
    ],
  },
  {
    date: "2026-12-15",
    label: "Paper",
    body: "Inoshita's first-author paper was accepted to Knowledge-Based Systems (IF 8.0).",
    slug: "20261215-kbs-disagreement-irony",
    title: "First-author paper accepted to Knowledge-Based Systems",
    entries: [
      {
        title:
          "Disagreement-Aware Uncertainty Detection for Large Language Model Oriented Irony Recognition",
        authors: "Keito Inoshita, Takato Ueno, Xiaokang Zhou, Katsutoshi Yada",
        venue: "Knowledge-Based Systems (Elsevier, IF 8.0, Q1, SJR 1.753)",
        summary:
          "Large language models are used for judgments on which people disagree, yet it is unclear whether their uncertainty signals reflect this disagreement. We propose CONTEST (CONtraction TEST), an annotation-grounded diagnostic framework that treats annotator disagreement as an operational proxy for aleatoric uncertainty and model errors on consensus items as a proxy for epistemic uncertainty. CONTEST audits four frontier models, Qwen2.5 from 0.5B to 32B, and OLMo-2 from 1B to 32B on six sarcasm and irony corpora in five languages. Five corpora record disagreement about the label, and the Conversational Sarcasm Corpus (CSC) records the spread of graded intensity ratings. First, single-model uncertainty signals align only weakly with annotator disagreement. Second, scaling Qwen2.5 improves balanced accuracy more on consensus items than on contested items on all five label-disagreement corpora and on CSC. This differential contraction is robust to the stratification, endpoints, seeds, and prompt language. A reference-label-noise null explains 28.3% to 91.4% of it, and the excess is significant on four corpora, but not on the German and Italian ones. OLMo-2 replicates the effect only partially. Its strong \"No\" bias limits the balanced-accuracy effect to 0.023–0.106, whereas a threshold-free AUROC variant gives 0.143–0.344 on five corpora. Third, the difference between two small models of one family identifies the errors that a larger model corrects. Its all-item AUROC exceeds chance on all six corpora. On CSC, it is reversed among small-model errors. This contraction probe is a diagnostic, not a routing rule, because no label-free signal improved a cost-accuracy cascade.",
      },
    ],
    links: [{ label: "Code (GitHub)", url: "https://github.com/keito-git/contest-sarcasm-uncertainty" }],
  },
  {
    date: "2026-12-14",
    label: "Lab",
    body: "Call for presentations: the JSAI2027 special track on AI as the subject of emotion (STH5), proposed by Inoshita and Takato Ueno (Shiga University).",
    slug: "20261214-jsai2027-special-track-sth5",
    title: "Call for presentations: JSAI2027 special track on AI as the subject of emotion",
    summary:
      "A special track proposed by Keito Inoshita (Kansai University) and Takato Ueno (Shiga University) has been accepted for JSAI2027, the 41st Annual Conference of the Japanese Society for Artificial Intelligence. The track is STH5, 「感情の主体としてのAI：AIの感情を作る・読み解く・評価する」 (our translation: AI as the Subject of Emotion: Creating, Interpreting, and Evaluating AI Emotions). We invite presentations to this track. Applications close on February 3, 2027, at 14:00 JST.",
    entries: [
      {
        venue: "Scope",
        title: "Treating AI as the subject of emotion",
        summary:
          "Research on emotion AI has centered on recognizing and estimating human emotions. With the development of large language models and AI agents, new questions have emerged: whether AI itself has internal states that correspond to emotions, and how such states affect reasoning and decision-making. This track brings together research that treats AI as the subject of emotion. It does not assume that AI has subjective experience, and it welcomes views ranging from computational and functional to skeptical.",
      },
      {
        venue: "Topics",
        title: "Creating, interpreting, and evaluating",
        summary:
          "We invite research on (1) the design of emotional states and functions, (2) the understanding of internal representations and emotion structures, and (3) evaluation methods, social impact, and ethical and philosophical issues. Keywords are emotions of AI, computational models of emotion, internal representations and interpretability of LLMs, comparison of emotion structures between humans and AI, and evaluation and ethics of emotion AI. Work from any field is welcome, including machine learning, natural language processing, cognitive science, psychology, and philosophy.",
      },
      {
        venue: "How to apply",
        title: "December 22, 2026 to February 3, 2027, 14:00 JST",
        summary:
          "Apply through the conference submission site (Confit), choose the Special Track category, and select STH5. Papers are 2 to 4 pages, in Japanese or English, and are due on February 17, 2027, at 14:00 JST. Presentations are oral (in person or online) or poster (in person), and the formats may change depending on the number of submissions. Each person may present one paper, with no limit on co-authorship. Notification is scheduled for March 17, 2027.",
      },
      {
        venue: "Conference",
        title: "June 8 to 11, 2027, Dejima Messe Nagasaki and online",
        summary:
          "Please see the conference website for registration fees, presentation fees, and the paper format.",
      },
    ],
    links: [
      { label: "Special track STH5 (JSAI2027, in Japanese)", url: "https://conf.ai-gakkai.or.jp/jsai2027/st/#STH5" },
      { label: "Call for papers (JSAI2027, in Japanese)", url: "https://conf.ai-gakkai.or.jp/jsai2027/cfp/" },
      { label: "Important dates (JSAI2027, in Japanese)", url: "https://conf.ai-gakkai.or.jp/jsai2027/important-dates/" },
    ],
  },
  {
    date: "2026-12-11",
    label: "Paper",
    body: "Inoshita's first-author paper was accepted to Applied Intelligence (IF 3.5).",
    slug: "20261211-applied-intelligence-milt",
    title: "First-author paper accepted to Applied Intelligence",
    entries: [
      {
        title:
          "MiLT: A Model-in-the-Loop Pipeline for Labeling and Uncertainty Triage in Night Camera-Trap Wildlife Monitoring",
        authors: "Keito Inoshita, Kohei Hisayama, Haruto Sugeno, Kota Nojiri",
        venue: "Applied Intelligence (Springer, IF 3.5, Q2, SJR 0.889)",
        summary:
          "Crop and forest damage caused by sika deer (Cervus nippon), wild boar (Sus scrofa), and Japanese macaque (Macaca fuscata) poses a persistent socio-economic challenge in satoyama agroforestry landscapes. Camera traps enable scalable monitoring, but expert annotation time is scarce and classifiers degrade under domain shift. Existing studies usually address semi-automatic labeling, review prioritization, and ecological output fidelity as separate problems. We present Model-in-the-Loop Uncertainty-aware Labeling and Triage (MiLT), an applied workflow and evaluation framework that chains established components: BioCLIP embedding-based clustering, stratified seed confirmation, logistic-regression auto-labeling, and confidence-ordered review. We evaluated MiLT on expert-verified night-infrared crops from the SatoyamaCT benchmark and obtained three main findings. First, a blinded audit by two annotators found auto-label error rates of 0.39% and 1.15% among crops with confidence of at least 0.9, which supports focusing review on lower-confidence crops of common species. Too few rare-species crops reached this band to support the same conclusion for them. Second, confidence ordering recovered accuracy and species-composition fidelity more efficiently than random ordering and Coreset. Compared with BADGE, it ranged from slightly worse to better, depending on the backbone and on retraining. Third, Rare-Class Targeted Acquisition (RCTA), an operational heuristic that sums the probability assigned to a predefined rare-class set, raised the share of identified rare species reviewed at a 10% budget from 22.5% to 44.2% with BioCLIP and from 22.5% to 80.7% with DINOv2. This gain reduced overall accuracy efficiency under BioCLIP and depended on a correct common-species list at a new site. MiLT thus offers a lightweight and auditable workflow for wildlife monitoring without large-scale GPU fine-tuning.",
      },
    ],
    links: [{ label: "Code (GitHub)", url: "https://github.com/keito-git/milt-pipeline" }],
  },
  {
    date: "2026-12-10",
    label: "Paper",
    body: "Inoshita's first-author paper was accepted to Information Processing & Management (IF 8.1).",
    slug: "20261210-ipm-dominant-language-prior",
    title: "First-author paper accepted to Information Processing & Management",
    entries: [
      {
        title:
          "Large Language Models Pull Low-Resource Emotion toward a Dominant-Language Prior",
        authors: "Keito Inoshita, Lisa Shimazu",
        venue: "Information Processing & Management (Elsevier, IF 8.1, Q1, SJR 1.845)",
        summary:
          "Using large language models (LLMs) as annotators to build emotion resources for low-resource languages is spreading rapidly, but an LLM can import the emotional distribution of high-resource languages acquired during pretraining. This pull has been observed only qualitatively, with no framework that measures its direction and magnitude in a falsifiable way. We propose an audit framework with four complementary measures: a total divergence, a translationese component induced by passing through English translation, a leakage component reflecting the pull toward the high-resource emotional prior, and the concentration of the native distribution. A directional permutation test assesses whether the leakage is systematically biased toward the high-resource prior. Across seven open-weight LLMs and up to 23 languages, systematic leakage is confirmed for every model, reproduced under multiple reference distributions, and specifically tied to language identity. It is carried by individual annotation errors and persists on texts on which all native annotators agree. The leakage cannot be statistically separated between the English and non-English high-resource directions, so we interpret it as a pull toward the profile shared by high-resource languages, with English the most likely source. Its relation to resource level appears under only one of three reference corpora, and suppression by in-language exemplar anchoring is limited and model dependent. We conclude that inference precision and model scale must be reported as potential confounders of annotation quality, that de-biasing must itself be an audit target, and that leakage measurement and de-biasing verification should be built into LLM-based construction of low-resource emotion resources.",
      },
    ],
  },
  {
    date: "2026-11-30",
    label: "Award",
    body: "Inoshita received an Excellence Award in the 3rd Prize Essay Contest of Mercer Japan's Institute for the Future of People and Work.",
    slug: "20261130-mercer-prize-essay",
    title: "Excellence Award in Mercer Japan's 3rd Prize Essay Contest",
    summary:
      "Inoshita's paper received an Excellence Award in the 3rd Prize Essay Contest hosted by Mercer Japan's Institute for the Future of People and Work. No Grand Prize was awarded, and two papers received the Excellence Award. The paper asks where the path from disclosing gender pay gaps to changing corporate behavior breaks down. It links three snapshots of the Ministry of Health, Labour and Welfare's database on women's participation into a panel of 31,352 firms and analyzes about 10,000 explanatory statements. A difference-in-differences analysis detected no change in the share of women in management attributable to the disclosure mandate. Publicly reported indicators explained 18.9% of the differences between firms, and 1.1% of firms stated a numerical target with a deadline. The paper proposes a phased shift to accountability-based disclosure, which asks for a breakdown of the gap and a time-bound corrective plan.",
    entries: [
      {
        title: "Did Disclosure Change the Workplace? Three Disconnects Revealed by a 30,000-Firm Panel from the Database on Promotion of Women's Participation, and a Shift to Accountability-Based Disclosure (in Japanese)",
        authors: "Keito Inoshita",
        venue: "3rd Prize Essay Contest (Institute for the Future of People and Work, Mercer Japan)",
      },
    ],
    links: [{ label: "Results (Mercer Japan, in Japanese)", url: "https://www.mercer.com/ja-jp/insights/future-of-work-institute/3rd-prize-article-contest-result/" }],
  },
  {
    date: "2026-11-24",
    label: "Paper",
    body: "Inoshita's single-author paper was accepted to Knowledge-Based Systems (IF 8.0).",
    slug: "20261124-kbs-ace-net",
    title: "Single-author paper accepted to Knowledge-Based Systems",
    entries: [
      {
        title:
          "ACE-Net: Diagnosing Learned Deep Prior Injection for Fine-Grained Emotion Recognition in Under-Determined Texts",
        authors: "Keito Inoshita",
        venue: "Knowledge-Based Systems (Elsevier, IF 8.0, Q1, SJR 1.753)",
        summary:
          "Fine-grained emotion recognition from contextually under-determined texts remains a fundamental challenge, because most benchmark samples carry no explicit emotion words and their surface form alone does not determine the intended emotion. Existing remedies either depend on large-scale external resources or fail when large language model (LLM) generated context is naively concatenated to the input, and the regime in which injecting such context helps has never been characterized. We propose the Adaptive Context-Embedding Network (ACE-Net), which encodes offline LLM-distilled context descriptions, clusters them into a frozen prototype dictionary, and injects a synthesized context vector into an intermediate Transformer layer through input-adaptive allocation, requiring no emotion labels for the dictionary and no inference-time LLM calls while adding only a negligible number of parameters. A controlled ablation yields our central diagnostic finding: none of the dictionary content, the discrete selection, or the adaptive temperature contributes on its own, and the entire gain reduces to a single learned prior vector injected within a load-bearing band of intermediate layers, with the injection depth, rather than the dictionary or selection machinery, governing the improvement. Across three benchmarks of differing determinacy, the gain is significant on under-determined data yet absent on context-sufficient data, showing it compensates a context deficit rather than boosting accuracy generically. Finally, an internal signal, FORGE-Ω, computed from the per-example change in classification loss between the baseline and the injected model on a small labeled sample, acts across backbones as a pre-deployment diagnostic that flags which inputs the injection will help.",
      },
    ],
    links: [
      { label: "Code (GitHub)", url: "https://github.com/keito-git/ace-net" },
      { label: "Data (Zenodo)", url: "https://doi.org/10.5281/zenodo.23415199" },
    ],
  },
  {
    date: "2026-11-18",
    label: "Award",
    body: "Inoshita received the Grand Prize of the 26th Freight Railway Paper Award (Japan Freight Railway Company).",
    slug: "20261118-kamotsu-tetsudo-ronbunsho",
    title: "Grand Prize of the 26th Freight Railway Paper Award",
    summary:
      "Inoshita's paper received the Grand Prize of the 26th Freight Railway Paper Award, hosted by Japan Freight Railway Company (JR Freight). The paper uses the national Inter-Regional Freight Flow Survey (FY2020–2024) to estimate the rail container share expected for each section in Japan with statistical models and machine learning, and estimates modal-shift potential from sections that persistently fall below this expectation.",
    entries: [
      {
        title: "Where Is the Room for Growth in Rail Container Freight? Estimating Section-Level Modal-Shift Potential from Public Freight Flow Statistics and Machine Learning, and Proposing Priority Corridors (in Japanese)",
        authors: "Keito Inoshita",
        venue: "26th Freight Railway Paper Award (Japan Freight Railway Company)",
      },
    ],
  },
  {
    date: "2026-11-18",
    label: "Award",
    body: "Inoshita received the Runner-up Prize in the Open Category of the 4th Information Health AWARD (NHK Foundation).",
    slug: "20261118-information-health-award",
    title: "Runner-up Prize at the 4th Information Health AWARD",
    summary:
      "Inoshita received the Runner-up Prize in the Open Category of the 4th Information Health AWARD, hosted by the NHK Foundation. The award invites ideas and initiatives for a healthy balance in how people deal with information (\"information health\").",
  },
  {
    date: "2026-11-18",
    label: "Paper",
    body: "A co-authored paper with Inoshita as first author was accepted to IEEE SocialCom 2026.",
    slug: "20261118-socialcom2026-lslm-bcf",
    title: "First-author paper accepted to IEEE SocialCom 2026",
    entries: [
      {
        title:
          "Label-Conditioned Speaker–Listener Model with Bayes-Based Cross-Family Fusion for LLM-Oriented Sarcasm Recognition",
        authors: "Keito Inoshita, Xiaokang Zhou, Akira Kawai, Huazhong Liu, Katsutoshi Yada",
        venue: "IEEE SocialCom 2026",
        summary:
          "Large language models can generate sarcastic text, but it remains unclear how this generative ability can improve the discrimination of real sarcastic posts. The paper proposes LSLM-BCF, which combines a discriminative listener LLM that scores a post by the logit difference of the label tokens with label-conditioned speaker LLMs that model how a post is written under the sarcastic and the sincere label. Each speaker computes the likelihood of the observed post under both labels, and Bayes' rule turns the likelihood ratio into the posterior odds of sarcasm, so the speaker scores a post without generating text. The standardized scores of two speakers from different model families are averaged and added to the listener score, and one speaker is trained with a posterior-regularized likelihood (PRL) loss. On four sarcasm datasets, LSLM-BCF achieves the highest F1 among the compared methods and improves the listener's test AUC on every dataset, reaching 0.889 on iSarcasm. Analyses show that the gains come from post-specific speaker information and that cross-family fusion is more stable than fusion with a single speaker.",
      },
    ],
  },
  {
    date: "2026-11-17",
    label: "Paper",
    body: "A first-author paper by Inoshita was accepted to Research Methods in Applied Linguistics (IF 5.5).",
    slug: "20261117-rmal-argument-rarity",
    title: "First-author paper accepted to Research Methods in Applied Linguistics",
    entries: [
      {
        title:
          "Argument Rarity as a Measure of Essay Originality in the Age of AI-Assisted Writing",
        authors: "Keito Inoshita, Michiaki Omura, Tsukasa Yamanaka, Go Maeda, Kentaro Tsuji",
        venue: "Research Methods in Applied Linguistics (Elsevier, IF 5.5)",
        summary:
          "As large language models write fluent, well-organized essays, the originality of argumentation becomes an important target of writing assessment. The paper proposes Argument Rarity-based Originality Assessment (AROA), which measures the novelty facet of originality as the rarity of claims, evidence and argument structure relative to a reference corpus of student essays for the same assignment. Applied to 1,354 student essays and 1,000 essays generated by GPT-4.1-mini for two source-based assignments, it found that the AI essays were markedly homogeneous as a population, with within-population claim diversity about one third of the student level, while their individual claims were more typical than student claims for one assignment only and their evidence was not more typical. Adding the AI essays to the reference corpus more than tripled the apparent claim-rarity gap, showing that the composition of the reference corpus determines what rarity measures. A perturbation test showed that the scores also rewarded fabricated evidence, so interpreting rarity as originality requires further validation.",
      },
    ],
  },
  {
    date: "2026-11-06",
    label: "Paper",
    body: "One of Inoshita's co-authored papers was accepted to the Journal of Ethnic Foods.",
    slug: "20261106-jef-kyotango-butyrate",
    title: "Co-authored paper accepted to the Journal of Ethnic Foods",
    entries: [
      {
        title:
          "Diachronic Analysis of Food Culture and Butyrate Production Potential in the Kyotango Region, Japan: From the Jomon Period to the Present",
        authors: "Yutaro Inoshita, Keito Inoshita",
        venue: "Journal of Ethnic Foods (Springer Nature)",
        summary:
          "A narrative integrative review of food culture in Kyotango City, Kyoto, which has roughly three times the national centenarian rate and a gut microbiota enriched in butyrate-producing bacteria. Using a large language model as a literature-integration tool, it synthesizes six temporal cross-sections from the Jomon period to the present (the Hamazume shell midden, the Engishiki, the Kebukigusa, early modern regional cuisine surveys and contemporary cohort studies) and cross-references dietary ingredients against known substrates of butyrate-producing bacteria. Diverse seafood and dietary fiber sources recur in all six eras, while preserved and fermented foods are added over time, culminating in heshiko. Each era is summarized with a four-axis Butyrate Production Potential Score, rated by one human and three open-weight LLMs with excellent agreement (ICC(2,k) = 0.91). Sansho, recorded in the Engishiki (927 CE) as a Tango Province tribute item, remains an ingredient of modern heshiko. The paper proposes that the gut environment of Kyotango residents may reflect a food culture structure dating back to the Jomon period, while leaving causal verification to future empirical work.",
      },
    ],
  },
  {
    date: "2026-11-03",
    label: "Paper",
    body: "A single-author paper by Inoshita was accepted to WSDM 2027 (Main Conference, Rank A). The Main Conference accepted 277 of 1,756 reviewed submissions (15.8%).",
    slug: "20261103-wsdm2027-free-anchors",
    title: "Single-author paper accepted to WSDM 2027",
    entries: [
      {
        title:
          "Adding Judges Is Not Enough: Free Anchors for Identifiable LLM Judge Panels",
        authors: "Keito Inoshita",
        venue: "WSDM 2027 (Main Conference)",
        summary:
          "Practitioners add judges to make an LLM evaluation panel more reliable. The paper shows that added judges help only under conditions on the judging pool and the evaluation contract, not on the number of judges. Modelling the panel as a family-level latent-class model, it derives when the panel is identified and a common-confusion floor that no added family removes. A family adds identification power only if its errors are not implied by the existing families, which for binary labels two likelihood ratios decide before procurement. On two independently judged panels, families after the first gave no detected reduction in the diameter of the identification set, and the binary check predicted all 69 tested cases. Two gold-confirmed unambiguous items already in the pool reduced the diameter by 18%, but on the LLMJudge panel such items exist for only one relevance level.",
      },
    ],
  },
  {
    date: "2026-10-15",
    label: "Paper",
    body: "A single-author paper by Inoshita was accepted to Applied Soft Computing (IF 7.8).",
    slug: "20261015-asc-driver-intervention",
    title: "Single-author paper accepted to Applied Soft Computing",
    entries: [
      {
        title:
          "Safety-Aware Evaluation of LLM-Generated Driver Intervention Messages through Multi-Task Risk Fusion",
        authors: "Keito Inoshita",
        venue: "Applied Soft Computing (Elsevier, IF 7.8)",
        summary:
          "A framework for evaluating LLM-generated driver intervention messages from a safety standpoint, fusing several risk dimensions through multi-task scoring.",
      },
    ],
  },
  {
    date: "2026-09-16",
    label: "Paper",
    body: "A single-authored paper by Inoshita has been accepted to IPSJ Transactions on Digital Practices.",
    slug: "20260916-ipsj-dp-uncertainty",
    title: "Single-authored paper accepted to IPSJ Transactions on Digital Practices",
    entries: [
      {
        title:
          "Crossing the “LLMs Give Labels but Not Uncertainty” Wall: Implementation and Operational Practices for Generative AI Deployment in Subjective Judgment Tasks",
        authors: "Keito Inoshita",
        venue: "IPSJ Transactions on Digital Practices (to appear, April 2027)",
      },
    ],
  },
  {
    date: "2026-09-16",
    label: "Award",
    body: "Inoshita received an Encouragement Award in the 23rd “My Proposal” call by the Rengo Institute for Advancement of Living Standards.",
    slug: "20260916-watashi-no-teigen",
    title: "Encouragement Award in the 23rd “My Proposal” call",
  },
  {
    date: "2026-09-16",
    label: "Award",
    body: "Inoshita received the Chairman's Award of the Kinro Seishonen Yakushinkai at Youth Forum 2026 for the essay “What does it mean to work?”.",
    slug: "20260916-hataraku-essay",
    title: "Chairman's Award at Youth Forum 2026",
  },
  {
    date: "2026-08-16",
    label: "Paper",
    body: "A co-authored paper first-authored by Inoshita was accepted to IEEE ICDM 2026 (Research Track, Rank A*). The Research Track accepted 289 of 1,450 submissions (19.93%).",
    slug: "20260816-icdm2026-bsetd",
    title: "Inoshita's first-authored paper accepted to IEEE ICDM 2026",
    entries: [
      {
        title:
          "Bayesian Spectral Emotion Transition Discovery from Multi-Annotator Disagreement",
        authors: "Keito Inoshita, Takato Ueno",
        venue: "IEEE ICDM 2026 (Research Track)",
        summary:
          "A two-stage unsupervised framework (BSETD) that treats annotator disagreement as signal rather than noise, discovering emotion-transition structure directly from multi-annotator soft labels. Bayesian transition estimation (a hierarchical Dirichlet-Multinomial model with FDR control) and graph-spectral decomposition separate emotional inertia from contagion, validated across five corpora and cross-lingual data and aligned with established findings in psychology.",
      },
    ],
  },

  {
    date: "2026-08-11",
    label: "Paper",
    body: "Inoshita's single-authored paper was accepted to AI & Society (Springer, IF 6.1).",
    slug: "20260811-ai-society-silos",
    title: "Inoshita's single-authored paper accepted to AI & Society",
    entries: [
      {
        title:
          "Bridging the Silos in Affective AI: A Critical Perspective from Data to Society",
        authors: "Keito Inoshita",
        venue: "AI & Society (Springer)",
        summary:
          "A position paper that reframes affective computing as a six-layer pipeline, diagnoses four recurring silo-bridge disconnections that cascade across it, and proposes five integrated design criteria — situating affective AI as a sociotechnical system that must respect human emotional agency.",
      },
    ],
  },
  {
    date: "2026-08-11",
    label: "Paper",
    body: "Two of Inoshita's co-authored papers were accepted to IEEE GCCE 2026 (one of them first-authored by Okugawa).",
    slug: "20260811-gcce2026",
    title: "Two of Inoshita's co-authored papers accepted to IEEE GCCE 2026",
    entries: [
      {
        title:
          "Re-Defining Vanishing Municipalities in Japan: A Multidimensional Clustering and SLM-Based Policy Insight Framework",
        authors: "Toma Okugawa, Keito Inoshita",
        venue: "IEEE GCCE 2026",
        summary:
          "A reproducible framework (UBRS) that re-defines Japan's 'vanishing municipalities' beyond a single demographic axis — clustering 1,721 municipalities across 125 indicators (UMAP + HDBSCAN + SHAP) and injecting each cluster profile as RAG context into a locally deployable small language model to generate municipality-tailored policy insights.",
      },
      {
        title:
          "Behavioral Fidelity and Philosophy-Grounded Design for Self-Reflective Conversational AI",
        authors: "Takumi Matsuo, Keito Inoshita",
        venue: "IEEE GCCE 2026",
        summary:
          "Proposes Behavioral Fidelity (BF), a framework that quantifies whether an LLM dialogue agent actually follows its designer-specified behavioral rules — via LLM-as-judge strategy classification, KL-divergence analysis, and sequential constraint checks — and applies it to Mirra, a philosophy-of-language-grounded self-reflection app.",
      },
    ],
  },

  {
    date: "2026-08-05",
    label: "Award",
    body: "Received the Grand Prize at the AI Grand Prix (10th Workshop of the Japan Society of Educational Information).",
    slug: "20260805-ai-grand-prix",
    title: "Grand Prize at the AI Grand Prix",
    summary:
      "We received the Grand Prize at the AI Grand Prix, held at the 10th Workshop of the Japan Society of Educational Information.",
  },
  {
    date: "2026-07-01",
    label: "Paper",
    body: "Two of Inoshita's co-authored papers were published in PLOS ONE and the Journal of Plankton Research.",
    slug: "20260701-papers-plosone-jpr",
    title: "Two of Inoshita's co-authored papers published in PLOS ONE / Journal of Plankton Research",
    entries: [
      {
        title:
          "Historical, taxonomic, and cultural patterns in scientific naming across Animalia",
        authors: "Kota Nojiri, Keito Inoshita, Haruto Sugeno, Takumi Taga",
        venue: "PLOS ONE",
        summary:
          "A large-scale analysis of the historical, taxonomic, and cultural patterns in the etymology of scientific names across the animal kingdom.",
      },
      {
        title:
          "Applying large language models to expert-based etymological classification in zooplankton",
        authors: "Haruto Sugeno, Keito Inoshita, Kota Nojiri, Takumi Taga",
        venue: "Journal of Plankton Research",
        summary:
          "A study applying large language models to support expert-based etymological classification of zooplankton.",
      },
    ],
  },
  {
    date: "2026-05-27",
    label: "Lab",
    body: "Launched the website of the Affectosphere Group.",
    slug: "20260527-website-launch",
    title: "Affectosphere Group website launched",
    summary:
      "We launched the website of the Affectosphere Group, sharing our research on affective AI (affective computing).",
  },
  {
    date: "2026-05-24",
    label: "Award",
    body: "Received the Student Award in the Meteorology Task of GeoSciAI2026, hosted by JpGU and JSAI.",
    slug: "20260524-geosciai-meteorology",
    title: "Student Award in the Meteorology Task of GeoSciAI2026",
    summary:
      "We received the Student Award in the Meteorology Task of GeoSciAI2026, hosted by the Japan Geoscience Union (JpGU) and the Japanese Society for Artificial Intelligence (JSAI).",
  },
];

// Items rendered on the Home page (top 5 by date).
export const recentNews: NewsItem[] = allNews.slice(0, 5);

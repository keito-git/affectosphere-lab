// Recent news entries shown on Home and in the News timeline.
// Each item can have a detail page at /news/{slug}/ (see src/pages/news/[slug].astro).

export type NewsEntry = {
  /** Bibliographic title (e.g., paper title). */
  title: string;
  authors?: string;
  /** Venue / where it was accepted or published. */
  venue: string;
  /** Summary (for papers, paste the paper's abstract). */
  summary?: string;
  /** Optional external link (DOI / publisher / event). */
  href?: string;
};

export type NewsItem = {
  date: string; // ISO YYYY-MM-DD
  label: string; // category shown in the timeline (受賞 / 論文 / ラボ ...)
  body: string; // one-line text shown in the timeline
  /** Detail-page slug. When set, the item links to /news/{slug}/. */
  slug?: string;
  /** Detail-page heading (announcement title). Falls back to body. */
  title?: string;
  /** Main text for award / announcement detail pages. */
  summary?: string;
  /** One or more bibliographic entries (e.g., papers accepted at the same venue). */
  entries?: NewsEntry[];
  /** Extra external links shown on the detail page. */
  links?: { label: string; url: string }[];
};

// All news items in reverse-chronological order.  Add new items at the top.
export const allNews: NewsItem[] = [
  {
    date: "2026-12-29",
    label: "ラボ",
    body: "Affectosphere Group の2026年の研究実績をまとめました（国際ジャーナル15本、国際会議8本、受賞4件）。",
    slug: "20261229-2026-year-in-review",
    title: "Affectosphere Group 2026年の研究実績",
    summary:
      "Affectosphere Group が2026年に発表した論文と、受けた賞をまとめました。国際ジャーナルに15本、国際会議に8本の論文が採択・掲載され、4件の賞を受けました。国際会議のうち4本は、国際的な会議ランキング CORE で A* または A に格付けされた会議です。共同研究者のみなさま、ありがとうございました。来年もどうぞよろしくお願いいたします。",
    entries: [
      {
        venue: "国際ジャーナル（12本）",
        title: "Transport Policy ほか",
        summary:
          "Transport Policy（IF 6.2）、Information Processing & Management（IF 8.1）、Knowledge-Based Systems（IF 8.0）2本、Applied Soft Computing（IF 7.8）、AI & Society（IF 6.1）、Research Methods in Applied Linguistics（IF 5.5）、Applied Intelligence（IF 3.5）、New Generation Computing（IF 2.1）、Discover Artificial Intelligence、International Journal of Activity and Behavior Computing 2本。",
      },
      {
        venue: "国際ジャーナル（ほか3本）",
        title: "PLOS ONE ほか",
        summary:
          "PLOS ONE（IF 2.8）、Journal of Plankton Research（IF 2.0）、Journal of Ethnic Foods。",
      },
      {
        venue: "国際会議（8本）",
        title: "ICDM・WSDM・AAMAS ほか",
        summary:
          "IEEE ICDM 2026（CORE A*、採択率 19.93%）、WSDM 2027（CORE A、採択率 15.8%）、AAMAS 2027 Proceedings（CORE A、採択率 15.53%）、Findings of AAMAS 2027（採択率 18.67%）、IEEE SocialCom 2026、IEEE ZINC 2026、IEEE GCCE 2026（2本）。WSDM 2027 と AAMAS 2027 は2026年に採択され、2027年に開催されます。",
      },
      {
        venue: "受賞（4件）",
        title: "第26回貨物鉄道論文賞 最優秀賞 ほか",
        summary:
          "日本貨物鉄道株式会社 第26回貨物鉄道論文賞 最優秀賞、マーサージャパン 人と仕事の未来研究所 第3回懸賞論文 優秀賞、GeoSciAI2026（気象課題）学生賞、AI Grand Prix（日本情報教育学会 第10回研究会）大賞。",
      },
    ],
  },
  {
    date: "2026-12-24",
    label: "論文",
    body: "井下の単著論文が Transport Policy（IF 6.2）に採択されました。",
    slug: "20261224-transport-policy-noise-floor",
    title: "井下の単著論文が Transport Policy に採択",
    entries: [
      {
        title:
          "Targets below the noise floor: detection limits in the ex-post evaluation of Japan's 2024 driver-hours regulation",
        authors: "Keito Inoshita",
        venue: "Transport Policy (Elsevier, IF 6.2, Q1, SJR 1.435)",
        summary:
          "交通政策の事後評価は、施策によって成果が変わったかを問うが、施策が約束した大きさの変化をモニタリングのデータがそもそも検出できたのかを問うことはまれである。本研究は、トラック運転者の時間外労働を年960時間に制限した日本の2024年4月の規制について、この前提となる問いを調べた。政府の検討会は、対策を取らなければ道路貨物の輸送能力が14.2%不足すると見込み、その不足のうち1,000万トンを鉄道と内航海運に割り当てた。本研究は、構造時系列モデルによる反実仮想をプラセボ介入で較正し、各指標が見分けられる最小の変化に換算して、政策文書に示された大きさと比べた。得られた結果は3つである。第一に、見込まれた大きさの道路の実輸送量の減少は起きなかった。較正後、営業用トラックの輸送トン数は7.3%の変化を見分けられ、これは見込まれた不足の約半分にあたる。この判定は34通りの頑健性の確認すべてで変わらなかった。これは実輸送量の減少に上限を与えるが、輸送量の統計では観測できない輸送能力の見込みそのものは検証できない。第二に、モーダルシフトの想定は、書かれたとおりの形では検証できない。1,000万トンの増分は鉄道と内航海運の合計の2.9%にすぎず、どの確認でも検出できない。同じ表に示された3億6,000万トンという水準として読むと、33通りのうち27通りで否定されるが、較正後は否定されない。その差の大部分は、時期の定められていない対策なしの基準値と推定した反実仮想との間にある。第三に、目標が検証できるかどうかは、目標が書かれた時点で決まっている。それを決めるのは、目標の大きさ、区分への割り当て、モニタリングの指標、期間、そして対策なしの基準値の定め方と時点である。",
      },
    ],
  },
  {
    date: "2026-12-22",
    label: "論文",
    body: "井下の筆頭論文2本が AAMAS 2027 に採択されました（Proceedings に1本、Findings に1本）。",
    slug: "20261222-aamas2027-two-papers",
    title: "井下の筆頭論文2本が AAMAS 2027 に採択",
    entries: [
      {
        title:
          "When Is a Collection of Language Model Agents a Panel? Identity, Diversity and Fidelity in Subjective Multiagent Judgement",
        authors: "Keito Inoshita, Takato Ueno",
        venue: "AAMAS 2027 Proceedings（CORE A、採択率 15.53%）",
        summary:
          "言語モデルの出力を集めてパネルを作り、人間の注釈者のパネルのように扱うことが増えている。しかし主観的な課題では正解がなく、パネルの診断は誤りの相関に基づいているため、この扱いが妥当かを通常の方法では確かめられない。本研究は、正解を必要としない4つの測定からなる「同一性・多様性のパネル診断」を提案する。どのエージェントのパネルも、同じ項目を同じ手順でラベル付けした人間のパネルと比べて読む。4つの測定は、項目内の並べ替えによる帰無分布に対する判定者の主効果、実効パネルサイズ、項目への忠実度、不一致の位置を示す順位相関である。感情・攻撃性・推論・皮肉にわたる9言語の4コーパスで、6通りのパネルの作り方と8つのモデルを用いて実験した。その結果、判定者の同一性とパネルの多様性は別の性質であり、プロンプトで得られるのは前者だけであることが分かった。同じモデルからの繰り返しサンプリングには判定者の同一性がまったくなく、これは温度、モデルの系列、プロンプトの言い回し、コーパスによらなかった。ペルソナを与えると同一性ははっきり生まれるが、どちらの方法も人間のパネルの多様性には届かなかった。多様性だけなら簡単に作れる。調整していない1.5Bのモデルは5人の人間より大きな多様性を示したが、ラベルの付け方はラベルの周辺分布に従うだけの水準を下回った。意見を1回交換させると状況はかえって悪くなり、判定者の同一性が消えるかどうかは、交換そのものではなく、交換の指示の書き方で決まった。注釈者の履歴から学習した同一性だけが、項目に敏感なまま人間の多様性に近づいた。また、項目に沿って判断するパネルの中では、実効サイズが、その不一致を注釈の振り分けにどれだけ使えるかを予測した。",
      },
      {
        title:
          "Expression Invariance in AI-Mediated Deliberation: Auditing Whether Intensely Voiced Claims Are Represented",
        authors: "Keito Inoshita",
        venue: "Findings of AAMAS 2027（採択率 18.67%）",
        summary:
          "いまや言語モデルが熟議のまとめの文を書き、グループが誰の論点を支持しているとされるかを決めている。こうした仲介者の代表性の保証は、参加者が出した内容について定義されている。そのため、同じ内容でも語られ方の強さによって扱いを変える仲介者は見逃される。これは、民主主義理論が熟議の規範に見いだしてきた偏りである。本研究は、社会的選択の不変性の公理を代表性に当てはめた「表現の不変性」を定義する。そして、それが正当化された代表（justified representation）とは論理的に独立であること、すべての意見を一つの語り口にそろえればこの性質が厳密に成り立つこと、ただしその方法では、そろえる過程で失われる内容の分だけの代償を払って不変性を得ることを証明する。この公理の監査は、それ自体の反実仮想によって制約を受ける。最も強い語り口の意見では、感情的な言葉が飾りではなく命題そのものを担っているからである。そこで監査を入れ子の2層で行う。内容を保ったまま書き換えられる意見での実験と、その実験を内側に含む、コーパス全体での観察的な推定である。実際に運用されている仲介者による2,106件の5人の熟議と、3つのバックエンドそれぞれでの384組の対比較では、どちらの層でも懸念されていた不利な扱いは見られなかった。また、参加者本人の意見を使わずに生成したプラセボでも同じ結果になった。反実仮想を作れない範囲を測ることで、表現についての実験的な監査が成り立つ範囲を示す。",
      },
    ],
  },
  {
    date: "2026-12-16",
    label: "論文",
    body: "井下の単著論文が New Generation Computing（IF 2.1）に採択されました。",
    slug: "20261216-ngc-cdira",
    title: "井下の単著論文が New Generation Computing に採択",
    entries: [
      {
        title:
          "C-DIRA: Computationally Efficient Dynamic ROI Routing and Domain-Invariant Adversarial Learning for Lightweight Driver Behavior Recognition",
        authors: "Keito Inoshita",
        venue: "New Generation Computing (Springer, IF 2.1, Q2, SJR 0.600)",
        summary:
          "車内カメラから運転者の脇見・ながら運転などの行動を認識することは交通事故の防止に重要であり、計算資源の限られた車載機器で動く軽量なモデルが求められる。しかし、局所的な手がかりを使う既存手法は外部の検出器を動かすため計算量が増え、運転者ごとの違いへの対応には運転者IDの注釈が必要とされてきた。また、広く使われている画像単位の評価は、未見の運転者に対する性能を過大評価するおそれがある。本研究は、軽量バックボーンの特徴マップを再利用する条件付きの注目領域（ROI）経路と、クラスタリングで得た擬似ドメインを用いる敵対学習を統合した運転者行動認識モデル C-DIRA を提案する。State Farm データセットで運転者を分けた評価と、外部データセット 3MDAD での評価を行い、11の比較手法、統計検定、CPUでの計測と比べた。画像単位の評価では多くのモデルの正解率が0.989〜0.997に集中するのに対し、運転者を分けた評価では0.636〜0.890に広がった。C-DIRA は比較したモデルの中で最も低い水準の61.2M FLOPsと、8ビット量子化でのCPU遅延1.24 msを達成し、正解率は単一バックボーンと同等を保った。さらに C-DIRA は、同じバックボーン単体と比べて JPEG 圧縮下で0.062、3MDAD で0.027高い正解率を示し、これらの改善は ROI 経路を計算しない全体分類器の段階ですでに得られていた。経路の選び方の比較からは、学習したルーティングヘッドよりも確信度に基づく基準のほうが有効であることも分かった。これらの結果は、推論コストを増やさずに圧縮への頑健性と外部データへの汎化を高められること、そして条件付き計算の性能では ROI 経路に回す画像の選び方が鍵になることを示している。",
      },
    ],
  },
  {
    date: "2026-12-15",
    label: "論文",
    body: "井下の筆頭論文が Knowledge-Based Systems（IF 8.0）に採択されました。",
    slug: "20261215-kbs-disagreement-irony",
    title: "井下の筆頭論文が Knowledge-Based Systems に採択",
    entries: [
      {
        title:
          "Disagreement-Aware Uncertainty Detection for Large Language Model Oriented Irony Recognition",
        authors: "Keito Inoshita, Takato Ueno, Xiaokang Zhou, Katsutoshi Yada",
        venue: "Knowledge-Based Systems (Elsevier, IF 8.0, Q1, SJR 1.753)",
        summary:
          "大規模言語モデルは、人によって判断が分かれる問題にも使われているが、モデルの不確実性の信号がこの判断の割れを反映しているかは分かっていない。本研究は、注釈者の判断の割れを偶然的不確実性（aleatoric）の操作的な代理とし、注釈者が一致する項目でのモデルの誤りを認識的不確実性（epistemic）の代理とする、注釈に基づく診断の枠組み CONTEST（CONtraction TEST）を提案する。CONTEST で、4つの最先端モデル、0.5Bから32BまでのQwen2.5、1Bから32BまでのOLMo-2を、5言語の6つの皮肉・アイロニーのコーパスで監査した。5つのコーパスはラベルについての判断の割れを記録し、Conversational Sarcasm Corpus（CSC）は段階的な強さの評定のばらつきを記録している。第一に、単一モデルの不確実性の信号は、注釈者の判断の割れと弱くしか対応しない。第二に、Qwen2.5を大きくすると、ラベルの割れを記録した5つのコーパスすべてとCSCで、判断が割れる項目よりも一致する項目のほうで balanced accuracy が大きく上がる。この差のある縮約は、層の分け方、比較するモデルの両端、シード、プロンプトの言語を変えても保たれる。正解ラベルのノイズによる帰無モデルはその28.3%から91.4%を説明し、それを超える部分は4つのコーパスで有意だったが、ドイツ語とイタリア語のコーパスでは有意でなかった。OLMo-2 での再現は部分的だった。OLMo-2 は「No」と答える偏りが強く、balanced accuracy での効果は0.023〜0.106にとどまったが、しきい値によらない AUROC 版では5つのコーパスで0.143〜0.344だった。第三に、同じ系列の2つの小さなモデルの差は、大きなモデルが正す誤りを見分ける。その全項目での AUROC は6つのコーパスすべてで偶然を上回った。ただし CSC では、小さなモデルの誤りの中では向きが逆になった。ラベルを使わない信号でコストと精度のカスケードを改善できたものはなかったため、この縮約のプローブはルーティングの規則ではなく診断として位置づける。",
      },
    ],
    links: [{ label: "コード（GitHub）", url: "https://github.com/keito-git/contest-sarcasm-uncertainty" }],
  },
  {
    date: "2026-12-14",
    label: "ラボ",
    body: "井下と上野孝斗さん（滋賀大学）が提案した JSAI2027 のスペシャルトラック「感情の主体としてのAI」（STH5）で、発表を募集します。",
    slug: "20261214-jsai2027-special-track-sth5",
    title: "JSAI2027 スペシャルトラック「感情の主体としてのAI」発表募集",
    summary:
      "2027年度 人工知能学会全国大会（第41回、JSAI2027）で、井下敬翔（関西大学）と上野孝斗さん（滋賀大学）が提案したスペシャルトラック「感情の主体としてのAI：AIの感情を作る・読み解く・評価する」（STH5）が採択されました。このトラックでの発表を募集します。発表申込の締切は2027年2月3日（水）14時です。",
    entries: [
      {
        venue: "トラックの趣旨",
        title: "AIを感情の主体として捉える",
        summary:
          "これまでの感情AI研究は、人間の感情を認識・推定することを中心としてきました。大規模言語モデルやAIエージェントの発展により、AI自体が感情に相当する内部状態を持つのか、それが推論や意思決定にどう影響するのかという問いが生まれています。このトラックでは、AIを感情の主体として捉える研究を集めて議論します。AIに主観的な経験があることは前提としません。計算論的・機能的な立場から懐疑的な立場まで、幅広い議論を歓迎します。",
      },
      {
        venue: "募集する研究",
        title: "作る・読み解く・評価する",
        summary:
          "① 感情的な状態や機能の設計、② 内部表現や感情構造の理解、③ 評価手法、社会的影響、倫理・哲学的課題に関する研究を募集します。キーワードは、AIの感情、感情の計算モデル、LLMの内部表現と解釈可能性、人間とAIの感情構造の比較、感情AIの評価と倫理です。機械学習、自然言語処理、認知科学、心理学、哲学など、分野は問いません。",
      },
      {
        venue: "発表申込",
        title: "2026年12月22日〜2027年2月3日 14時",
        summary:
          "大会の投稿サイト（Confit）で申し込み、投稿区分で「スペシャルトラック」、トラックの一覧で「STH5」を選んでください。原稿は2〜4ページ、日本語または英語で、締切は2027年2月17日（水）14時です。発表方法は口頭（現地・オンライン）とポスター（現地）で、投稿数などにより変わることがあります。発表は1人1件までで、共著者としては複数の発表に加われます。採択通知は3月17日（水）の予定です。",
      },
      {
        venue: "大会",
        title: "2027年6月8日〜11日、長崎・オンライン",
        summary:
          "現地会場は出島メッセ長崎です。参加費や発表費、原稿の様式などは、大会のウェブサイトをご確認ください。",
      },
    ],
    links: [
      { label: "スペシャルトラック STH5 の概要（JSAI2027）", url: "https://conf.ai-gakkai.or.jp/jsai2027/st/#STH5" },
      { label: "論文投稿の募集（JSAI2027）", url: "https://conf.ai-gakkai.or.jp/jsai2027/cfp/" },
      { label: "重要日程（JSAI2027）", url: "https://conf.ai-gakkai.or.jp/jsai2027/important-dates/" },
    ],
  },
  {
    date: "2026-12-11",
    label: "論文",
    body: "井下の筆頭論文が Applied Intelligence（IF 3.5）に採択されました。",
    slug: "20261211-applied-intelligence-milt",
    title: "井下の筆頭論文が Applied Intelligence に採択",
    entries: [
      {
        title:
          "MiLT: A Model-in-the-Loop Pipeline for Labeling and Uncertainty Triage in Night Camera-Trap Wildlife Monitoring",
        authors: "Keito Inoshita, Kohei Hisayama, Haruto Sugeno, Kota Nojiri",
        venue: "Applied Intelligence (Springer, IF 3.5, Q2, SJR 0.889)",
        summary:
          "里山の農林業景観では、ニホンジカ（Cervus nippon）、イノシシ（Sus scrofa）、ニホンザル（Macaca fuscata）による農林業被害が、社会経済上の課題として続いている。カメラトラップを使えば広い範囲を監視できるが、専門家が注釈に割ける時間は限られ、分類器は撮影条件の違い（ドメインシフト）で性能が落ちる。既存研究は、半自動のラベル付け、確認の優先順位付け、生態学的な出力の忠実さを、たいてい別々の問題として扱ってきた。本研究は、BioCLIPの埋め込みによるクラスタリング、層別したシードの確認、ロジスティック回帰による自動ラベル付け、確信度の順に並べた確認という既存の部品をつないだ、応用ワークフローと評価の枠組み MiLT（Model-in-the-Loop Uncertainty-aware Labeling and Triage）を提案する。専門家が確認した SatoyamaCT ベンチマークの夜間赤外画像の切り出しで評価し、3つの主な結果を得た。第一に、2名の注釈者による盲検の監査で、確信度0.9以上の切り出しの自動ラベルの誤り率は0.39%と1.15%であり、確認を普通種の確信度の低い切り出しに絞る運用を支持した。ただし、希少種はこの範囲に入る切り出しが少なく、同じ結論は出せなかった。第二に、確信度の順に確認すると、ランダムな順やCoresetよりも効率よく精度と種構成の忠実さを回復できた。BADGEと比べると、バックボーンと再学習の有無によって、わずかに劣る場合から上回る場合まであった。第三に、あらかじめ決めた希少種の集合に割り当てた確率の和を使う運用上のヒューリスティック RCTA（Rare-Class Targeted Acquisition）により、確認の予算10%で確認できた希少種の割合が、BioCLIPでは22.5%から44.2%へ、DINOv2では22.5%から80.7%へ上がった。この改善は、BioCLIPでは全体の精度の効率を下げ、新しい地点では普通種のリストが正しいことに依存した。MiLT は、大規模なGPUでの微調整なしに使える、軽量で監査可能な野生動物モニタリングのワークフローである。",
      },
    ],
    links: [{ label: "コード（GitHub）", url: "https://github.com/keito-git/milt-pipeline" }],
  },
  {
    date: "2026-12-10",
    label: "論文",
    body: "井下の筆頭論文が Information Processing & Management（IF 8.1）に採択されました。",
    slug: "20261210-ipm-dominant-language-prior",
    title: "井下の筆頭論文が Information Processing & Management に採択",
    entries: [
      {
        title:
          "Large Language Models Pull Low-Resource Emotion toward a Dominant-Language Prior",
        authors: "Keito Inoshita, Lisa Shimazu",
        venue: "Information Processing & Management (Elsevier, IF 8.1, Q1, SJR 1.845)",
        summary:
          "低リソース言語の感情データを作るために、大規模言語モデル（LLM）を注釈者として使う方法が急速に広がっているが、LLMは事前学習で身につけた高リソース言語の感情の分布を持ち込むおそれがある。この引き寄せはこれまで定性的にしか観察されておらず、その向きと大きさを反証可能な形で測る枠組みはなかった。本研究は、全体の乖離、英語への翻訳を経由することで生じる翻訳調の成分、高リソース言語の感情の事前分布へ引き寄せられる漏洩の成分、母語話者の分布の集中度、の4つの相補的な指標からなる監査の枠組みを提案し、漏洩が高リソース言語の事前分布の方向へ系統的に偏っているかを方向つきの並べ替え検定で調べた。7つのオープンウェイトLLMと最大23言語で、すべてのモデルに系統的な漏洩が確認され、複数の参照分布でも再現し、言語の違いに固有に結びついていた。漏洩は個々の注釈の誤りによって生じ、母語話者の注釈者全員の判断が一致するテキストでも残った。英語と英語以外の高リソース言語のどちらの方向への漏洩かは統計的に区別できなかったため、高リソース言語に共通する感情の傾向への引き寄せであり、その源として最も可能性が高いのは英語であると解釈した。言語のリソース量との関係は3つの参照コーパスのうち1つでのみ見られ、その言語の例文を示して抑える方法の効果は限定的でモデルによって異なった。以上から、推論の精度とモデルの規模を注釈の質に影響しうる交絡要因として報告すること、偏りの除去そのものも監査の対象にすること、LLMで低リソース言語の感情データを作る際には漏洩の測定と偏り除去の検証を組み込むことを提言した。",
      },
    ],
  },
  {
    date: "2026-11-30",
    label: "受賞",
    body: "井下が マーサージャパン 人と仕事の未来研究所 第3回懸賞論文 にて優秀賞を受賞しました。",
    slug: "20261130-mercer-prize-essay",
    title: "マーサージャパン 第3回懸賞論文 にて優秀賞を受賞",
    summary:
      "マーサージャパン 人と仕事の未来研究所が主催する「第3回懸賞論文」において、井下の論文が優秀賞を受賞しました。最優秀賞は該当なしで、優秀賞には2本が選ばれました。受賞論文は、厚生労働省「女性の活躍推進企業データベース」の3時点をつないだ31,352社のパネルと約1万件の説明文を用いて、男女の賃金の差異の開示が企業の行動の変化につながる経路のどこに断絶があるのかを分析したものです。差の差分析では、公表義務に帰属できる女性管理職比率の変化は検出されませんでした。また、公表されている指標で説明できる企業間の差は18.9%で、期限付きの数値目標を記した企業は1.1%でした。これらの結果をもとに、格差の分解と期限付きの是正計画を求める「説明責任型開示」への段階的な転換を提案しています。",
    entries: [
      {
        title: "開示は職場を動かしたか―女性の活躍推進企業データベース3万社パネルが示す「三つの断絶」と説明責任型開示への転換―",
        authors: "井下 敬翔",
        venue: "第3回懸賞論文（マーサージャパン 人と仕事の未来研究所）",
      },
    ],
    links: [{ label: "選考結果（マーサージャパン）", url: "https://www.mercer.com/ja-jp/insights/future-of-work-institute/3rd-prize-article-contest-result/" }],
  },
  {
    date: "2026-11-24",
    label: "論文",
    body: "井下の単著論文が Knowledge-Based Systems（IF 8.0）に採択されました。",
    slug: "20261124-kbs-ace-net",
    title: "井下の単著論文が Knowledge-Based Systems に採択",
    entries: [
      {
        title:
          "ACE-Net: Diagnosing Learned Deep Prior Injection for Fine-Grained Emotion Recognition in Under-Determined Texts",
        authors: "Keito Inoshita",
        venue: "Knowledge-Based Systems (Elsevier, IF 8.0, Q1, SJR 1.753)",
        summary:
          "短い文や感情語を含まない文では、表面の文字列だけでは書き手の感情が決まらないことが多く、細かな感情カテゴリの認識は難しい。外部資源に頼る手法は規模が大きく、LLMが生成した文脈を入力にそのまま連結しても改善しないことが知られていたが、文脈の注入がどのような条件で効くのかは明らかでなかった。本研究は、LLMが事前に生成した文脈の説明を蒸留してプロトタイプ辞書にまとめ、合成した文脈ベクトルをTransformerの中間層に注入する ACE-Net（Adaptive Context-Embedding Network）を提案した。辞書の作成に感情ラベルは不要で、推論時にLLMを呼び出さず、追加パラメータもわずかである。統制したアブレーションから、辞書の内容・離散的な選択・適応的な温度はいずれも単独では寄与せず、改善の全体が中間層の一定範囲に注入される単一の学習済み事前ベクトルに帰着し、改善を左右するのは注入の深さであることを示した。性質の異なる3つのベンチマークでは、文脈が不足するデータでのみ有意な改善が得られ、文脈が十分なデータでは改善がなかった。さらに、少数のラベル付き標本から計算する内部指標 FORGE-Ω が、注入がどの入力に効くかを事前に見分ける診断として、異なるバックボーンでも機能することを示した。",
      },
    ],
    links: [
      { label: "コード（GitHub）", url: "https://github.com/keito-git/ace-net" },
      { label: "データ（Zenodo）", url: "https://doi.org/10.5281/zenodo.23415199" },
    ],
  },
  {
    date: "2026-11-18",
    label: "受賞",
    body: "井下が 日本貨物鉄道株式会社 第26回貨物鉄道論文賞 にて最優秀賞を受賞しました。",
    slug: "20261118-kamotsu-tetsudo-ronbunsho",
    title: "第26回貨物鉄道論文賞 にて最優秀賞を受賞",
    summary:
      "日本貨物鉄道株式会社（JR貨物）が主催する「第26回貨物鉄道論文賞」において、井下の論文が最優秀賞を受賞しました。受賞論文は、国土交通省の貨物地域流動調査（2020～2024年度）を用いて全国の区間ごとに期待される鉄道コンテナの分担率を統計モデルと機械学習で推定し、期待を持続的に下回る区間からモーダルシフトの潜在量を推計したものです。",
    entries: [
      {
        title: "鉄道コンテナの「伸びしろ」はどこにあるか――公的流動統計と機械学習による区間別モーダルシフト潜在量の推計と優先回廊の提案――",
        authors: "井下 敬翔",
        venue: "第26回貨物鉄道論文賞（日本貨物鉄道株式会社）",
      },
    ],
  },
  {
    date: "2026-11-18",
    label: "受賞",
    body: "井下が NHK財団 第4回インフォメーション・ヘルスAWARD オープン部門 にて準グランプリを受賞しました。",
    slug: "20261118-information-health-award",
    title: "第4回インフォメーション・ヘルスAWARD オープン部門 にて準グランプリを受賞",
    summary:
      "一般財団法人NHK財団が主催する「第4回インフォメーション・ヘルスAWARD」のオープン部門において、井下が準グランプリを受賞しました。本アワードは、情報との付き合い方のバランス（インフォメーション・ヘルス）に関するアイデアや取り組みを募集するものです。",
  },
  {
    date: "2026-11-18",
    label: "論文",
    body: "井下が筆頭の共著論文が IEEE SocialCom 2026 に採択されました。",
    slug: "20261118-socialcom2026-lslm-bcf",
    title: "井下が筆頭の共著論文が IEEE SocialCom 2026 に採択",
    entries: [
      {
        title:
          "Label-Conditioned Speaker–Listener Model with Bayes-Based Cross-Family Fusion for LLM-Oriented Sarcasm Recognition",
        authors: "Keito Inoshita, Xiaokang Zhou, Akira Kawai, Huazhong Liu, Katsutoshi Yada",
        venue: "IEEE SocialCom 2026",
        summary:
          "LLMは皮肉な文章を生成できるが、その生成能力を実際の皮肉投稿の識別にどう生かせるかは明らかでない。本研究は、皮肉／非皮肉のラベルを条件として文章の書かれ方を学習した話者（Speaker）LLMと、ラベルトークンのロジット差で投稿を採点する識別的な聞き手（Listener）LLMを組み合わせる LSLM-BCF を提案した。話者は観測された投稿の尤度を両ラベルの下で計算し、ベイズの定理により尤度比を皮肉の事後オッズに変換するため、文章を生成せずに採点できる。異なるモデルファミリーの2つの話者のスコアを平均して聞き手のスコアと統合し、一方の話者は事後正則化尤度（PRL）損失で学習する。4つの皮肉データセットで比較手法中最高のF1を達成し、すべてのデータセットで聞き手単体のテストAUCを改善した（iSarcasm で0.889）。分析から、改善は投稿ごとの話者情報に由来し、異なるファミリーの統合は単一話者との統合より安定していることを示した。",
      },
    ],
  },
  {
    date: "2026-11-17",
    label: "論文",
    body: "井下の筆頭論文が Research Methods in Applied Linguistics（IF 5.5）に採択されました。",
    slug: "20261117-rmal-argument-rarity",
    title: "井下の筆頭論文が Research Methods in Applied Linguistics に採択",
    entries: [
      {
        title:
          "Argument Rarity as a Measure of Essay Originality in the Age of AI-Assisted Writing",
        authors: "Keito Inoshita, Michiaki Omura, Tsukasa Yamanaka, Go Maeda, Kentaro Tsuji",
        venue: "Research Methods in Applied Linguistics (Elsevier, IF 5.5)",
        summary:
          "LLMが流暢で整ったエッセイを書けるようになり、文章評価では論証の独創性が重要な対象になっている。本研究は、同じ課題に対する学生エッセイを参照コーパスとし、主張・根拠・論証構造の希少性として独創性のうち新規性の側面を測る枠組み AROA（Argument Rarity-based Originality Assessment）を提案した。2つの資料型課題の学生エッセイ1,354本と GPT-4.1-mini が生成したエッセイ1,000本に適用したところ、AIのエッセイは集団として著しく均質で、集団内の主張の多様性は学生の約3分の1だった。一方、個々の主張が学生より典型的だったのは1課題のみで、根拠は典型的とはいえなかった。AIのエッセイを参照コーパスに加えると主張の希少性の差は見かけ上3倍以上に広がり、参照コーパスの構成が希少性の意味を決めることを示した。摂動実験では捏造した根拠にも得点が付くことなども分かり、希少性を独創性と解釈するにはさらなる検証が必要としている。",
      },
    ],
  },
  {
    date: "2026-11-06",
    label: "論文",
    body: "井下の共著論文が Journal of Ethnic Foods に採択されました。",
    slug: "20261106-jef-kyotango-butyrate",
    title: "井下の共著論文が Journal of Ethnic Foods に採択",
    entries: [
      {
        title:
          "Diachronic Analysis of Food Culture and Butyrate Production Potential in the Kyotango Region, Japan: From the Jomon Period to the Present",
        authors: "Yutaro Inoshita, Keito Inoshita",
        venue: "Journal of Ethnic Foods (Springer Nature)",
        summary:
          "百寿者の割合が全国平均の約3倍で、腸内に酪酸産生菌が多いことで知られる京都府京丹後市について、縄文時代から現代までの6つの時代の食文化資料を、大規模言語モデル（LLM）を文献統合の道具として横断的にまとめた叙述的統合レビュー。浜詰貝塚の考古資料、延喜式、毛吹草、近世の郷土料理調査、現代のコホート研究を、酪酸産生菌が利用する食材と照らし合わせた。多様な海産物と食物繊維源はすべての時代に見られ、保存食・発酵食品は時代とともに加わり、へしこに至る。各時代を4軸の指標（BPPS）で評価し、1名と3種のオープンなLLMによる採点の一致度は高かった（ICC(2,k) = 0.91）。延喜式（927年）に丹後国の貢納品として記された山椒が現代のへしこ作りにも使われ続けていることを示し、京丹後の腸内環境が縄文期にさかのぼる食文化の構造を反映している可能性を提起した。因果の検証は今後の実証研究に委ねている。",
      },
    ],
  },
  {
    date: "2026-11-03",
    label: "論文",
    body: "井下の単著論文が WSDM 2027（Main Conference, Rank A）に採択されました。Main Conference の採択率は15.8%（査読対象1,756件中277件）でした。",
    slug: "20261103-wsdm2027-free-anchors",
    title: "井下の単著論文が WSDM 2027 に採択",
    entries: [
      {
        title:
          "Adding Judges Is Not Enough: Free Anchors for Identifiable LLM Judge Panels",
        authors: "Keito Inoshita",
        venue: "WSDM 2027 (Main Conference)",
        summary:
          "LLMを評価者（judge）として並べたパネルは、判定者を増やせば信頼できると考えられてきた。本論文は、判定者を足して効くかどうかは判定者の数ではなく、判定に使うプールと評価契約の条件で決まることを示す。パネルをファミリー単位の潜在クラスモデルとして扱い、識別に必要な条件と、ファミリーを足しても消えない混同の下限を導いた。ファミリーが識別力を増やすのは、その誤りが既存のファミリーから導けない場合だけで、二値ラベルでは調達の前に2つの尤度比で判定できる。独立に判定された2つのパネルでは、最初のファミリー以降のファミリーで識別集合の直径が縮むことは検出されず、二値の判定は検証した69件すべてを当てた。プールに既にある正解確認済みの明確な2項目で直径は18%縮んだが、LLMJudgeパネルではそうした項目が1つの関連度レベルにしかない。",
      },
    ],
  },
  {
    date: "2026-10-15",
    label: "論文",
    body: "井下の単著論文が Applied Soft Computing（IF 7.8）に採択されました。",
    slug: "20261015-asc-driver-intervention",
    title: "井下の単著論文が Applied Soft Computing に採択",
    entries: [
      {
        title:
          "Safety-Aware Evaluation of LLM-Generated Driver Intervention Messages through Multi-Task Risk Fusion",
        authors: "Keito Inoshita",
        venue: "Applied Soft Computing (Elsevier, IF 7.8)",
        summary:
          "LLMが生成する運転者向けの介入メッセージを、安全性の観点から評価する枠組み。複数のリスク次元をマルチタスクで統合し、メッセージを多面的に採点する。",
      },
    ],
  },
  {
    date: "2026-09-16",
    label: "論文",
    body: "井下の単著論文が 情報処理学会論文誌デジタルプラクティス に採録されました。",
    slug: "20260916-ipsj-dp-uncertainty",
    title: "井下の単著論文が 情報処理学会論文誌デジタルプラクティス に採録",
    entries: [
      {
        title:
          "「LLMはラベルを出すが不確実性は出さない」という壁をどう越えるか -主観的判断タスクへの生成AI導入における実装・運用プラクティス-",
        authors: "井下敬翔",
        venue: "情報処理学会論文誌デジタルプラクティス（2027年4月号 掲載予定）",
      },
    ],
  },
  {
    date: "2026-09-16",
    label: "受賞",
    body: "井下が 公益社団法人教育文化協会 第23回 私の提言募集 にて奨励賞を受賞しました。",
    slug: "20260916-watashi-no-teigen",
    title: "第23回 私の提言募集 にて奨励賞を受賞",
  },
  {
    date: "2026-09-16",
    label: "受賞",
    body: "井下が 若者を考えるつどい2026「働くってなんだろう」エッセイ にて勤労青少年躍進会理事長賞を受賞しました。",
    slug: "20260916-hataraku-essay",
    title: "「働くってなんだろう」エッセイ にて勤労青少年躍進会理事長賞を受賞",
  },
  {
    date: "2026-08-16",
    label: "論文",
    body: "井下が筆頭の共著論文が IEEE ICDM 2026 (Research Track, Rank A*) に採択されました。Research Track の採択率は19.93%（投稿1,450件中289件）でした。",
    slug: "20260816-icdm2026-bsetd",
    title: "井下が筆頭の共著論文が IEEE ICDM 2026 に採択",
    entries: [
      {
        title:
          "Bayesian Spectral Emotion Transition Discovery from Multi-Annotator Disagreement",
        authors: "Keito Inoshita, Takato Ueno",
        venue: "IEEE ICDM 2026 (Research Track)",
        summary:
          "アノテーター間の不一致を「ノイズ」ではなく「信号」として扱い、多アノテーターのソフトラベルから感情の遷移構造を教師なしで発見する2段階フレームワーク（BSETD）。ベイズ的な遷移確率推定（Dirichlet-Multinomial階層モデル＋FDR制御）とグラフスペクトル分解により、感情の慣性（inertia）と伝染（contagion）を分離する。5コーパスの多言語横断検証で、心理学的知見（Plutchik／Russell 等）と整合することを示した。",
      },
    ],
  },

  {
    date: "2026-08-11",
    label: "論文",
    body: "井下の単著論文が AI & Society（Springer, IF 6.1）に採択されました。",
    slug: "20260811-ai-society-silos",
    title: "井下の単著論文が AI & Society に採択",
    entries: [
      {
        title:
          "Bridging the Silos in Affective AI: A Critical Perspective from Data to Society",
        authors: "Keito Inoshita",
        venue: "AI & Society (Springer)",
        summary:
          "感情コンピューティングを6層のパイプラインとして捉え直し、分野を横断して連鎖する4つの断絶（サイロ）を診断し、それらに噛み合う5つの統合的な設計指針を提示する立場表明論文。Affective AIを、人間の感情主体性を尊重すべき社会技術システムとして位置づける。",
      },
    ],
  },
  {
    date: "2026-08-11",
    label: "論文",
    body: "井下の共著論文2本が IEEE GCCE 2026 に採択されました（うち1本は奥河が筆頭）。",
    slug: "20260811-gcce2026",
    title: "井下の共著論文2本が IEEE GCCE 2026 に採択",
    entries: [
      {
        title:
          "Re-Defining Vanishing Municipalities in Japan: A Multidimensional Clustering and SLM-Based Policy Insight Framework",
        authors: "Toma Okugawa, Keito Inoshita",
        venue: "IEEE GCCE 2026",
        summary:
          "「消滅可能性自治体」を20〜39歳女性人口の減少という単一指標ではなく、125の指標・1,721自治体から多次元にクラスタリング（UMAP＋HDBSCAN＋SHAP）し、各クラスタのプロファイルを小規模言語モデル（SLM）へRAGで与えて自治体別の政策提言を生成する、再現可能な枠組み（UBRS）を提案した研究。",
      },
      {
        title:
          "Behavioral Fidelity and Philosophy-Grounded Design for Self-Reflective Conversational AI",
        authors: "Takumi Matsuo, Keito Inoshita",
        venue: "IEEE GCCE 2026",
        summary:
          "LLM対話エージェントが設計者の意図した振る舞いの仕様に実際に従っているかを定量化する評価枠組み「Behavioral Fidelity（BF）」を提案。LLM-as-judgeによる戦略分類・KLダイバージェンス分析・逐次制約検証で検査し、言語哲学に基づく自己省察アプリ Mirra へ適用。消費者向けAIには振る舞いの検証と目的整合的な設計の両方が必要であることを示す研究。",
      },
    ],
  },

  {
    date: "2026-08-05",
    label: "受賞",
    body: "日本情報教育学会 第10回研究会「AI Grand Prix」にて大賞を受賞しました。",
    slug: "20260805-ai-grand-prix",
    title: "「AI Grand Prix」にて大賞を受賞",
    summary:
      "日本情報教育学会 第10回研究会にて開催された「AI Grand Prix」において、大賞を受賞しました。",
  },
  {
    date: "2026-07-01",
    label: "論文",
    body: "井下の共著論文が PLOS ONE および Journal of Plankton Research に掲載されました。",
    slug: "20260701-papers-plosone-jpr",
    title: "井下の共著論文2本が PLOS ONE / Journal of Plankton Research に掲載",
    entries: [
      {
        title:
          "Historical, taxonomic, and cultural patterns in scientific naming across Animalia",
        authors: "Kota Nojiri, Keito Inoshita, Haruto Sugeno, Takumi Taga",
        venue: "PLOS ONE",
        summary:
          "動物界全体を対象に、学名の語源に見られる歴史的・分類学的・文化的なパターンを大規模に分析した研究。",
      },
      {
        title:
          "Applying large language models to expert-based etymological classification in zooplankton",
        authors: "Haruto Sugeno, Keito Inoshita, Kota Nojiri, Takumi Taga",
        venue: "Journal of Plankton Research",
        summary:
          "大規模言語モデルを用いて、専門家ベースの動物プランクトンの語源分類を支援する手法を提案した研究。",
      },
    ],
  },
  {
    date: "2026-05-27",
    label: "ラボ",
    body: "Affectosphere Group のウェブサイトを公開しました。",
    slug: "20260527-website-launch",
    title: "Affectosphere Group ウェブサイトを公開",
    summary:
      "感情×AI（affective computing）の研究を発信する Affectosphere Group のウェブサイトを公開しました。",
  },
  {
    date: "2026-05-24",
    label: "受賞",
    body: "JpGU・JSAI 主催「GeoSciAI2026」気象課題にて学生賞を受賞しました。",
    slug: "20260524-geosciai-meteorology",
    title: "「GeoSciAI2026」気象課題にて学生賞を受賞",
    summary:
      "日本地球惑星科学連合（JpGU）・人工知能学会（JSAI）が主催する「GeoSciAI2026」の気象課題において、学生賞を受賞しました。",
  },
];

// Items rendered on the Home page (top 5 by date).
export const recentNews: NewsItem[] = allNews.slice(0, 5);

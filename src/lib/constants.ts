// SmartFlow AI LP - 型定義 & テキストコンテンツ定数

// ========================================
// 型定義
// ========================================

type Stat = {
  readonly value: string;
  readonly label: string;
};

type HeroContent = {
  readonly catchCopy: string;
  readonly subCopy: string;
  readonly cta: string;
  readonly ctaSub: string;
  readonly stats: readonly Stat[];
};

type FeatureIcon = "mail" | "document" | "chart";

type FeatureItem = {
  readonly title: string;
  readonly description: string;
  readonly benefit: string;
  readonly icon: FeatureIcon;
};

type FeaturesContent = {
  readonly sectionTitle: string;
  readonly sectionSubtitle: string;
  readonly items: readonly FeatureItem[];
};

type PricingPlan = {
  readonly name: string;
  readonly price: string;
  readonly unit: string;
  readonly description: string;
  readonly features: readonly string[];
  readonly cta: string;
  readonly highlighted: boolean;
  readonly badge?: string;
};

type PricingContent = {
  readonly sectionTitle: string;
  readonly sectionSubtitle: string;
  readonly plans: readonly PricingPlan[];
};

type FaqItem = {
  readonly question: string;
  readonly answer: string;
};

type FaqContent = {
  readonly sectionTitle: string;
  readonly items: readonly FaqItem[];
};

type CtaContent = {
  readonly title: string;
  readonly subtitle: string;
  readonly cta: string;
  readonly ctaSub: string;
};

type NavLink = {
  readonly label: string;
  readonly href: string;
};

type FooterContent = {
  readonly companyName: string;
  readonly copyright: string;
  readonly links: {
    readonly product: readonly NavLink[];
    readonly support: readonly NavLink[];
    readonly legal: readonly NavLink[];
  };
};

type NavContent = {
  readonly logo: string;
  readonly links: readonly NavLink[];
  readonly cta: string;
};

// ========================================
// 1. ヒーローセクション
// ========================================
export const HERO: HeroContent = {
  catchCopy: "面倒な業務は、AIに任せよう。",
  subCopy:
    "メール対応、議事録作成、データ分析。SmartFlow AI が日々のルーティンを自動化し、あなたのチームを本来の仕事に集中させます。",
  cta: "無料で試してみる",
  ctaSub: "クレジットカード不要・最短1分で開始",
  stats: [
    { value: "500社+", label: "導入企業数" },
    { value: "月40時間", label: "平均削減時間" },
    { value: "98%", label: "継続利用率" },
  ],
} as const;

// ========================================
// 2. 機能紹介
// ========================================
export const FEATURES: FeaturesContent = {
  sectionTitle: "3つの機能で、業務をまるごと自動化",
  sectionSubtitle:
    "SmartFlow AI は中小企業が最も時間を費やす3つの業務を自動化します。",
  items: [
    {
      title: "メール対応の自動化",
      description:
        "受信メールの内容を理解し、返信ドラフトを自動生成。テンプレートでは対応できない個別案件も、文脈を読み取って適切に対応します。",
      benefit: "メール対応時間を最大70%削減",
      icon: "mail",
    },
    {
      title: "議事録作成の自動化",
      description:
        "会議の録音データから要点を抽出し、議事録を自動作成。決定事項・アクションアイテムを整理し、参加者へ即時共有できます。",
      benefit: "会議後の作業をゼロに",
      icon: "document",
    },
    {
      title: "データ分析の自動化",
      description:
        "売上データやアンケート結果をAIが自動分析。傾向の把握からレポート作成まで、専門知識がなくてもデータドリブンな意思決定を実現します。",
      benefit: "分析レポートを数分で作成",
      icon: "chart",
    },
  ],
} as const;

// ========================================
// 3. 料金プラン
// ========================================
export const PRICING: PricingContent = {
  sectionTitle: "シンプルな料金体系",
  sectionSubtitle:
    "チームの規模に合わせて選べる3つのプラン。すべてのプランに14日間の無料トライアル付き。",
  plans: [
    {
      name: "スターター",
      price: "9,800",
      unit: "月額（税抜）",
      description: "まずは試したい小規模チーム向け",
      features: [
        "ユーザー数: 最大5名",
        "メール自動返信: 月500通",
        "議事録作成: 月10回",
        "基本データ分析",
        "メールサポート",
      ],
      cta: "無料で始める",
      highlighted: false,
    },
    {
      name: "ビジネス",
      price: "29,800",
      unit: "月額（税抜）",
      description: "本格導入したい成長企業に最適",
      features: [
        "ユーザー数: 最大20名",
        "メール自動返信: 無制限",
        "議事録作成: 無制限",
        "高度なデータ分析・レポート",
        "優先チャットサポート",
        "API連携",
      ],
      cta: "無料で始める",
      highlighted: true,
      badge: "人気No.1",
    },
    {
      name: "エンタープライズ",
      price: "要お問い合わせ",
      unit: "",
      description: "大規模チーム・カスタム要件に対応",
      features: [
        "ユーザー数: 無制限",
        "全機能無制限",
        "専用環境（オンプレ対応可）",
        "カスタムAIモデル調整",
        "専任カスタマーサクセス",
        "SLA保証",
      ],
      cta: "お問い合わせ",
      highlighted: false,
    },
  ],
} as const;

// ========================================
// 4. FAQ
// ========================================
export const FAQ: FaqContent = {
  sectionTitle: "よくあるご質問",
  items: [
    {
      question: "導入にどれくらい時間がかかりますか？",
      answer:
        "アカウント作成から利用開始まで最短1分です。既存ツール（Gmail、Slack、Google Driveなど）との連携も、画面の案内に沿って数クリックで完了します。",
    },
    {
      question: "セキュリティは大丈夫ですか？",
      answer:
        "SOC 2 Type II認証を取得済みです。データは全て暗号化され、日本国内のサーバーで処理されます。お客様のデータをAIモデルの学習に使用することはありません。",
    },
    {
      question: "無料トライアル後、自動的に課金されますか？",
      answer:
        "いいえ。14日間のトライアル終了後、有料プランへの切り替えはお客様ご自身で行っていただきます。クレジットカードの事前登録も不要です。",
    },
    {
      question: "既存のツールとの連携はできますか？",
      answer:
        "Gmail、Outlook、Slack、Google Drive、Notion、Salesforceなど、主要なビジネスツールと連携可能です。APIも提供しているため、自社システムとの連携も柔軟に対応できます。",
    },
    {
      question: "途中でプランを変更できますか？",
      answer:
        "はい、いつでもアップグレード・ダウングレードが可能です。アップグレードは即時反映、ダウングレードは次回請求日から適用されます。",
    },
  ],
} as const;

// ========================================
// 5. 最終CTAセクション
// ========================================
export const FINAL_CTA: CtaContent = {
  title: "業務の自動化を、今日から始めよう。",
  subtitle:
    "500社以上が選んだSmartFlow AI。14日間の無料トライアルで、チームの生産性がどう変わるか体験してください。",
  cta: "無料トライアルを始める",
  ctaSub: "クレジットカード不要・1分で登録完了",
} as const;

// ========================================
// フッター
// ========================================
export const FOOTER: FooterContent = {
  companyName: "SmartFlow AI",
  copyright: "© 2026 SmartFlow AI, Inc. All rights reserved.",
  links: {
    product: [
      { label: "機能紹介", href: "#features" },
      { label: "料金プラン", href: "#pricing" },
      { label: "導入事例", href: "#" },
      { label: "アップデート情報", href: "#" },
    ],
    support: [
      { label: "ヘルプセンター", href: "#" },
      { label: "お問い合わせ", href: "#" },
      { label: "ステータスページ", href: "#" },
    ],
    legal: [
      { label: "利用規約", href: "#" },
      { label: "プライバシーポリシー", href: "#" },
      { label: "特定商取引法に基づく表記", href: "#" },
    ],
  },
} as const;

// ========================================
// ナビゲーション
// ========================================
export const NAV: NavContent = {
  logo: "SmartFlow AI",
  links: [
    { label: "機能", href: "#features" },
    { label: "料金", href: "#pricing" },
    { label: "FAQ", href: "#faq" },
  ],
  cta: "無料で始める",
} as const;

// 型のエクスポート（コンポーネントで利用可能）
export type {
  Stat,
  HeroContent,
  FeatureIcon,
  FeatureItem,
  FeaturesContent,
  PricingPlan,
  PricingContent,
  FaqItem,
  FaqContent,
  CtaContent,
  NavLink,
  FooterContent,
  NavContent,
};

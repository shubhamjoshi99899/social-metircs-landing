import type { Metadata } from "next";
import type { ReactNode } from "react";
import {
  AlarmClockCheck,
  ArrowUpRight,
  Bot,
  BriefcaseBusiness,
  Building2,
  ChartColumn,
  CircleDollarSign,
  GitBranchPlus,
  Globe,
  MailCheck,
  MessageSquareMore,
  Newspaper,
  PackageCheck,
  ScanSearch,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  UsersRound
} from "lucide-react";

const siteUrl = "https://www.socialmetrics.ai";

export const company = {
  name: "SocialMetrics",
  shortDescription:
    "AI-native social operations and revenue intelligence for modern marketing teams.",
  longDescription:
    "SocialMetrics helps teams understand what content drives revenue, not just engagement. One platform for analytics, scheduling, inbox, campaigns, approvals, alerts, automation, and AI-powered operations.",
  ctaPrimary: "Start Free",
  ctaSecondary: "Book a Demo",
  email: "sales@socialmetrics.ai"
};

export const navigation = [
  { href: "/product", label: "Product" },
  { href: "/solutions", label: "Solutions" },
  { href: "/compare", label: "Compare" },
  { href: "/pricing", label: "Pricing" },
  { href: "/customers", label: "Customers" },
  { href: "/resources", label: "Resources" },
  { href: "/about", label: "About" }
];

export const footerGroups = [
  {
    title: "Product",
    links: [
      { href: "/product", label: "Platform Overview" },
      { href: "/pricing", label: "Pricing" },
      { href: "/compare", label: "Alternatives" },
      { href: "/contact", label: "Book Demo" }
    ]
  },
  {
    title: "Solutions",
    links: [
      { href: "/solutions", label: "Agencies" },
      { href: "/solutions", label: "E-commerce" },
      { href: "/solutions", label: "Publishers" },
      { href: "/solutions", label: "Enterprise" }
    ]
  },
  {
    title: "Resources",
    links: [
      { href: "/resources", label: "Blog" },
      { href: "/customers", label: "Case Studies" },
      { href: "/compare", label: "Buyer Guides" },
      { href: "/about", label: "Company" }
    ]
  },
  {
    title: "Legal",
    links: [
      { href: "/contact", label: "Contact" },
      { href: "#", label: "Privacy" },
      { href: "#", label: "Terms" },
      { href: "#", label: "Security" }
    ]
  }
];

export const logos = [
  "Northbeam Media",
  "Luma Commerce",
  "Atlas Studios",
  "Signal Press",
  "Horizon Retail",
  "Parallel Agency"
];

export const heroStats = [
  { label: "Revenue traced to social", value: "$8.4M" },
  { label: "Hours saved each week", value: "19.6" },
  { label: "Faster campaign approvals", value: "3.1x" }
];

export const coreValues = [
  {
    title: "See revenue, not vanity metrics",
    description:
      "Connect social performance to pipeline, purchases, assisted conversions, and campaign value without exporting another spreadsheet."
  },
  {
    title: "Replace the fragmented stack",
    description:
      "Analytics, scheduling, inbox, approvals, campaigns, alerts, and automation live in one operating system for the whole team."
  },
  {
    title: "Run faster with AI-native workflows",
    description:
      "Get intelligent anomaly detection, recommended actions, executive summaries, content suggestions, and automated follow-through."
  }
];

export const legacyPain = [
  "Reporting lives in disconnected dashboards with no clear link to revenue.",
  "Scheduling, community management, campaigns, and approvals are spread across multiple tools.",
  "Teams lose hours every week reconciling exports, screenshots, and ad hoc status updates.",
  "Leaders see engagement, but not what social performance is actually worth to the business."
];

export const capabilities = [
  {
    title: "Revenue attribution",
    eyebrow: "Signature Capability",
    description:
      "Tie posts, campaigns, creators, and channels to conversions, assisted revenue, and pipeline influence.",
    points: ["Multi-touch revenue view", "Campaign-level ROI", "Executive-ready reporting"]
  },
  {
    title: "Cross-channel analytics",
    eyebrow: "Clarity at a glance",
    description:
      "Track performance across every major platform with normalized KPIs and instant drill-downs.",
    points: ["Organic and paid context", "Benchmarks by format", "Shareable dashboards"]
  },
  {
    title: "Publishing and approvals",
    eyebrow: "Operations without bottlenecks",
    description:
      "Plan, approve, schedule, and coordinate campaigns from a single calendar built for teams.",
    points: ["Approval workflows", "Role-based governance", "Content calendar"]
  },
  {
    title: "Inbox and alerts",
    eyebrow: "Stay ahead of change",
    description:
      "Triaged conversations, critical alerts, and AI summaries keep teams responsive without constant monitoring.",
    points: ["Unified inbox", "Spike detection", "Escalation rules"]
  }
];

export const platformCoverage = [
  "Instagram",
  "Facebook",
  "LinkedIn",
  "TikTok",
  "X / Twitter",
  "YouTube",
  "Pinterest",
  "Threads"
];

export const comparisons = [
  {
    competitor: "Hootsuite",
    title: "A Hootsuite alternative built for revenue accountability",
    summary:
      "Hootsuite covers publishing and monitoring well, but SocialMetrics connects social work to commercial outcomes without bolting on extra tools.",
    cta: "Compare to Hootsuite"
  },
  {
    competitor: "Sprout Social",
    title: "A Sprout Social alternative with deeper ROI visibility",
    summary:
      "Sprout Social is strong on reporting and engagement. SocialMetrics adds attribution, AI-native workflows, and a more unified operating layer.",
    cta: "Compare to Sprout Social"
  },
  {
    competitor: "Buffer",
    title: "A Buffer alternative for scaling teams",
    summary:
      "Buffer stays lightweight. SocialMetrics is for teams that need campaigns, approvals, inbox, alerts, and revenue insight in one place.",
    cta: "Compare to Buffer"
  }
];

export const testimonials = [
  {
    quote:
      "We stopped defending engagement metrics and started showing exactly which social programs influenced pipeline. That changed the conversation with leadership in one quarter.",
    author: "Maya Patel",
    role: "VP Marketing, Atlas Studios"
  },
  {
    quote:
      "SocialMetrics replaced our scheduler, inbox workflow, and reporting stack. The time savings were immediate, but the revenue attribution is what made it mission-critical.",
    author: "Jordan Kim",
    role: "Director of Social, Horizon Retail"
  },
  {
    quote:
      "Our agency account teams now walk into client reviews with revenue-linked insights instead of channel screenshots. Retention improved because the value is easier to prove.",
    author: "Tessa Nguyen",
    role: "Managing Partner, Parallel Agency"
  }
];

export const faqItems = [
  {
    question: "What makes SocialMetrics different from traditional social media management tools?",
    answer:
      "Most platforms help teams publish, monitor, or report. SocialMetrics combines those workflows with revenue attribution, automation, approvals, and AI assistance in a single operating layer."
  },
  {
    question: "Who is SocialMetrics built for?",
    answer:
      "Marketing managers, social leads, growth teams, agencies, publishers, and enterprise social teams that need both operational control and clearer business impact."
  },
  {
    question: "How quickly can a team get value?",
    answer:
      "Most teams can centralize scheduling, analytics, and inbox workflows within days. Revenue reporting becomes useful as soon as core destinations and campaign mappings are connected."
  },
  {
    question: "Can SocialMetrics replace multiple tools?",
    answer:
      "Yes. The platform is designed to consolidate reporting dashboards, social scheduling tools, team approval workflows, inbox tools, and parts of the campaign reporting stack."
  }
];

export const productSections = [
  {
    icon: ChartColumn,
    title: "Analytics that explain performance fast",
    copy:
      "See every channel, campaign, format, and post in one reporting model. Turn fragmented social data into a single source of truth for the team and leadership.",
    callouts: ["Executive scorecards", "Post-level drill-downs", "Benchmark trend views"]
  },
  {
    icon: CircleDollarSign,
    title: "Revenue attribution that changes decision-making",
    copy:
      "Move beyond engagement reports. Tie social output to purchases, leads, influenced pipeline, and campaign efficiency so budgets shift with confidence.",
    callouts: ["Revenue by channel", "Creator and campaign ROI", "Assisted conversion visibility"]
  },
  {
    icon: AlarmClockCheck,
    title: "Scheduling built for teams, not solo creators",
    copy:
      "Coordinate launches, recurring campaigns, and reactive publishing with a structured calendar, smart routing, and approval flows that actually reduce friction.",
    callouts: ["Visual campaign calendar", "Approvals and checkpoints", "Cross-channel publishing"]
  },
  {
    icon: BriefcaseBusiness,
    title: "Campaign management without the spreadsheet layer",
    copy:
      "Keep goals, deliverables, owners, timelines, performance, and post-launch learnings in one view instead of stitching together docs and dashboards.",
    callouts: ["Campaign snapshots", "Launch readiness", "Performance recap"]
  },
  {
    icon: ShieldCheck,
    title: "Governance and approvals with less slowdown",
    copy:
      "Protect brand consistency and compliance while keeping launch velocity high. Route approvals by brand, region, client, or campaign type.",
    callouts: ["Role-based access", "Approval trails", "Version history"]
  },
  {
    icon: MessageSquareMore,
    title: "A smart inbox that keeps teams responsive",
    copy:
      "Unify conversations, mentions, and escalations with contextual ownership, AI summaries, and response routing.",
    callouts: ["Priority triage", "Response suggestions", "Escalation queues"]
  },
  {
    icon: ScanSearch,
    title: "Alerts and insights before issues spread",
    copy:
      "Detect spikes, drop-offs, brand risks, and momentum shifts automatically so teams can move faster than the dashboard refresh cycle.",
    callouts: ["Anomaly detection", "Competitive monitoring", "Digest notifications"]
  },
  {
    icon: GitBranchPlus,
    title: "Automation workflows that remove repetitive work",
    copy:
      "Automate reporting, handoffs, tagging, review routing, and stakeholder updates with workflow logic designed for marketing operations.",
    callouts: ["Rules-based workflows", "Scheduled summaries", "Approval automations"]
  },
  {
    icon: Bot,
    title: "An AI assistant for social operations",
    copy:
      "Ask questions in plain English, generate recaps, identify what changed, propose next actions, and accelerate team execution with built-in intelligence.",
    callouts: ["AI summaries", "Ask-your-data search", "Suggested actions"]
  }
];

export const solutionGroups = [
  {
    icon: Newspaper,
    title: "Digital media publishers",
    pain: "Audience teams move fast but still struggle to prove how social distribution influences subscriptions, ad value, and reader loyalty.",
    outcome:
      "SocialMetrics connects editorial output to revenue signals, surfaces high-performing formats, and helps teams react to momentum before it fades.",
    combos: ["Cross-channel analytics", "Revenue attribution", "Alerts and insights"]
  },
  {
    icon: UsersRound,
    title: "Marketing agencies",
    pain: "Agencies juggle multiple client tools, approval loops, reporting formats, and inbox expectations that eat margin.",
    outcome:
      "Bring campaign execution, client-ready reporting, approvals, and ROI visibility into one system that increases speed and retention.",
    combos: ["Campaign management", "Approvals", "White-label reporting workflows"]
  },
  {
    icon: ShoppingBag,
    title: "E-commerce brands",
    pain: "Teams can see engagement and clicks, but not which posts, creators, or launches actually drove sales.",
    outcome:
      "Attribute revenue to social content, understand launch performance by channel, and coordinate promotional calendars with less operational drag.",
    combos: ["Revenue attribution", "Scheduling", "Automation workflows"]
  },
  {
    icon: Sparkles,
    title: "Creator economy studios",
    pain: "Studios need to manage brands, talent, deliverables, publishing, and campaign performance without creating operational chaos.",
    outcome:
      "Track creator output, streamline approvals, and connect audience activity to deal performance with clean client-facing reporting.",
    combos: ["Campaign views", "Approvals", "Smart inbox"]
  },
  {
    icon: Building2,
    title: "Enterprise social teams",
    pain: "Large teams need governance, regional coordination, executive reporting, and faster insights without adding more dashboards.",
    outcome:
      "SocialMetrics creates a single operating layer with permissions, workflow controls, revenue visibility, and roll-up reporting for leadership.",
    combos: ["Governance", "Executive scorecards", "AI summaries"]
  }
];

export const compareTable = [
  {
    feature: "Revenue attribution tied to social content",
    socialmetrics: "Signature capability",
    hootsuite: "Limited",
    sprout: "Partial",
    buffer: "No",
    later: "No",
    brandwatch: "Partial"
  },
  {
    feature: "Cross-channel analytics",
    socialmetrics: "Included",
    hootsuite: "Included",
    sprout: "Included",
    buffer: "Basic",
    later: "Basic",
    brandwatch: "Included"
  },
  {
    feature: "Scheduling and publishing",
    socialmetrics: "Included",
    hootsuite: "Included",
    sprout: "Included",
    buffer: "Included",
    later: "Included",
    brandwatch: "Partial"
  },
  {
    feature: "Unified inbox and routing",
    socialmetrics: "Included",
    hootsuite: "Included",
    sprout: "Included",
    buffer: "Limited",
    later: "Limited",
    brandwatch: "Included"
  },
  {
    feature: "Approvals and governance",
    socialmetrics: "Included",
    hootsuite: "Partial",
    sprout: "Partial",
    buffer: "Limited",
    later: "Limited",
    brandwatch: "Partial"
  },
  {
    feature: "AI-native workflows",
    socialmetrics: "Built-in",
    hootsuite: "Emerging",
    sprout: "Emerging",
    buffer: "Light",
    later: "Light",
    brandwatch: "Emerging"
  },
  {
    feature: "Mid-market enterprise value",
    socialmetrics: "Strong",
    hootsuite: "Mixed",
    sprout: "Premium",
    buffer: "Lower ceiling",
    later: "Lower ceiling",
    brandwatch: "Enterprise-heavy"
  }
];

export const pricingPlans = [
  {
    name: "Starter",
    monthly: "$99",
    yearly: "$79",
    description: "For lean teams that need one source of truth for publishing, reporting, and weekly decision-making.",
    badge: "Fastest setup",
    cta: "Start Free",
    features: [
      "3 seats included",
      "Cross-channel analytics",
      "Publishing calendar",
      "Unified inbox",
      "Weekly AI summaries",
      "Basic revenue mapping"
    ]
  },
  {
    name: "Pro",
    monthly: "$249",
    yearly: "$199",
    description: "For high-growth teams that need campaign control, attribution clarity, and collaborative workflows.",
    badge: "Best value",
    cta: "Start Free",
    featured: true,
    features: [
      "10 seats included",
      "Advanced revenue attribution",
      "Approvals and governance",
      "Automation workflows",
      "Campaign workspaces",
      "Priority support"
    ]
  },
  {
    name: "Enterprise",
    monthly: "Custom",
    yearly: "Custom",
    description: "For multi-brand, regulated, or regionally distributed teams that need scale, security, and executive reporting.",
    badge: "Custom rollout",
    cta: "Contact Sales",
    features: [
      "Unlimited workspaces",
      "Advanced permissions",
      "Custom reporting layers",
      "Dedicated onboarding",
      "Security review support",
      "SLA and success plan"
    ]
  }
];

export const pricingMatrix = [
  ["Revenue attribution", "Basic", "Advanced", "Advanced + custom mapping"],
  ["Scheduling and approvals", "Included", "Included", "Included"],
  ["Automation workflows", "Limited", "Included", "Included"],
  ["Seats", "3", "10", "Custom"],
  ["Support", "Standard", "Priority", "Dedicated"],
  ["Governance controls", "Basic", "Advanced", "Enterprise-grade"]
];

export const caseStudies = [
  {
    company: "Horizon Retail",
    summary:
      "An omnichannel brand used SocialMetrics to connect launch content to revenue and reduce weekly reporting time from six hours to forty minutes.",
    metrics: ["41% faster approvals", "18% lift in social-attributed revenue", "87% less manual reporting"]
  },
  {
    company: "Parallel Agency",
    summary:
      "A multi-client agency consolidated reporting and publishing operations across twelve brands, turning social reviews into ROI conversations instead of screenshot reviews.",
    metrics: ["12 client workspaces unified", "22% more retainer expansion", "4 tools replaced"]
  },
  {
    company: "Signal Press",
    summary:
      "A digital publisher used anomaly alerts and attribution views to identify subscription-driving stories faster and standardize reporting across editorial, growth, and leadership.",
    metrics: ["2.4x faster insight turnaround", "33% higher subscription assists", "1 executive dashboard"]
  }
];

export const resourceCategories = [
  "All",
  "Benchmarks",
  "Comparisons",
  "Product Updates",
  "Strategy",
  "AI Workflows"
];

export const resourcePosts = [
  {
    title: "The 2026 social revenue benchmark report",
    category: "Benchmarks",
    excerpt:
      "How high-performing teams measure assisted revenue, attribution lag, and channel efficiency across organic social.",
    href: "#"
  },
  {
    title: "Hootsuite alternative: what modern teams actually need",
    category: "Comparisons",
    excerpt:
      "A practical buying guide for teams replacing legacy publishing and reporting stacks.",
    href: "#"
  },
  {
    title: "How AI workflows reduce social reporting overhead",
    category: "AI Workflows",
    excerpt:
      "A field guide to summaries, alerts, and automated handoffs that remove recurring manual work.",
    href: "#"
  },
  {
    title: "What to measure when engagement stops being enough",
    category: "Strategy",
    excerpt:
      "The metrics that matter when social is expected to influence pipeline, conversion, and customer value.",
    href: "#"
  },
  {
    title: "New: campaign workspaces and approval routing",
    category: "Product Updates",
    excerpt:
      "A closer look at the latest product release for cross-functional launch management.",
    href: "#"
  },
  {
    title: "Sprout Social alternative for revenue-focused teams",
    category: "Comparisons",
    excerpt:
      "Why leadership teams are asking for more commercial visibility from social reporting.",
    href: "#"
  }
];

export const companyPrinciples = [
  "Clarity over clutter",
  "Intelligence over dashboards",
  "Revenue over vanity metrics",
  "Simplicity over complexity"
];

export const aboutPoints = [
  "Built for marketing teams, not analysts or developers.",
  "Designed to replace fragmented tools with a single operating layer.",
  "Focused on speed to value, decision quality, and high-trust execution."
];

export const contactReasons = [
  "See a live product walkthrough",
  "Discuss enterprise requirements",
  "Review migration from your current stack",
  "Map attribution to your reporting model"
];

export function createMetadata({
  title,
  description,
  path
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title,
    description,
    metadataBase: new URL(siteUrl),
    alternates: {
      canonical: path
    },
    openGraph: {
      title,
      description,
      url: `${siteUrl}${path}`,
      siteName: company.name,
      type: "website"
    },
    twitter: {
      card: "summary_large_image",
      title,
      description
    }
  };
}

export type SectionItem = {
  title: string;
  description?: string;
  eyebrow?: string;
  points?: string[];
  icon?: ReactNode;
};

export const homeMeta = createMetadata({
  title: "SocialMetrics | Social Revenue Intelligence Platform",
  description:
    "SocialMetrics is the AI-native social operations platform for analytics, scheduling, inbox, campaigns, approvals, alerts, automation, and revenue attribution.",
  path: "/"
});

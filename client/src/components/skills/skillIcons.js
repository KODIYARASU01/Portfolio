import {
  Activity,
  Braces,
  Cloud,
  Code2,
  Compass,
  Cpu,
  CreditCard,
  Database,
  FileCode2,
  FolderGit2,
  Gauge,
  GitBranch,
  Globe,
  HardDrive,
  KeyRound,
  Layers,
  LayoutGrid,
  Lock,
  Network,
  Palette,
  Puzzle,
  RefreshCw,
  Rocket,
  Route,
  Server,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Terminal,
  Webhook,
  Workflow,
  Wrench,
} from "lucide-react";

export const ICON_REGISTRY = {
  Activity,
  Braces,
  Cloud,
  Code2,
  Compass,
  Cpu,
  CreditCard,
  Database,
  FileCode2,
  FolderGit2,
  Gauge,
  GitBranch,
  Globe,
  HardDrive,
  KeyRound,
  Layers,
  LayoutGrid,
  Lock,
  Network,
  Palette,
  Puzzle,
  RefreshCw,
  Rocket,
  Route,
  Server,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Terminal,
  Webhook,
  Workflow,
  Wrench,
};

export const CATEGORY_ICONS = {
  Frontend: Code2,
  Styling: Palette,
  Backend: Server,
  Database: Database,
  "Authentication & Security": ShieldCheck,
  Integrations: Webhook,
  "Tools & DevOps": Cloud,
  Animation: Sparkles,
  "Problem Solving": Workflow,
};

const KEYWORD_ICON_RULES = [
  { match: ["next", "nextjs"], icon: Rocket },
  { match: ["react"], icon: Layers },
  { match: ["context", "ctx", "redux", "state"], icon: LayoutGrid },
  { match: ["router", "rr", "route"], icon: Route },
  { match: ["typescript", "ts"], icon: FileCode2 },
  { match: ["javascript", "js", "es6", "async", "json"], icon: Braces },
  { match: ["html"], icon: Code2 },

  {
    match: ["tailwind", "css", "bootstrap", "style", "sass", "ui"],
    icon: Palette,
  },
  { match: ["node", "nodejs"], icon: Server },
  { match: ["express", "ex", "api", "rest"], icon: Network },
  { match: ["socket", "realtime", "ws"], icon: Activity },
  { match: ["mongo", "mdb", "mgs", "mongoose"], icon: Database },
  {
    match: ["sql", "postgres", "mysql", "idx", "index", "agg", "aggregation"],
    icon: HardDrive,
  },
  { match: ["jwt", "token", "rotation"], icon: KeyRound },
  { match: ["otp", "session", "cookie", "auth"], icon: Lock },
  { match: ["rbac", "helmet", "cors", "ssl", "security"], icon: ShieldCheck },
  { match: ["bcrypt", "hash", "rate", "shield"], icon: ShieldAlert },
  { match: ["razorpay", "rzp", "payment", "stripe"], icon: CreditCard },
  {
    match: ["webhook", "wh", "3rd", "dns", "domain", "integration"],
    icon: Webhook,
  },
  { match: ["git", "gh", "github", "gitlab"], icon: GitBranch },
  {
    match: ["nginx", "ngx", "vps", "linux", "cloud", "docker", "vercel"],
    icon: Cloud,
  },
  { match: ["framer", "motion", "gsap", "anim", "spring"], icon: Sparkles },
  {
    match: ["postman", "pm", "vite", "npm", "cli", "terminal"],
    icon: Terminal,
  },
  { match: ["saas", "multi-tenant", "arch", "system"], icon: Compass },
  { match: ["perf", "opt", "speed", "cache"], icon: Gauge },
  { match: ["debug", "problem", "solve", "algo", "dsa"], icon: Puzzle },
  { match: ["tool", "build", "config"], icon: Wrench },
];

export function resolveSkillIcon(item) {
  if (item?.icon && ICON_REGISTRY[item.icon]) {
    return ICON_REGISTRY[item.icon];
  }

  const haystack =
    `${item?.short || ""} ${item?.name || ""} ${item?.label || ""}`.toLowerCase();

  for (const rule of KEYWORD_ICON_RULES) {
    if (rule.match.some((token) => haystack.includes(token))) {
      return rule.icon;
    }
  }

  return CATEGORY_ICONS[item?.category] || RefreshCw;
}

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

function Html5Svg({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M4.5 2h15l-1.35 15.2L12 22l-6.15-4.8L4.5 2zm3.2 5.4.2 2.2h6.8l-.18 2.1H8.1l.2 2.2h5.7l-.2 2.2-1.8.5-1.8-.5-.12-1.3H8.1l.2 2.8L12 19l3.7-1 .5-5.6.35-5H7.7z" />
    </svg>
  );
}

function Css3Svg({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M4.5 2h15l-1.35 15.2L12 22l-6.15-4.8L4.5 2zm3.25 5.4.2 2.2h6.5l-.18 2.1H8.2l.2 2.2h5.4l-.2 2.2-1.6.5-1.6-.5-.1-1.2H8.2l.2 2.7L12 19l3.6-1 .5-5.4.35-5.2H7.75z" />
    </svg>
  );
}

function JsSvg({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect
        x="2.5"
        y="2.5"
        width="19"
        height="19"
        rx="2.5"
        fill="currentColor"
      />
      <text
        x="14.5"
        y="17.8"
        textAnchor="middle"
        fill="#050811"
        fontSize="8.8"
        fontWeight="900"
        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
      >
        JS
      </text>
    </svg>
  );
}

function TsSvg({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="3" fill="currentColor" />
      <text
        x="12"
        y="16.2"
        textAnchor="middle"
        fill="#050811"
        fontSize="9.2"
        fontWeight="800"
        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
      >
        TS
      </text>
    </svg>
  );
}

function ReactSvg({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
      <ellipse
        cx="12"
        cy="12"
        rx="9.5"
        ry="3.8"
        transform="rotate(120 12 12)"
      />
    </svg>
  );
}

function NextSvg({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      <circle
        cx="12"
        cy="12"
        r="9.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path d="M9.1 15.6V8.5l6.8 8.9a9.5 9.5 0 0 0 1.2-.9L10.3 7.6H9.1v8zm5.6-8h1.2v6.2l-1.2-1.6V7.6Z" />
    </svg>
  );
}

function TailwindSvg({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 6.5c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C13.49 11.35 14.61 12.5 17 12.5c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.51 7.65 14.39 6.5 12 6.5ZM7 12.5c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.49 17.35 9.61 18.5 12 18.5c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.51 13.65 9.39 12.5 7 12.5Z" />
    </svg>
  );
}

function NodeSvg({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <polygon
        points="12,2.5 20.5,7.3 20.5,16.7 12,21.5 3.5,16.7 3.5,7.3"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <text
        x="12"
        y="14.5"
        textAnchor="middle"
        fill="currentColor"
        fontSize="7"
        fontWeight="800"
        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
      >
        JS
      </text>
    </svg>
  );
}

function ExpressSvg({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <text
        x="12"
        y="16"
        textAnchor="middle"
        fill="currentColor"
        fontSize="11.5"
        fontWeight="600"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
      >
        ex
      </text>
    </svg>
  );
}

function MongoSvg({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12.3 2.5c.3 1.4 1.8 3.2 2.8 5.2 1.3 2.6 1.2 6.6-.5 9.7-.6 1.1-1.4 2-2.1 2.6l-.5 2h-1l-.1-2.1c-.8-.6-1.6-1.5-2.2-2.6-1.6-3.1-1.7-7.1-.4-9.7 1-2 2.5-3.8 2.9-5.1Zm-.3 3.7v12.4" />
    </svg>
  );
}

function GitSvg({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M21.62 11.11 12.89 2.38a1.25 1.25 0 0 0-1.77 0L9.3 4.2l2.24 2.24a1.49 1.49 0 0 1 1.88 1.9l2.16 2.16a1.49 1.49 0 1 1-.89.84l-2.01-2.01v5.29a1.49 1.49 0 1 1-1.23-.05V9.22a1.49 1.49 0 0 1-.81-1.96L8.92 5.02 2.38 11.56a1.25 1.25 0 0 0 0 1.77l8.73 8.73a1.25 1.25 0 0 0 1.77 0l8.74-8.74a1.25 1.25 0 0 0 0-2.22Z" />
    </svg>
  );
}

function GitHubSvg({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
      />
    </svg>
  );
}

const BRAND_SVG_MAP = {
  html5: Html5Svg,
  css3: Css3Svg,
  javascript: JsSvg,
  typescript: TsSvg,
  react: ReactSvg,
  nextjs: NextSvg,
  tailwind: TailwindSvg,
  nodejs: NodeSvg,
  express: ExpressSvg,
  mongodb: MongoSvg,
  git: GitSvg,
  github: GitHubSvg,
};

function getBrandKey(item) {
  if (item?.brand && BRAND_SVG_MAP[item.brand]) {
    return item.brand;
  }

  const text =
    `${item?.short || ""} ${item?.name || ""} ${item?.label || ""}`.toLowerCase();

  if (text.includes("html")) return "html5";
  if (text.includes("css")) return "css3";
  if (text.includes("github") || text === "gh") return "github";
  if (text.includes("git")) return "git";
  if (text.includes("next")) return "nextjs";
  if (text.includes("react") || text === "re") return "react";
  if (text.includes("typescript") || text === "ts") return "typescript";
  if (text.includes("tailwind") || text === "tw") return "tailwind";
  if (text.includes("express") || text === "ex") return "express";
  if (text.includes("node")) return "nodejs";
  if (text.includes("mongo") || text === "mdb" || text === "mgs")
    return "mongodb";
  if (text.includes("javascript") || text === "js") return "javascript";

  return null;
}

const KEYWORD_ICON_RULES = [
  { match: ["context", "ctx", "redux", "state"], icon: LayoutGrid },
  { match: ["router", "rr", "route"], icon: Route },
  { match: ["bootstrap", "style", "sass", "ui"], icon: Palette },
  { match: ["api", "rest", "3rd"], icon: Network },
  { match: ["socket", "realtime", "ws"], icon: Activity },
  {
    match: ["sql", "postgres", "mysql", "idx", "index", "agg", "aggregation"],
    icon: HardDrive,
  },
  { match: ["jwt", "token", "rotation"], icon: KeyRound },
  { match: ["otp", "session", "cookie", "auth"], icon: Lock },
  { match: ["rbac", "helmet", "cors", "ssl", "security"], icon: ShieldCheck },
  { match: ["bcrypt", "hash", "rate", "shield"], icon: ShieldAlert },
  { match: ["razorpay", "rzp", "payment", "stripe"], icon: CreditCard },
  { match: ["webhook", "wh", "dns", "domain", "integration"], icon: Webhook },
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

export default function TechBrandIcon({ item, className = "h-5 w-5" }) {
  const brandKey = getBrandKey(item);

  if (brandKey && BRAND_SVG_MAP[brandKey]) {
    const BrandIcon = BRAND_SVG_MAP[brandKey];
    return <BrandIcon className={className} />;
  }

  const LucideIcon = resolveSkillIcon(item);
  return <LucideIcon className={className} />;
}

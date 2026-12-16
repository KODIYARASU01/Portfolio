import { Code2, Cpu, KeyRound, Lock, ShieldCheck, Webhook } from "lucide-react";

function Html5Mark({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M4 2h16l-1.5 17L12 22l-6.5-3L4 2zm3.2 5.2.2 2.4h7.1l-.2 2.2H7.6l.2 2.3h6.2l-.2 2.2-2 .6-2-.6-.1-1.3H6.2l.2 2.9L12 19.3l5.5-1.6.8-8.9H7.2z" />
    </svg>
  );
}

function Css3Mark({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M4 2h16l-1.5 17L12 22l-6.5-3L4 2zm3.3 5.2.2 2.3h6.8l-.2 2.2H7.8l.2 2.2h5.7l-.2 2.3-1.5.5-1.5-.5-.1-1.2H7.9l.2 2.8L12 19.2l3.8-1.1.5-5.7.4-5.2H7.3z" />
    </svg>
  );
}

function GitMark({ className }) {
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

function GitHubMark({ className }) {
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

function ReactMark({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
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

function NextJsMark({ className }) {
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
      <path d="M9.2 15.5V8.6l6.7 8.8a9.5 9.5 0 0 0 1.2-.9L10.4 7.7H9.2v7.8zm5.5-7.8h1.2v6.1l-1.2-1.6V7.7Z" />
    </svg>
  );
}

function TypeScriptMark({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="3" fill="currentColor" />
      <text
        x="12"
        y="16.2"
        textAnchor="middle"
        fill="#050811"
        fontSize="9.5"
        fontWeight="800"
        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
      >
        TS
      </text>
    </svg>
  );
}

function JavaScriptMark({ className }) {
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
        x="14.2"
        y="17.8"
        textAnchor="middle"
        fill="#050811"
        fontSize="9"
        fontWeight="900"
        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
      >
        JS
      </text>
    </svg>
  );
}

function TailwindMark({ className }) {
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

function NodeJsMark({ className }) {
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
        fontSize="7.2"
        fontWeight="800"
        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
      >
        JS
      </text>
    </svg>
  );
}

function ExpressMark({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <text
        x="12"
        y="15.8"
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

function MongoDbMark({ className }) {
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

function NginxMark({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2.5 4.2 7v10L12 21.5l7.8-4.5V7L12 2.5Zm-3.1 13.4H7.5V8.1h1.5l3.5 4.8V8.1h1.4v7.8h-1.4L9 11.1v4.8Zm7.6 0h-1.6l-1.3-1.9-1.3 1.9h-1.5l2-2.9-1.9-2.9h1.5l1.2 1.8 1.2-1.8h1.5l-1.9 2.9 2.3 2.9Z" />
    </svg>
  );
}

function LinuxMark({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2.8c-2.1 0-3.4 2-3.6 4.7-.1 1.7.4 3.4-.3 5.2-.7 1.8-2.3 3.2-2.3 5.2 0 1.8 1.5 3.3 3.4 3.3 1.1 0 2.1-.5 2.7-1.3.4.5.9.8 1.5.8 1.6 0 2.9-1.3 2.9-2.9 0-1.4-.9-2.5-1.5-3.9-.6-1.4-.4-3.3-.6-5.2-.2-2.4-1.4-4.2-3.4-4.2Zm-1.4 4.1a.7.7 0 1 1 0 1.4.7.7 0 0 1 0-1.4Zm2.8 0a.7.7 0 1 1 0 1.4.7.7 0 0 1 0-1.4Z" />
    </svg>
  );
}

const BRAND_MARKS = {
  html5: Html5Mark,
  css3: Css3Mark,
  git: GitMark,
  github: GitHubMark,
  react: ReactMark,
  nextjs: NextJsMark,
  typescript: TypeScriptMark,
  tailwind: TailwindMark,
  nodejs: NodeJsMark,
  express: ExpressMark,
  mongodb: MongoDbMark,
  javascript: JavaScriptMark,
  nginx: NginxMark,
  linux: LinuxMark,
};

export function resolveBrandMarkKey(item) {
  if (item?.brand && BRAND_MARKS[item.brand]) {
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
  if (text.includes("nginx") || text === "ngx") return "nginx";
  if (text.includes("linux") || text === "vps") return "linux";
  if (text.includes("javascript") || text === "js") return "javascript";

  return null;
}

export default function BrandTechIcon({ item, className = "h-5 w-5" }) {
  const brandKey = resolveBrandMarkKey(item);

  if (brandKey && BRAND_MARKS[brandKey]) {
    const BrandIcon = BRAND_MARKS[brandKey];
    return <BrandIcon className={className} />;
  }

  const text =
    `${item?.short || ""} ${item?.name || ""} ${item?.label || ""}`.toLowerCase();
  if (text.includes("jwt") || text.includes("token"))
    return <KeyRound className={className} />;
  if (text.includes("rbac") || text.includes("ssl") || text.includes("auth"))
    return <ShieldCheck className={className} />;
  if (
    text.includes("razor") ||
    text.includes("webhook") ||
    text.includes("api")
  )
    return <Webhook className={className} />;
  if (text.includes("lock") || text.includes("otp"))
    return <Lock className={className} />;
  if (text.includes("code")) return <Code2 className={className} />;

  return <Cpu className={className} />;
}

import { Github, ExternalLink, FileText } from "lucide-react";

const GITHUB_URL = "https://github.com/NaNa7Miiii/Banking-Agent";
const LARK_URL =
  "https://pjpyt82qr0f2.jp.larksuite.com/wiki/MIJFwL01WieDI7k3tuhjgFV5pEh";

export function Footer() {
  return (
    <footer className="border-t border-border/60 bg-background py-10">
      <div className="container flex flex-col items-center gap-4 text-sm text-muted-foreground sm:flex-row sm:justify-between">
        <div>
          <p>
            Banking Agent — Multi-Agent Workflow with LangGraph, SQL, RAG &
            ML Fraud Detection.
          </p>
        </div>
        <div className="flex items-center gap-5">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
          >
            <Github className="size-4" />
            GitHub
          </a>
          <a
            href={LARK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
          >
            <ExternalLink className="size-4" />
            Lark Wiki
          </a>
          <a
            href="/report.pdf"
            download="Banking_Agent_Report.pdf"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
          >
            <FileText className="size-4" />
            PDF
          </a>
        </div>
      </div>
    </footer>
  );
}

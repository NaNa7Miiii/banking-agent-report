import { Button } from "@/components/ui/button";
import { Download, Github, ExternalLink, Sparkles, ArrowDown } from "lucide-react";

const GITHUB_URL = "https://github.com/NaNa7Miiii/Banking_Agent";
const LARK_URL =
  "https://pjpyt82qr0f2.jp.larksuite.com/wiki/MIJFwL01WieDI7k3tuhjgFV5pEh";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-aurora">
      <div className="absolute inset-0 bg-grid pointer-events-none" aria-hidden />
      <div className="container relative flex min-h-[92vh] flex-col items-center justify-center py-24 text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/60 px-4 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur animate-fade-in">
          <Sparkles className="size-3.5 text-indigo-500" />
          Multi-Agent Banking Research
        </div>

        <h1 className="mx-auto max-w-4xl text-balance text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl animate-fade-in">
          <span className="text-shine animate-shimmer">
            From Fraud Detection
          </span>
          <br />
          <span className="bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-sky-500 bg-clip-text text-transparent">
            to Financial Assistance
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-balance text-base text-muted-foreground sm:text-lg md:text-xl animate-fade-in">
          A Multi-Agent Banking Workflow with Deterministic ML and
          Retrieval-Augmented Reasoning.
        </p>

        <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center animate-fade-in">
          <Button asChild size="lg" className="w-full sm:w-auto">
            <a href="/report.pdf" download="Banking_Agent_Report.pdf">
              <Download className="size-4" />
              Download PDF
            </a>
          </Button>
          <Button asChild size="lg" variant="outline" className="w-full sm:w-auto">
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
              <Github className="size-4" />
              View on GitHub
            </a>
          </Button>
          <Button asChild size="lg" variant="ghost" className="w-full sm:w-auto">
            <a href={LARK_URL} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="size-4" />
              Read on Lark
            </a>
          </Button>
        </div>

        <a
          href="#preview"
          className="group absolute bottom-8 flex flex-col items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          <span>Scroll to preview</span>
          <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" />
        </a>
      </div>
    </section>
  );
}

"use client";

import dynamic from "next/dynamic";
import { Loader2 } from "lucide-react";

const ReportViewer = dynamic(() => import("@/components/report-viewer"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[80vh] min-h-[520px] w-full items-center justify-center rounded-xl border bg-card shadow-lg sm:h-[88vh]">
      <div className="flex flex-col items-center gap-3 text-sm text-muted-foreground">
        <Loader2 className="size-6 animate-spin" />
        <span>Preparing viewer…</span>
      </div>
    </div>
  ),
});

export function ReportSection() {
  return (
    <section
      id="preview"
      className="border-t border-border/60 bg-muted/30 py-16 sm:py-20"
    >
      <div className="container">
        <div className="mx-auto mb-8 max-w-2xl text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">
            Read the full paper
          </h2>
          <p className="mt-3 text-muted-foreground">
            Scroll, zoom, search, and jump between pages directly in your
            browser.
          </p>
        </div>
        <ReportViewer />
      </div>
    </section>
  );
}

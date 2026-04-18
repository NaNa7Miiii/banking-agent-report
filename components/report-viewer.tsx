"use client";

import { Worker, Viewer, SpecialZoomLevel } from "@react-pdf-viewer/core";
import { defaultLayoutPlugin } from "@react-pdf-viewer/default-layout";
import { Loader2 } from "lucide-react";

import "@react-pdf-viewer/core/lib/styles/index.css";
import "@react-pdf-viewer/default-layout/lib/styles/index.css";

const PDFJS_VERSION = "3.4.120";

export default function ReportViewer() {
  const layout = defaultLayoutPlugin();

  return (
    <div className="h-[80vh] min-h-[520px] w-full overflow-hidden rounded-xl border bg-card shadow-lg sm:h-[88vh]">
      <Worker
        workerUrl={`https://unpkg.com/pdfjs-dist@${PDFJS_VERSION}/build/pdf.worker.min.js`}
      >
        <Viewer
          fileUrl="/report.pdf"
          plugins={[layout]}
          defaultScale={SpecialZoomLevel.PageWidth}
          renderLoader={(percentages: number) => (
            <div className="flex flex-col items-center gap-3 text-sm text-muted-foreground">
              <Loader2 className="size-6 animate-spin" />
              <span>Loading report… {Math.round(percentages)}%</span>
            </div>
          )}
        />
      </Worker>
    </div>
  );
}

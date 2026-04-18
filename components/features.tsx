import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Brain,
  Database,
  Search,
  ShieldAlert,
  type LucideIcon,
} from "lucide-react";

type Feature = {
  icon: LucideIcon;
  title: string;
  description: string;
  accent: string;
};

const FEATURES: Feature[] = [
  {
    icon: Brain,
    title: "Planner",
    description:
      "Decomposes user questions into a structured multi-step plan with goals, dependencies, and join points.",
    accent: "from-indigo-500/20 to-indigo-500/0",
  },
  {
    icon: Database,
    title: "SQL Agent",
    description:
      "Read-only queries with pairwise candidate selection, safe execution, and automatic query fixing.",
    accent: "from-sky-500/20 to-sky-500/0",
  },
  {
    icon: Search,
    title: "RAG Agent",
    description:
      "Pinecone vector search combined with Tavily web search, gated for public and policy-aware queries.",
    accent: "from-fuchsia-500/20 to-fuchsia-500/0",
  },
  {
    icon: ShieldAlert,
    title: "Fraud Agent",
    description:
      "Deterministic ML pipeline for transaction-level fraud and risk scoring with interpretable outputs.",
    accent: "from-rose-500/20 to-rose-500/0",
  },
];

export function Features() {
  return (
    <section className="border-t border-border/60 bg-background py-20 sm:py-24">
      <div className="container">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">
            A single runtime graph, four specialized agents
          </h2>
          <p className="mt-3 text-muted-foreground">
            Planner → Orchestrator → Subagents, tied together by Redis-backed
            conversational memory.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map(({ icon: Icon, title, description, accent }) => (
            <Card
              key={title}
              className="group relative overflow-hidden hover:-translate-y-1 hover:border-foreground/20 hover:shadow-lg"
            >
              <div
                className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${accent} opacity-0 transition-opacity group-hover:opacity-100`}
                aria-hidden
              />
              <CardHeader>
                <div className="mb-3 inline-flex size-10 items-center justify-center rounded-lg border bg-background/80 shadow-sm">
                  <Icon className="size-5" />
                </div>
                <CardTitle>{title}</CardTitle>
                <CardDescription className="leading-relaxed">
                  {description}
                </CardDescription>
              </CardHeader>
              <CardContent />
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

// Mock agents data
const agents = [
  {
    id: "agent-042",
    name: "Agent-042",
    type: "Research",
    model: "Claude",
    status: "working",
    task: "Analyzing SaaS trends in fintech sector",
    progress: 78,
    tasksCompleted: 156,
    successRate: 98,
  },
  {
    id: "agent-017",
    name: "Agent-017",
    type: "Analysis",
    model: "GPT-4",
    status: "working",
    task: "Competitor pricing comparison for e-commerce",
    progress: 34,
    tasksCompleted: 142,
    successRate: 95,
  },
  {
    id: "agent-089",
    name: "Agent-089",
    type: "Executor",
    model: "Gemini",
    status: "idle",
    task: "Awaiting approval for email campaign",
    progress: 0,
    tasksCompleted: 128,
    successRate: 92,
  },
  {
    id: "agent-156",
    name: "Agent-156",
    type: "Validator",
    model: "Claude",
    status: "working",
    task: "Verifying data accuracy for Q4 report",
    progress: 92,
    tasksCompleted: 98,
    successRate: 99,
  },
  {
    id: "agent-023",
    name: "Agent-023",
    type: "Research",
    model: "GPT-4",
    status: "error",
    task: "API rate limit exceeded - retrying",
    progress: 45,
    tasksCompleted: 87,
    successRate: 88,
  },
  {
    id: "agent-201",
    name: "Agent-201",
    type: "Orchestrator",
    model: "Claude",
    status: "working",
    task: "Coordinating market research workflow",
    progress: 65,
    tasksCompleted: 234,
    successRate: 97,
  },
];

const statusColors: Record<string, string> = {
  working: "bg-blue-500",
  idle: "bg-yellow-500",
  error: "bg-red-500",
};

const statusLabels: Record<string, string> = {
  working: "Working",
  idle: "Idle",
  error: "Error",
};

const modelColors: Record<string, string> = {
  Claude: "bg-orange-500/20 text-orange-400",
  "GPT-4": "bg-green-500/20 text-green-400",
  Gemini: "bg-blue-500/20 text-blue-400",
};

export default function AgentsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Agents</h1>
          <p className="text-muted-foreground">
            Manage and monitor your AI agents
          </p>
        </div>
        <Button>
          <PlusIcon className="mr-2 h-4 w-4" />
          New Agent
        </Button>
      </div>

      {/* Filters */}
      <div className="flex gap-2">
        <FilterButton active>All</FilterButton>
        <FilterButton>Working</FilterButton>
        <FilterButton>Idle</FilterButton>
        <FilterButton>Error</FilterButton>
      </div>

      {/* Agents Grid */}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {agents.map((agent) => (
          <Card key={agent.id} className="relative overflow-hidden">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className={`h-2 w-2 rounded-full ${statusColors[agent.status]}`} />
                  <div>
                    <CardTitle className="text-base">{agent.name}</CardTitle>
                    <p className="text-xs text-muted-foreground">{agent.type}</p>
                  </div>
                </div>
                <Badge className={modelColors[agent.model]}>{agent.model}</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Current Task */}
              <div>
                <p className="text-xs text-muted-foreground mb-1">Current Task</p>
                <p className="text-sm truncate">{agent.task}</p>
              </div>

              {/* Progress Bar */}
              {agent.status === "working" && (
                <div>
                  <div className="flex justify-between text-xs text-muted-foreground mb-1">
                    <span>Progress</span>
                    <span>{agent.progress}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-muted overflow-hidden">
                    <div
                      className="h-full bg-primary transition-all"
                      style={{ width: `${agent.progress}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Stats */}
              <div className="flex justify-between pt-2 border-t border-border">
                <div>
                  <p className="text-lg font-semibold">{agent.tasksCompleted}</p>
                  <p className="text-xs text-muted-foreground">Tasks Done</p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-semibold text-green-500">{agent.successRate}%</p>
                  <p className="text-xs text-muted-foreground">Success</p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="flex-1">
                  View Logs
                </Button>
                <Button variant="outline" size="sm" className="flex-1">
                  {agent.status === "working" ? "Pause" : "Start"}
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

function FilterButton({
  children,
  active = false,
}: {
  children: React.ReactNode;
  active?: boolean;
}) {
  return (
    <button
      className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
        active
          ? "bg-primary text-primary-foreground"
          : "bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground"
      }`}
    >
      {children}
    </button>
  );
}

function PlusIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
    </svg>
  );
}

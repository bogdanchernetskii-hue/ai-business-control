import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

// Mock data for demonstration
const stats = [
  { title: "Active Agents", value: "47", change: "+12%", trend: "up" },
  { title: "Tasks Running", value: "1,247", change: "+8%", trend: "up" },
  { title: "Success Rate", value: "94.2%", change: "+2.1%", trend: "up" },
  { title: "Avg Response", value: "1.3s", change: "-15%", trend: "down" },
];

const recentActivity = [
  {
    id: 1,
    agent: "Agent-042",
    action: "completed",
    task: "Market research for fintech SaaS",
    time: "2 min ago",
    status: "success",
  },
  {
    id: 2,
    agent: "Agent-017",
    action: "started",
    task: "Competitor pricing analysis",
    time: "5 min ago",
    status: "running",
  },
  {
    id: 3,
    agent: "Agent-089",
    action: "waiting",
    task: "Email campaign approval",
    time: "12 min ago",
    status: "pending",
  },
  {
    id: 4,
    agent: "Agent-156",
    action: "completed",
    task: "Customer sentiment analysis",
    time: "18 min ago",
    status: "success",
  },
  {
    id: 5,
    agent: "Agent-023",
    action: "failed",
    task: "API rate limit exceeded",
    time: "25 min ago",
    status: "error",
  },
];

const topAgents = [
  { name: "Agent-042", type: "Research", tasks: 156, success: 98 },
  { name: "Agent-017", type: "Analysis", tasks: 142, success: 95 },
  { name: "Agent-089", type: "Executor", tasks: 128, success: 92 },
  { name: "Agent-156", type: "Validator", tasks: 98, success: 99 },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div>
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <p className="text-muted-foreground">
          Overview of your AI agent fleet
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <Badge
                variant={stat.trend === "up" ? "default" : "secondary"}
                className="text-xs"
              >
                {stat.change}
              </Badge>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Two Column Layout */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-center gap-4 rounded-lg border border-border p-3"
                >
                  <div
                    className={`h-2 w-2 rounded-full ${
                      activity.status === "success"
                        ? "bg-green-500"
                        : activity.status === "running"
                        ? "bg-blue-500"
                        : activity.status === "pending"
                        ? "bg-yellow-500"
                        : "bg-red-500"
                    }`}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">
                      <span className="text-muted-foreground">
                        {activity.agent}
                      </span>{" "}
                      {activity.action}
                    </p>
                    <p className="text-sm text-muted-foreground truncate">
                      {activity.task}
                    </p>
                  </div>
                  <span className="text-xs text-muted-foreground whitespace-nowrap">
                    {activity.time}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Top Agents */}
        <Card>
          <CardHeader>
            <CardTitle>Top Performing Agents</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topAgents.map((agent, index) => (
                <div
                  key={agent.name}
                  className="flex items-center gap-4 rounded-lg border border-border p-3"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-sm font-medium">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{agent.name}</p>
                    <p className="text-xs text-muted-foreground">{agent.type}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">{agent.tasks} tasks</p>
                    <p className="text-xs text-green-500">{agent.success}% success</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-3">
            <QuickActionButton>Create New Agent</QuickActionButton>
            <QuickActionButton>Start Research Task</QuickActionButton>
            <QuickActionButton>View All Logs</QuickActionButton>
            <QuickActionButton>Sync GitHub</QuickActionButton>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function QuickActionButton({ children }: { children: React.ReactNode }) {
  return (
    <button className="rounded-lg border border-border bg-card px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground">
      {children}
    </button>
  );
}

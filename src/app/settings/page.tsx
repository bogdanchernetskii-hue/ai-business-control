import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function SettingsPage() {
  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold">Settings</h1>
        <p className="text-muted-foreground">
          Configure your AI agent system
        </p>
      </div>

      {/* API Keys */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">API Keys</CardTitle>
          <CardDescription>
            Manage API keys for different LLM providers
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <ApiKeyRow
            name="Anthropic (Claude)"
            status="connected"
            lastUsed="2 minutes ago"
          />
          <ApiKeyRow
            name="OpenAI (GPT-4)"
            status="connected"
            lastUsed="15 minutes ago"
          />
          <ApiKeyRow
            name="Google (Gemini)"
            status="not_configured"
          />
          <Button variant="outline" className="w-full">
            <PlusIcon className="mr-2 h-4 w-4" />
            Add API Key
          </Button>
        </CardContent>
      </Card>

      {/* GitHub Integration */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">GitHub Integration</CardTitle>
          <CardDescription>
            Connect your GitHub repositories
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between rounded-lg border border-border p-4">
            <div className="flex items-center gap-3">
              <GitHubIcon className="h-6 w-6" />
              <div>
                <p className="font-medium">bogdan/agent-control</p>
                <p className="text-xs text-muted-foreground">Connected via Personal Access Token</p>
              </div>
            </div>
            <Badge className="bg-green-500/20 text-green-400">Connected</Badge>
          </div>
          <Button variant="outline" className="w-full">
            Add Repository
          </Button>
        </CardContent>
      </Card>

      {/* Agent Defaults */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Agent Defaults</CardTitle>
          <CardDescription>
            Default settings for new agents
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <SettingRow
            label="Default Model"
            value="Claude 3.5 Sonnet"
          />
          <SettingRow
            label="Max Concurrent Tasks"
            value="10"
          />
          <SettingRow
            label="Retry on Failure"
            value="3 attempts"
          />
          <SettingRow
            label="Task Timeout"
            value="5 minutes"
          />
        </CardContent>
      </Card>

      {/* Notifications */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Notifications</CardTitle>
          <CardDescription>
            Configure how you receive updates
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <ToggleRow label="Email on task completion" enabled />
          <ToggleRow label="Email on errors" enabled />
          <ToggleRow label="Daily summary report" enabled={false} />
          <ToggleRow label="Browser notifications" enabled />
        </CardContent>
      </Card>

      {/* Danger Zone */}
      <Card className="border-destructive/50">
        <CardHeader>
          <CardTitle className="text-base text-destructive">Danger Zone</CardTitle>
          <CardDescription>
            Irreversible actions
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Stop All Agents</p>
              <p className="text-sm text-muted-foreground">
                Immediately stop all running agents
              </p>
            </div>
            <Button variant="outline" className="border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground">
              Stop All
            </Button>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Clear All Data</p>
              <p className="text-sm text-muted-foreground">
                Delete all agents, tasks, and logs
              </p>
            </div>
            <Button variant="outline" className="border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground">
              Clear Data
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function ApiKeyRow({
  name,
  status,
  lastUsed,
}: {
  name: string;
  status: "connected" | "not_configured";
  lastUsed?: string;
}) {
  return (
    <div className="flex items-center justify-between rounded-lg border border-border p-4">
      <div>
        <p className="font-medium">{name}</p>
        {lastUsed && (
          <p className="text-xs text-muted-foreground">Last used: {lastUsed}</p>
        )}
      </div>
      {status === "connected" ? (
        <Badge className="bg-green-500/20 text-green-400">Connected</Badge>
      ) : (
        <Button variant="outline" size="sm">
          Configure
        </Button>
      )}
    </div>
  );
}

function SettingRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="text-sm font-medium">{value}</span>
    </div>
  );
}

function ToggleRow({ label, enabled }: { label: string; enabled: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm">{label}</span>
      <button
        className={`relative h-6 w-11 rounded-full transition-colors ${
          enabled ? "bg-primary" : "bg-muted"
        }`}
      >
        <span
          className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform ${
            enabled ? "left-[22px]" : "left-0.5"
          }`}
        />
      </button>
    </div>
  );
}

function PlusIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
    </svg>
  );
}

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

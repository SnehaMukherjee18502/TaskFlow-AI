export const priorityColor: Record<string, string> = {
  Critical: "bg-destructive/15 text-destructive border-destructive/30",
  High: "bg-warning/15 text-warning border-warning/30",
  Medium: "bg-cyan/15 text-cyan border-cyan/30",
  Low: "bg-muted text-muted-foreground border-border",
};

export const statusColor: Record<string, string> = {
  Todo: "bg-muted text-muted-foreground",
  "In Progress": "bg-primary/15 text-primary",
  Review: "bg-cyan/15 text-cyan",
  Done: "bg-success/15 text-success",
};

// Interface definitions to prevent 'never[]' type inference errors
export interface MockActivity {
  user: string;
  action: string;
  time: string;
}

export interface MockProject {
  id: string;
  name: string;
  desc: string;
  progress: number;
  members: number;
  color: string;
}

// Empty arrays with types to ensure no mock data leaks into the UI while keeping TS happy
export const tasks: any[] = [];
export const projects: MockProject[] = [];
export const team: any[] = [];
export const notifications: any[] = [];
export const productivity: any[] = [];
export const completion: any[] = [];
export const activity: MockActivity[] = [];
export const kanbanColumns: any[] = [];

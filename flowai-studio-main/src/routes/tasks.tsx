import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { HiOutlinePlus, HiOutlineMagnifyingGlass, HiOutlineFunnel, HiOutlineSquares2X2, HiOutlineListBullet, HiXMark, HiOutlineTrash, HiOutlineCalendar, HiOutlineUser, HiOutlineSparkles } from "react-icons/hi2";
import { AppShell } from "@/components/app-shell";
import { MotionCard } from "@/components/ui-card";
import { priorityColor, statusColor } from "@/lib/mock-data";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, Task } from "@/lib/api";
import { DndContext, DragEndEvent, useDraggable, useDroppable, PointerSensor, useSensor, useSensors } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";

export const Route = createFileRoute("/tasks")({
  component: () => <AppShell><TasksPage /></AppShell>,
  head: () => ({ meta: [{ title: "Tasks — TaskFlow AI" }] }),
});

type View = "board" | "list";

function TasksPage() {
  const [view, setView] = useState<View>("board");
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [aiOpen, setAiOpen] = useState(false);

  const { data: tasks = [], isLoading, isError } = useQuery({
    queryKey: ['tasks'],
    queryFn: api.getTasks,
  });

  const filtered = useMemo(
    () => tasks.filter(t => t.title.toLowerCase().includes(q.toLowerCase())),
    [tasks, q]
  );

  const stats = useMemo(() => {
    return {
      total: tasks.length,
      todo: tasks.filter(t => t.status === 'Todo').length,
      inProgress: tasks.filter(t => t.status === 'In Progress').length,
      done: tasks.filter(t => t.status === 'Done').length,
    };
  }, [tasks]);

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-semibold tracking-tight">Tasks</h1>
          <p className="mt-1 text-sm text-muted-foreground">Plan, prioritize, and ship — beautifully.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <HiOutlineMagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              value={q} onChange={e => setQ(e.target.value)}
              placeholder="Search tasks…"
              className="rounded-xl bg-surface border border-border/60 pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring/50 w-full sm:w-auto min-w-[200px]"
            />
          </div>
          <button className="hidden sm:inline-flex items-center gap-2 rounded-xl glass px-3 py-2 text-sm hover:bg-surface-2 transition">
            <HiOutlineFunnel className="h-4 w-4" /> Filter
          </button>
          <div className="hidden sm:flex items-center rounded-xl bg-surface border border-border/60 p-1">
            <button onClick={() => setView("board")} className={`p-1.5 rounded-lg transition-colors ${view === "board" ? "bg-gradient-primary text-white shadow-sm" : "text-muted-foreground hover:text-foreground"}`}>
              <HiOutlineSquares2X2 className="h-4 w-4" />
            </button>
            <button onClick={() => setView("list")} className={`p-1.5 rounded-lg transition-colors ${view === "list" ? "bg-gradient-primary text-white shadow-sm" : "text-muted-foreground hover:text-foreground"}`}>
              <HiOutlineListBullet className="h-4 w-4" />
            </button>
          </div>
          <button onClick={() => setAiOpen(true)} className="inline-flex items-center gap-2 rounded-xl glass px-4 py-2 text-sm font-medium hover:bg-surface-2 transition text-primary shadow-sm border-primary/20">
            <HiOutlineSparkles className="h-4 w-4" /> Generate with AI
          </button>
          <button onClick={() => setOpen(true)} className="inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-glow hover:opacity-95 transition">
            <HiOutlinePlus className="h-4 w-4" /> New task
          </button>
        </div>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total Tasks", value: stats.total, color: "text-foreground" },
          { label: "Todo", value: stats.todo, color: "text-muted-foreground" },
          { label: "In Progress", value: stats.inProgress, color: "text-cyan" },
          { label: "Completed", value: stats.done, color: "text-success" },
        ].map((s, i) => (
          <motion.div 
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
            key={s.label} 
            className="rounded-2xl bg-card border border-border/40 p-5 shadow-elegant flex flex-col justify-between"
          >
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{s.label}</p>
            <p className={`mt-3 text-3xl font-display font-semibold ${s.color}`}>{s.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Main Content */}
      {isLoading ? (
        <div className={view === "board" ? "grid grid-cols-1 md:grid-cols-3 gap-6" : "space-y-4"}>
          {[1, 2, 3].map((i) => (
            <div key={i} className={view === "board" ? "space-y-4" : "flex gap-4"}>
              {view === "board" && <div className="h-6 w-24 bg-surface-2 animate-pulse rounded-lg mb-4" />}
              {[1, 2, 3].map((j) => (
                <div key={j} className="h-32 w-full bg-surface-2 animate-pulse rounded-2xl border border-border/40" />
              ))}
            </div>
          ))}
        </div>
      ) : isError ? (
        <div className="py-20 text-center">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-destructive/10 mb-4">
            <HiXMark className="h-6 w-6 text-destructive" />
          </div>
          <p className="text-lg font-medium">Failed to load tasks</p>
          <p className="text-sm text-muted-foreground mt-1">Please ensure your backend server is running.</p>
        </div>
      ) : view === "board" ? (
        <Board tasks={filtered} />
      ) : (
        <List tasks={filtered} />
      )}

      <AnimatePresence>
        {open && <TaskModal onClose={() => setOpen(false)} />}
        {aiOpen && <AIGeneratorModal onClose={() => setAiOpen(false)} />}
      </AnimatePresence>
    </div>
  );
}

function Board({ tasks }: { tasks: Task[] }) {
  const queryClient = useQueryClient();
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 8 } }));

  const deleteMutation = useMutation({
    mutationFn: (id: string) => api.deleteTask(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['tasks'] }),
  });

  const updateStatusMutation = useMutation({
    mutationFn: ({ id, status }: { id: string; status: Task['status'] }) => api.updateTask(id, { status }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['tasks'] }),
  });

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over) return;

    const taskId = active.id as string;
    const newStatus = over.id as Task['status'];
    const task = tasks.find(t => t._id === taskId);

    if (task && task.status !== newStatus) {
      updateStatusMutation.mutate({ id: taskId, status: newStatus });
    }
  };

  const columns = [
    { id: "Todo", title: "Todo" },
    { id: "In Progress", title: "In Progress" },
    { id: "Done", title: "Done" },
  ] as const;

  return (
    <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {columns.map((col, ci) => (
          <DroppableColumn key={col.id} id={col.id} title={col.title} index={ci}>
              <AnimatePresence mode="popLayout">
                {tasks.filter(t => t.status === col.id).map((t) => (
                  <DraggableTask key={t._id} task={t} onDelete={(id) => deleteMutation.mutate(id)} onStatusUpdate={(id, status) => updateStatusMutation.mutate({ id, status })} />
                ))}
              </AnimatePresence>
              
              {tasks.filter(t => t.status === col.id).length === 0 && (
                <motion.div 
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  className="h-full min-h-[120px] rounded-2xl border-2 border-dashed border-border/40 flex flex-col items-center justify-center text-muted-foreground opacity-50"
                >
                  <p className="text-xs font-medium">No tasks yet</p>
                </motion.div>
              )}
          </DroppableColumn>
        ))}
      </div>
    </DndContext>
  );
}

function DroppableColumn({ id, title, children, index }: { id: string, title: string, children: React.ReactNode, index: number }) {
  const { setNodeRef, isOver } = useDroppable({ id });
  
  return (
    <motion.div
      ref={setNodeRef}
      initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }}
      className={`rounded-3xl border p-4 min-h-[500px] flex flex-col transition-colors ${isOver ? 'bg-primary/5 border-primary/30 shadow-inner' : 'bg-surface-2/30 border-border/40'}`}
    >
      <div className="flex items-center justify-between mb-4 px-1">
        <div className="flex items-center gap-2">
          <span className={`h-2.5 w-2.5 rounded-full ${id === 'Todo' ? 'bg-muted-foreground' : id === 'In Progress' ? 'bg-cyan' : 'bg-success'}`} />
          <h3 className="text-sm font-semibold">{title}</h3>
        </div>
      </div>
      {children}
    </motion.div>
  );
}

function DraggableTask({ task, onDelete, onStatusUpdate }: { task: Task, onDelete: (id: string) => void, onStatusUpdate: (id: string, status: Task['status']) => void }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: task._id,
  });

  const style: React.CSSProperties = {
    transform: CSS.Translate.toString(transform),
    opacity: isDragging ? 0.4 : 1,
    zIndex: isDragging ? 100 : 1,
  };

  return (
    <motion.div
      layout
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -4, scale: 1.01 }}
      className="relative rounded-2xl bg-card border border-border/50 p-4 shadow-sm hover:shadow-elegant cursor-grab active:cursor-grabbing group transition-all"
    >
      <div className="flex items-start justify-between gap-2 mb-3">
        <span className={`text-[10px] font-medium px-2.5 py-1 rounded-md border ${priorityColor[task.priority] || priorityColor['Medium']}`}>
          {task.priority} Priority
        </span>
        <button
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => { e.stopPropagation(); onDelete(task._id); }}
          className="opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-destructive hover:bg-destructive/10 p-1.5 rounded-lg transition-all"
          title="Delete task"
        >
          <HiOutlineTrash className="h-4 w-4" />
        </button>
      </div>
      
      <p className="text-sm font-medium leading-snug mb-1">{task.title}</p>
      <p className="text-xs text-muted-foreground mb-4">{task.project}</p>
      
      <div className="flex items-center justify-between pt-3 border-t border-border/40">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground" title="Due date">
            <HiOutlineCalendar className="h-3.5 w-3.5" />
            <span>{task.due || "No date"}</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground" title="Assignee">
            <HiOutlineUser className="h-3.5 w-3.5" />
            <span>{task.assignee !== 'Unassigned' ? task.assignee : 'Unassigned'}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function List({ tasks }: { tasks: Task[] }) {
  const queryClient = useQueryClient();
  const deleteMutation = useMutation({
    mutationFn: (id: string) => api.deleteTask(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['tasks'] }),
  });

  if (tasks.length === 0) {
    return (
      <MotionCard className="text-center py-24 shadow-elegant border-border/40 bg-surface/50 backdrop-blur-sm">
        <div className="mx-auto h-20 w-20 rounded-3xl bg-gradient-to-br from-primary/20 to-cyan/20 grid place-items-center mb-6 relative">
          <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full" />
          <HiOutlineSparkles className="h-10 w-10 text-primary relative z-10" />
        </div>
        <h3 className="text-xl font-display font-semibold tracking-tight">Your workspace is clear</h3>
        <p className="text-sm text-muted-foreground mt-2 max-w-xs mx-auto">No tasks found. Start by creating a new task or generate a project roadmap with AI.</p>
      </MotionCard>
    );
  }
  return (
    <MotionCard className="overflow-hidden p-0 shadow-elegant border-border/40">
      <div className="divide-y divide-border/40">
        <div className="grid grid-cols-12 px-6 py-4 text-xs font-medium text-muted-foreground uppercase tracking-wider bg-surface-2/30">
          <div className="col-span-5">Task</div>
          <div className="col-span-2">Project</div>
          <div className="col-span-2">Priority</div>
          <div className="col-span-2">Status</div>
          <div className="col-span-1 text-right">Actions</div>
        </div>
        {tasks.map(t => (
          <motion.div
            key={t._id}
            whileHover={{ backgroundColor: "oklch(0.235 0.03 270)" }}
            className="grid grid-cols-12 items-center px-6 py-4 text-sm group transition-colors"
          >
            <div className="col-span-5 flex items-center gap-4">
              <input type="checkbox" className="h-4 w-4 rounded border-border/60 text-primary accent-primary focus:ring-primary/50" />
              <div>
                <span className="font-medium block mb-0.5">{t.title}</span>
                <span className="text-xs text-muted-foreground flex items-center gap-3">
                  <span className="flex items-center gap-1"><HiOutlineCalendar className="h-3 w-3"/> {t.due}</span>
                  <span className="flex items-center gap-1"><HiOutlineUser className="h-3 w-3"/> {t.assignee}</span>
                </span>
              </div>
            </div>
            <div className="col-span-2 text-muted-foreground">{t.project}</div>
            <div className="col-span-2">
              <span className={`text-[10px] font-medium px-2.5 py-1 rounded-md border ${priorityColor[t.priority] || priorityColor['Medium']}`}>{t.priority}</span>
            </div>
            <div className="col-span-2">
              <span className={`text-[10px] font-medium px-2.5 py-1 rounded-md ${statusColor[t.status] || statusColor['Todo']}`}>{t.status}</span>
            </div>
            <div className="col-span-1 flex justify-end">
              <button
                onClick={() => deleteMutation.mutate(t._id)}
                className="opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-destructive p-2 hover:bg-destructive/10 rounded-lg transition-all"
              >
                <HiOutlineTrash className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </MotionCard>
  );
}

function TaskModal({ onClose }: { onClose: () => void }) {
  const [title, setTitle] = useState("");
  const [project, setProject] = useState("General");
  const [priority, setPriority] = useState<Task['priority']>("Medium");
  const [due, setDue] = useState("Today");
  const [assignee, setAssignee] = useState("Unassigned");

  const queryClient = useQueryClient();
  const createMutation = useMutation({
    mutationFn: api.createTask,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
      onClose();
    },
  });

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm"
      />
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.96 }}
        transition={{ duration: 0.2 }}
        className="fixed left-1/2 top-1/2 z-50 w-[min(96%,520px)] -translate-x-1/2 -translate-y-1/2"
      >
        <div className="glass-strong rounded-3xl shadow-2xl p-7 border border-border/40">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-display font-semibold tracking-tight">Create new task</h3>
            <button onClick={onClose} className="text-muted-foreground hover:text-foreground hover:bg-surface-2 p-1.5 rounded-lg transition-colors"><HiXMark className="h-5 w-5" /></button>
          </div>
          
          <div className="space-y-5">
            <div>
              <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Task Title</label>
              <input 
                autoFocus
                value={title} onChange={e => setTitle(e.target.value)} 
                placeholder="What needs to be done?" 
                className="mt-2 w-full rounded-xl bg-surface border border-border/60 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all placeholder:text-muted-foreground/50" 
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Project</label>
                <input 
                  value={project} onChange={e => setProject(e.target.value)} 
                  placeholder="e.g. Website Redesign"
                  className="mt-2 w-full rounded-xl bg-surface border border-border/60 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Priority</label>
                <select value={priority} onChange={e => setPriority(e.target.value as Task['priority'])} className="mt-2 w-full rounded-xl bg-surface border border-border/60 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all appearance-none cursor-pointer">
                  <option>Low</option><option>Medium</option><option>High</option><option>Critical</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Due Date</label>
                <input 
                  value={due} onChange={e => setDue(e.target.value)} 
                  placeholder="e.g. Friday"
                  className="mt-2 w-full rounded-xl bg-surface border border-border/60 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Assignee</label>
                <input 
                  value={assignee} onChange={e => setAssignee(e.target.value)} 
                  placeholder="Name or email"
                  className="mt-2 w-full rounded-xl bg-surface border border-border/60 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                />
              </div>
            </div>
          </div>
          
          <div className="mt-8 flex justify-end gap-3 pt-5 border-t border-border/40">
            <button onClick={onClose} className="rounded-xl glass px-5 py-2.5 text-sm font-medium hover:bg-surface-2 transition">Cancel</button>
            <button
              onClick={() => {
                if (!title.trim()) return;
                createMutation.mutate({ title, project, priority, status: "Todo", due, assignee });
              }}
              disabled={createMutation.isPending || !title.trim()}
              className="rounded-xl bg-gradient-primary px-6 py-2.5 text-sm font-medium text-primary-foreground shadow-glow disabled:opacity-50 hover:opacity-95 transition-all"
            >
              {createMutation.isPending ? "Creating..." : "Create task"}
            </button>
          </div>
        </div>
      </motion.div>
    </>
  );
}

function AIGeneratorModal({ onClose }: { onClose: () => void }) {
  const [goal, setGoal] = useState("");
  const queryClient = useQueryClient();
  
  const aiMutation = useMutation({
    mutationFn: (goal: string) => api.generateTasks(goal),
    onSuccess: async (tasks: Partial<Task>[]) => {
      // Create all tasks in parallel
      await Promise.all(tasks.map(t => api.createTask(t)));
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
      onClose();
    },
  });

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm"
      />
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.96 }}
        transition={{ duration: 0.2 }}
        className="fixed left-1/2 top-1/2 z-50 w-[min(96%,520px)] -translate-x-1/2 -translate-y-1/2"
      >
        <div className="glass-strong rounded-3xl shadow-2xl p-7 border border-border/40 overflow-hidden relative">
          {/* Animated Background Glow */}
          <div className="absolute -top-24 -right-24 h-48 w-48 bg-primary/20 blur-[80px] rounded-full pointer-events-none" />
          
          <div className="flex items-center justify-between mb-6 relative">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-primary to-cyan grid place-items-center shadow-glow">
                <HiOutlineSparkles className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-display font-semibold tracking-tight">AI Task Generator</h3>
                <p className="text-xs text-muted-foreground">Powered by Gemini 1.5 Flash</p>
              </div>
            </div>
            <button onClick={onClose} className="text-muted-foreground hover:text-foreground hover:bg-surface-2 p-1.5 rounded-lg transition-colors"><HiXMark className="h-5 w-5" /></button>
          </div>
          
          <div className="space-y-5 relative">
            <div>
              <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">What's your project goal?</label>
              <textarea 
                autoFocus
                value={goal} onChange={e => setGoal(e.target.value)} 
                placeholder="e.g., Design a high-converting landing page for a SaaS product..." 
                rows={4}
                className="mt-2 w-full rounded-xl bg-surface border border-border/60 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all placeholder:text-muted-foreground/50 resize-none" 
              />
              <p className="mt-2 text-[10px] text-muted-foreground italic">Gemini will break this goal down into 3-6 actionable subtasks for you.</p>
            </div>
          </div>
          
          <div className="mt-8 flex justify-end gap-3 pt-5 border-t border-border/40 relative">
            <button onClick={onClose} className="rounded-xl glass px-5 py-2.5 text-sm font-medium hover:bg-surface-2 transition">Cancel</button>
            <button
              onClick={() => {
                if (!goal.trim()) return;
                aiMutation.mutate(goal);
              }}
              disabled={aiMutation.isPending || !goal.trim()}
              className="rounded-xl bg-gradient-primary px-6 py-2.5 text-sm font-medium text-primary-foreground shadow-glow disabled:opacity-50 hover:opacity-95 transition-all flex items-center gap-2"
            >
              {aiMutation.isPending ? (
                <>
                  <div className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <HiOutlineSparkles className="h-4 w-4" /> Generate tasks
                </>
              )}
            </button>
          </div>
          
          {aiMutation.isError && (
            <p className="mt-4 text-center text-xs text-destructive font-medium bg-destructive/10 py-2 rounded-lg">
              Failed to generate tasks. Please try again.
            </p>
          )}
        </div>
      </motion.div>
    </>
  );
}

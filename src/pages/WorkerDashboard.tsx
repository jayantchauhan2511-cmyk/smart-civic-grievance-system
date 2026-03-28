import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, ListTodo, BarChart3, Bell, Search, Filter,
  Clock, CheckCircle2, AlertTriangle, Play, ChevronRight, Star,
  Upload, ArrowUp, MessageSquare, Moon, Sun, Brain, MapPin, Calendar
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useApp } from '@/context/AppContext';
import { type Complaint, getDeadlineDays } from '@/data/mockData';
import { toast } from 'sonner';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const TABS = ['Dashboard', 'My Tasks', 'Performance', 'Notifications'] as const;
type Tab = typeof TABS[number];

export default function WorkerDashboard() {
  const { user, complaints, setComplaints, notifications, darkMode, toggleDarkMode } = useApp();
  const navigate = useNavigate();
  const [tab, setTab] = useState<Tab>('Dashboard');
  const [selectedTask, setSelectedTask] = useState<Complaint | null>(null);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [progressNote, setProgressNote] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  if (!user) { navigate('/login'); return null; }

  const myTasks = complaints.filter(c => c.assignedWorkerId === (user.id === 'w1' ? 'w1' : 'w1'));
  const pending = myTasks.filter(c => c.status === 'Pending');
  const inProgress = myTasks.filter(c => c.status === 'In Progress');
  const resolved = myTasks.filter(c => c.status === 'Resolved');

  const filtered = myTasks.filter(c => {
    if (filterStatus !== 'All' && c.status !== filterStatus) return false;
    if (search && !c.title.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const updateStatus = (id: string, status: Complaint['status']) => {
    setComplaints(prev => prev.map(c =>
      c.id === id ? { ...c, status, ...(status === 'Resolved' ? { resolvedAt: new Date().toISOString().split('T')[0] } : {}) } : c
    ));
    toast.success(`Status Updated to ${status}`);
  };

  const addNote = (id: string) => {
    if (!progressNote.trim()) return;
    setComplaints(prev => prev.map(c =>
      c.id === id ? { ...c, progressNotes: [...c.progressNotes, { note: progressNote, date: new Date().toISOString().split('T')[0], by: user.name }] } : c
    ));
    setProgressNote('');
    toast.success('Progress note added');
  };

  const escalate = (id: string) => {
    toast.info(`Complaint ${id} escalated to higher authority`);
  };

  const statusIcon = (s: string) => s === 'Resolved' ? <CheckCircle2 className="w-4 h-4 text-accent" /> : s === 'In Progress' ? <Clock className="w-4 h-4 text-yellow-500" /> : <AlertTriangle className="w-4 h-4 text-destructive" />;
  const statusColor = (s: string) => s === 'Resolved' ? 'status-resolved' : s === 'In Progress' ? 'status-progress' : 'status-pending';

  const perfData = [
    { name: 'Completed', value: resolved.length },
    { name: 'In Progress', value: inProgress.length },
    { name: 'Pending', value: pending.length },
  ];
  const COLORS = ['hsl(152, 60%, 42%)', 'hsl(45, 90%, 55%)', 'hsl(0, 70%, 55%)'];

  const weeklyData = [
    { day: 'Mon', tasks: 3 }, { day: 'Tue', tasks: 5 }, { day: 'Wed', tasks: 2 },
    { day: 'Thu', tasks: 4 }, { day: 'Fri', tasks: 6 }, { day: 'Sat', tasks: 1 }, { day: 'Sun', tasks: 0 },
  ];

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className={`${sidebarOpen ? 'w-64' : 'w-16'} bg-sidebar text-sidebar-foreground transition-all duration-300 fixed left-0 top-0 bottom-0 z-40 flex flex-col`}>
        <div className="p-4 flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-sidebar-primary flex items-center justify-center shrink-0">
            <span className="text-sidebar-primary-foreground font-bold text-sm">PS</span>
          </div>
          {sidebarOpen && <span className="font-display font-bold text-sm">Worker Portal</span>}
        </div>

        <nav className="flex-1 p-2 space-y-1">
          {TABS.map(t => {
            const icons = { Dashboard: LayoutDashboard, 'My Tasks': ListTodo, Performance: BarChart3, Notifications: Bell };
            const Icon = icons[t];
            return (
              <button key={t} onClick={() => { setTab(t); setSelectedTask(null); }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${tab === t ? 'bg-sidebar-accent text-sidebar-primary' : 'text-sidebar-foreground/70 hover:bg-sidebar-accent/50'}`}>
                <Icon className="w-4 h-4 shrink-0" />
                {sidebarOpen && <span>{t}</span>}
              </button>
            );
          })}
        </nav>

        <div className="p-4 space-y-2">
          <button onClick={toggleDarkMode} className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-sidebar-foreground/70 hover:bg-sidebar-accent/50">
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            {sidebarOpen && <span>{darkMode ? 'Light Mode' : 'Dark Mode'}</span>}
          </button>
          <button onClick={() => { navigate('/'); }} className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-sidebar-foreground/70 hover:bg-sidebar-accent/50">
            <ChevronRight className="w-4 h-4 rotate-180" />
            {sidebarOpen && <span>Back to Home</span>}
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className={`flex-1 ${sidebarOpen ? 'ml-64' : 'ml-16'} transition-all duration-300 p-6`}>
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="font-display text-2xl font-bold">{tab}</h1>
            <p className="text-muted-foreground text-sm">Welcome, {user.name}</p>
          </div>
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 rounded-lg hover:bg-secondary">
            <LayoutDashboard className="w-5 h-5" />
          </button>
        </div>

        {/* Dashboard */}
        {tab === 'Dashboard' && !selectedTask && (
          <div className="space-y-6 animate-fade-in">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'Total Assigned', value: myTasks.length, icon: ListTodo, bg: 'bg-primary/10 text-primary' },
                { label: 'Pending', value: pending.length, icon: AlertTriangle, bg: 'bg-destructive/10 text-destructive' },
                { label: 'In Progress', value: inProgress.length, icon: Clock, bg: 'bg-yellow-500/10 text-yellow-600' },
                { label: 'Completed', value: resolved.length, icon: CheckCircle2, bg: 'bg-accent/10 text-accent' },
              ].map((s, i) => (
                <div key={i} className="glass-card p-4 flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl ${s.bg} flex items-center justify-center`}>
                    <s.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-2xl font-display font-bold">{s.value}</p>
                    <p className="text-muted-foreground text-xs">{s.label}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* AI Suggestions */}
            <div className="glass-card p-4">
              <div className="flex items-center gap-2 mb-3">
                <Brain className="w-4 h-4 text-accent" />
                <h3 className="font-semibold text-sm">AI Insights</h3>
              </div>
              <div className="space-y-2 text-sm">
                <p className="text-muted-foreground">• You have <strong>{myTasks.length}</strong> active tasks. {pending.length > 3 ? 'Consider prioritizing urgent ones.' : 'Workload is manageable.'}</p>
                <p className="text-muted-foreground">• {myTasks.filter(c => getDeadlineDays(c.deadline) < 0).length > 0 ? '⚠️ You have overdue tasks!' : '✅ All tasks within deadline.'}</p>
                <p className="text-muted-foreground">• Similar complaints took an average of 3 days to resolve.</p>
              </div>
            </div>

            {/* Today's Tasks */}
            <div>
              <h3 className="font-display font-semibold mb-3 flex items-center gap-2">
                <Calendar className="w-4 h-4" /> Today's Priority Tasks
              </h3>
              <div className="space-y-2">
                {myTasks.filter(c => c.status !== 'Resolved').sort((a, b) => {
                  const prio = { High: 0, Medium: 1, Low: 2 };
                  return prio[a.priority] - prio[b.priority];
                }).slice(0, 3).map(c => (
                  <div key={c.id} className="glass-card p-3 flex items-center justify-between cursor-pointer hover-lift"
                    onClick={() => setSelectedTask(c)}>
                    <div className="flex items-center gap-3">
                      {statusIcon(c.status)}
                      <div>
                        <p className="text-sm font-medium">{c.title}</p>
                        <p className="text-xs text-muted-foreground">{c.id} • {c.location}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={`text-xs px-2 py-0.5 rounded-full border ${statusColor(c.status)}`}>{c.status}</span>
                      {getDeadlineDays(c.deadline) < 0 && <p className="text-xs text-destructive mt-1">⚠️ Overdue</p>}
                      {getDeadlineDays(c.deadline) >= 0 && getDeadlineDays(c.deadline) <= 2 && <p className="text-xs text-yellow-600 mt-1">⏳ {getDeadlineDays(c.deadline)}d left</p>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* My Tasks */}
        {tab === 'My Tasks' && !selectedTask && (
          <div className="animate-fade-in">
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search tasks..."
                  className="w-full pl-9 pr-4 py-2.5 rounded-lg bg-secondary text-sm outline-none focus:ring-2 focus:ring-accent" />
              </div>
              <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)}
                className="rounded-lg bg-secondary px-4 py-2.5 text-sm outline-none">
                <option>All</option><option>Pending</option><option>In Progress</option><option>Resolved</option>
              </select>
            </div>

            <div className="space-y-3">
              {filtered.map(c => {
                const days = getDeadlineDays(c.deadline);
                return (
                  <div key={c.id} className={`glass-card p-4 cursor-pointer hover-lift ${days < 0 ? 'border-destructive/30' : ''}`}
                    onClick={() => setSelectedTask(c)}>
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-mono text-muted-foreground">{c.id}</span>
                          <span className={`text-xs px-2 py-0.5 rounded-full border ${statusColor(c.status)}`}>{c.status}</span>
                          <span className={`text-xs px-2 py-0.5 rounded-full ${c.priority === 'High' ? 'bg-destructive/10 text-destructive' : c.priority === 'Medium' ? 'bg-yellow-500/10 text-yellow-600' : 'bg-accent/10 text-accent'}`}>{c.priority}</span>
                        </div>
                        <h3 className="font-semibold">{c.title}</h3>
                        <p className="text-sm text-muted-foreground">{c.location} • {c.category}</p>
                      </div>
                      <div className="text-right text-xs">
                        {days < 0 ? <span className="text-destructive font-semibold">⚠️ Overdue</span>
                          : days <= 2 ? <span className="text-yellow-600">⏳ {days}d left</span>
                          : <span className="text-muted-foreground">{days}d left</span>}
                        <p className="text-muted-foreground mt-1">{c.votes} votes</p>
                      </div>
                    </div>
                    <div className="flex gap-2 mt-3">
                      {c.status === 'Pending' && (
                        <Button size="sm" onClick={e => { e.stopPropagation(); updateStatus(c.id, 'In Progress'); }} className="bg-accent text-accent-foreground hover:bg-accent/90">
                          <Play className="w-3 h-3 mr-1" /> Start Work
                        </Button>
                      )}
                      {c.status === 'In Progress' && (
                        <Button size="sm" onClick={e => { e.stopPropagation(); updateStatus(c.id, 'Resolved'); }} className="bg-accent text-accent-foreground hover:bg-accent/90">
                          <CheckCircle2 className="w-3 h-3 mr-1" /> Complete
                        </Button>
                      )}
                      <Button size="sm" variant="outline" onClick={e => { e.stopPropagation(); setSelectedTask(c); }}>
                        View Details
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Task Detail */}
        {selectedTask && (
          <div className="max-w-2xl animate-fade-in">
            <Button variant="outline" size="sm" onClick={() => setSelectedTask(null)} className="mb-4">
              ← Back to list
            </Button>
            <div className="glass-card-elevated p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <span className="text-xs font-mono text-muted-foreground">{selectedTask.id}</span>
                  <h2 className="font-display text-xl font-bold mt-1">{selectedTask.title}</h2>
                </div>
                <span className={`text-xs px-3 py-1 rounded-full border font-medium ${statusColor(selectedTask.status)}`}>
                  {selectedTask.status}
                </span>
              </div>

              <p className="text-sm text-muted-foreground mb-4">{selectedTask.description}</p>

              <div className="grid grid-cols-2 gap-3 text-sm mb-4">
                <div><span className="text-muted-foreground">Category:</span> <span className="font-medium ml-1">{selectedTask.category}</span></div>
                <div><span className="text-muted-foreground">Location:</span> <span className="font-medium ml-1">{selectedTask.location}</span></div>
                <div><span className="text-muted-foreground">Priority:</span> <span className="font-medium ml-1">{selectedTask.priority}</span></div>
                <div><span className="text-muted-foreground">Votes:</span> <span className="font-medium ml-1">{selectedTask.votes}</span></div>
                <div><span className="text-muted-foreground">Deadline:</span> <span className="font-medium ml-1">{selectedTask.deadline}</span></div>
                <div><span className="text-muted-foreground">Citizen:</span> <span className="font-medium ml-1">{selectedTask.citizenName}</span></div>
              </div>

              {/* AI Assistance */}
              <div className="bg-accent/5 border border-accent/20 rounded-lg p-3 mb-4">
                <div className="flex items-center gap-2 mb-2">
                  <Brain className="w-4 h-4 text-accent" />
                  <span className="text-sm font-semibold">AI Assistance</span>
                </div>
                <div className="text-sm text-muted-foreground space-y-1">
                  <p>• This issue should be resolved within {selectedTask.priority === 'High' ? '2' : '5'} days</p>
                  <p>• Similar complaints took 3 days on average</p>
                  {selectedTask.votes > 20 && <p>• ⚡ High priority due to {selectedTask.votes} votes</p>}
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap gap-2 mb-4">
                {selectedTask.status === 'Pending' && (
                  <Button size="sm" onClick={() => { updateStatus(selectedTask.id, 'In Progress'); setSelectedTask({ ...selectedTask, status: 'In Progress' }); }}
                    className="bg-accent text-accent-foreground hover:bg-accent/90">
                    <Play className="w-3.5 h-3.5 mr-1" /> Start Work
                  </Button>
                )}
                {selectedTask.status === 'In Progress' && (
                  <Button size="sm" onClick={() => { updateStatus(selectedTask.id, 'Resolved'); setSelectedTask({ ...selectedTask, status: 'Resolved' }); }}
                    className="bg-accent text-accent-foreground hover:bg-accent/90">
                    <CheckCircle2 className="w-3.5 h-3.5 mr-1" /> Mark Completed
                  </Button>
                )}
                <Button size="sm" variant="outline" onClick={() => escalate(selectedTask.id)}>
                  <ArrowUp className="w-3.5 h-3.5 mr-1" /> Escalate
                </Button>
                <Button size="sm" variant="outline">
                  <Upload className="w-3.5 h-3.5 mr-1" /> Upload Proof
                </Button>
              </div>

              {/* Progress Notes */}
              <div className="border-t border-border pt-4">
                <h4 className="font-semibold text-sm mb-3">Progress Notes</h4>
                {selectedTask.progressNotes.map((n, i) => (
                  <div key={i} className="flex gap-3 mb-2">
                    <div className="w-2 h-2 rounded-full bg-accent mt-2 shrink-0" />
                    <div>
                      <p className="text-sm">{n.note}</p>
                      <p className="text-xs text-muted-foreground">{n.date} • {n.by}</p>
                    </div>
                  </div>
                ))}
                <div className="flex gap-2 mt-3">
                  <input value={progressNote} onChange={e => setProgressNote(e.target.value)}
                    placeholder="Add progress note..." className="flex-1 rounded-lg bg-secondary px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-accent" />
                  <Button size="sm" onClick={() => addNote(selectedTask.id)} className="bg-accent text-accent-foreground hover:bg-accent/90">
                    Add
                  </Button>
                </div>
              </div>

              {/* Rating */}
              {selectedTask.rating && (
                <div className="border-t border-border pt-4 mt-4">
                  <h4 className="font-semibold text-sm mb-2">Citizen Feedback</h4>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map(s => (
                      <Star key={s} className={`w-4 h-4 ${s <= (selectedTask.rating || 0) ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground'}`} />
                    ))}
                  </div>
                  {selectedTask.feedback && <p className="text-sm text-muted-foreground mt-1">"{selectedTask.feedback}"</p>}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Performance */}
        {tab === 'Performance' && (
          <div className="space-y-6 animate-fade-in">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'Tasks Completed', value: resolved.length },
                { label: 'Tasks Pending', value: pending.length + inProgress.length },
                { label: 'Avg Resolution', value: '3.2 days' },
                { label: 'Efficiency', value: '87%' },
              ].map((s, i) => (
                <div key={i} className="glass-card p-4 text-center">
                  <p className="text-2xl font-display font-bold">{s.value}</p>
                  <p className="text-muted-foreground text-xs">{s.label}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="glass-card p-4">
                <h3 className="font-semibold text-sm mb-4">Task Distribution</h3>
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie data={perfData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={5} dataKey="value">
                      {perfData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="flex justify-center gap-4 mt-2">
                  {perfData.map((d, i) => (
                    <div key={i} className="flex items-center gap-1.5 text-xs">
                      <div className="w-2.5 h-2.5 rounded-full" style={{ background: COLORS[i] }} />
                      {d.name}: {d.value}
                    </div>
                  ))}
                </div>
              </div>

              <div className="glass-card p-4">
                <h3 className="font-semibold text-sm mb-4">Weekly Activity</h3>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={weeklyData}>
                    <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip />
                    <Bar dataKey="tasks" fill="hsl(152, 60%, 42%)" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {/* Notifications */}
        {tab === 'Notifications' && (
          <div className="space-y-3 animate-fade-in max-w-2xl">
            {notifications.map(n => (
              <div key={n.id} className={`glass-card p-4 flex items-start gap-3 ${!n.read ? 'border-l-4 border-l-accent' : ''}`}>
                <div className={`w-2 h-2 rounded-full mt-2 shrink-0 ${n.type === 'urgent' ? 'bg-destructive' : n.type === 'warning' ? 'bg-yellow-500' : n.type === 'success' ? 'bg-accent' : 'bg-primary'}`} />
                <div>
                  <p className="text-sm">{n.message}</p>
                  <p className="text-xs text-muted-foreground mt-1">{n.time}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

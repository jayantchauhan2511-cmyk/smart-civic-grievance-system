import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Users, FileText, BarChart3, Bell, ChevronRight,
  AlertTriangle, CheckCircle2, Clock, Search, Brain, TrendingUp,
  Star, Send, Moon, Sun, ArrowRight, Zap, UserCheck, Shield
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useApp } from '@/context/AppContext';
import { type Complaint, type Worker, chartData, getDeadlineDays, workers as workerData } from '@/data/mockData';
import { toast } from 'sonner';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line, CartesianGrid, Legend
} from 'recharts';

const TABS = ['Overview', 'Complaints', 'Workers', 'Analytics', 'Notifications'] as const;
type Tab = typeof TABS[number];

export default function AdminDashboard() {
  const { user, complaints, setComplaints, notifications, setNotifications, darkMode, toggleDarkMode } = useApp();
  const navigate = useNavigate();
  const [tab, setTab] = useState<Tab>('Overview');
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [filterCat, setFilterCat] = useState('All');
  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null);
  const [selectedWorker, setSelectedWorker] = useState<Worker | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [customNotifMsg, setCustomNotifMsg] = useState('');
  const [customNotifTarget, setCustomNotifTarget] = useState('all');
  const [customNotifType, setCustomNotifType] = useState<'info' | 'warning' | 'urgent' | 'success'>('info');

  if (!user) { navigate('/login'); return null; }

  const pending = complaints.filter(c => c.status === 'Pending');
  const inProgress = complaints.filter(c => c.status === 'In Progress');
  const resolved = complaints.filter(c => c.status === 'Resolved');
  const overdue = complaints.filter(c => c.status !== 'Resolved' && getDeadlineDays(c.deadline) < 0);

  const filtered = complaints.filter(c => {
    if (filterStatus !== 'All' && c.status !== filterStatus) return false;
    if (filterCat !== 'All' && c.category !== filterCat) return false;
    if (search && !c.title.toLowerCase().includes(search.toLowerCase()) && !c.id.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const updateStatus = (id: string, status: Complaint['status']) => {
    setComplaints(prev => prev.map(c => c.id === id ? { ...c, status } : c));
    toast.success(`Status Updated to ${status}`);
  };

  const statusColor = (s: string) => s === 'Resolved' ? 'status-resolved' : s === 'In Progress' ? 'status-progress' : 'status-pending';
  const COLORS = ['hsl(220, 70%, 25%)', 'hsl(200, 70%, 50%)', 'hsl(45, 90%, 55%)', 'hsl(152, 60%, 42%)', 'hsl(0, 70%, 55%)', 'hsl(270, 50%, 55%)'];

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className={`${sidebarOpen ? 'w-64' : 'w-16'} bg-sidebar text-sidebar-foreground transition-all duration-300 fixed left-0 top-0 bottom-0 z-40 flex flex-col`}>
        <div className="p-4 flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-sidebar-primary flex items-center justify-center shrink-0">
            <span className="text-sidebar-primary-foreground font-bold text-sm">PS</span>
          </div>
          {sidebarOpen && <span className="font-display font-bold text-sm">Admin Portal</span>}
        </div>

        <nav className="flex-1 p-2 space-y-1">
          {TABS.map(t => {
            const icons = { Overview: LayoutDashboard, Complaints: FileText, Workers: Users, Analytics: BarChart3, Notifications: Bell };
            const Icon = icons[t];
            return (
              <button key={t} onClick={() => { setTab(t); setSelectedComplaint(null); setSelectedWorker(null); }}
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
            {sidebarOpen && <span>{darkMode ? 'Light' : 'Dark'}</span>}
          </button>
          <button onClick={() => navigate('/')} className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-sidebar-foreground/70 hover:bg-sidebar-accent/50">
            <ChevronRight className="w-4 h-4 rotate-180" />
            {sidebarOpen && <span>Home</span>}
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className={`flex-1 ${sidebarOpen ? 'ml-64' : 'ml-16'} transition-all duration-300 p-6`}>
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="font-display text-2xl font-bold">{tab}</h1>
            <p className="text-muted-foreground text-sm">Admin Dashboard</p>
          </div>
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 rounded-lg hover:bg-secondary">
            <LayoutDashboard className="w-5 h-5" />
          </button>
        </div>

        {/* Overview */}
        {tab === 'Overview' && (
          <div className="space-y-6 animate-fade-in">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'Total Complaints', value: complaints.length, icon: FileText, bg: 'bg-primary/10 text-primary' },
                { label: 'Pending', value: pending.length, icon: AlertTriangle, bg: 'bg-destructive/10 text-destructive' },
                { label: 'In Progress', value: inProgress.length, icon: Clock, bg: 'bg-yellow-500/10 text-yellow-600' },
                { label: 'Resolved', value: resolved.length, icon: CheckCircle2, bg: 'bg-accent/10 text-accent' },
              ].map((s, i) => (
                <div key={i} className="glass-card p-4 flex items-center gap-4 hover-lift">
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

            {/* AI Insights */}
            <div className="glass-card p-4">
              <div className="flex items-center gap-2 mb-3">
                <Brain className="w-4 h-4 text-accent" />
                <h3 className="font-semibold text-sm">AI Predictive Insights</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {[
                  { text: 'Water issues are increasing in Sector 22. Expected 15% rise next month.', icon: TrendingUp },
                  { text: `Worker Amit Singh is overloaded with ${workerData.find(w => w.id === 'w3')?.activeTasks} tasks. Consider reassignment.`, icon: AlertTriangle },
                  { text: 'Road complaints take longest to resolve (avg 4.5 days). Suggest priority allocation.', icon: Zap },
                ].map((insight, i) => (
                  <div key={i} className="bg-secondary/50 rounded-lg p-3 flex items-start gap-2">
                    <insight.icon className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                    <p className="text-sm text-muted-foreground">{insight.text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Overdue */}
            {overdue.length > 0 && (
              <div className="glass-card p-4 border-destructive/30">
                <h3 className="font-semibold text-sm mb-3 flex items-center gap-2 text-destructive">
                  <AlertTriangle className="w-4 h-4" /> Overdue Complaints ({overdue.length})
                </h3>
                <div className="space-y-2">
                  {overdue.map(c => (
                    <div key={c.id} className="flex items-center justify-between bg-destructive/5 rounded-lg p-3">
                      <div>
                        <p className="text-sm font-medium">{c.id}: {c.title}</p>
                        <p className="text-xs text-muted-foreground">{c.assignedWorker} • {c.location}</p>
                      </div>
                      <Button size="sm" variant="outline" onClick={() => toast.info(`Reminder sent to ${c.assignedWorker}`)}>
                        <Send className="w-3 h-3 mr-1" /> Remind
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="glass-card p-4">
                <h3 className="font-semibold text-sm mb-4">Category Distribution</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie data={chartData.categoryDistribution} cx="50%" cy="50%" outerRadius={90} paddingAngle={3} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                      {chartData.categoryDistribution.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="glass-card p-4">
                <h3 className="font-semibold text-sm mb-4">Complaints by Area</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={chartData.areaComplaints}>
                    <XAxis dataKey="area" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Bar dataKey="count" fill="hsl(220, 70%, 25%)" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {/* Complaints */}
        {tab === 'Complaints' && !selectedComplaint && (
          <div className="animate-fade-in">
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search..."
                  className="w-full pl-9 pr-4 py-2.5 rounded-lg bg-secondary text-sm outline-none focus:ring-2 focus:ring-accent" />
              </div>
              <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)}
                className="rounded-lg bg-secondary px-4 py-2.5 text-sm outline-none">
                <option>All</option><option>Pending</option><option>In Progress</option><option>Resolved</option>
              </select>
              <select value={filterCat} onChange={e => setFilterCat(e.target.value)}
                className="rounded-lg bg-secondary px-4 py-2.5 text-sm outline-none">
                <option>All</option>
                {['Roads', 'Water', 'Electricity', 'Garbage', 'Sanitation', 'Parks', 'Drainage', 'Public Safety'].map(c => <option key={c}>{c}</option>)}
              </select>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-2 text-muted-foreground font-medium">ID</th>
                    <th className="text-left py-3 px-2 text-muted-foreground font-medium">Title</th>
                    <th className="text-left py-3 px-2 text-muted-foreground font-medium hidden md:table-cell">Category</th>
                    <th className="text-left py-3 px-2 text-muted-foreground font-medium hidden md:table-cell">Location</th>
                    <th className="text-left py-3 px-2 text-muted-foreground font-medium">Status</th>
                    <th className="text-left py-3 px-2 text-muted-foreground font-medium hidden lg:table-cell">Worker</th>
                    <th className="text-left py-3 px-2 text-muted-foreground font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(c => (
                    <tr key={c.id} className="border-b border-border/50 hover:bg-secondary/30 cursor-pointer" onClick={() => setSelectedComplaint(c)}>
                      <td className="py-3 px-2 font-mono text-xs">{c.id}</td>
                      <td className="py-3 px-2 font-medium">{c.title}</td>
                      <td className="py-3 px-2 hidden md:table-cell">{c.category}</td>
                      <td className="py-3 px-2 hidden md:table-cell">{c.location}</td>
                      <td className="py-3 px-2">
                        <span className={`text-xs px-2 py-1 rounded-full border ${statusColor(c.status)}`}>{c.status}</span>
                      </td>
                      <td className="py-3 px-2 hidden lg:table-cell">{c.assignedWorker}</td>
                      <td className="py-3 px-2">
                        <select
                          value={c.status}
                          onChange={e => { e.stopPropagation(); updateStatus(c.id, e.target.value as Complaint['status']); }}
                          onClick={e => e.stopPropagation()}
                          className="rounded bg-secondary px-2 py-1 text-xs outline-none"
                        >
                          <option>Pending</option><option>In Progress</option><option>Resolved</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Complaint Detail */}
        {tab === 'Complaints' && selectedComplaint && (
          <div className="max-w-2xl animate-fade-in">
            <Button variant="outline" size="sm" onClick={() => setSelectedComplaint(null)} className="mb-4">← Back</Button>
            <div className="glass-card-elevated p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <span className="text-xs font-mono text-muted-foreground">{selectedComplaint.id}</span>
                  <h2 className="font-display text-xl font-bold mt-1">{selectedComplaint.title}</h2>
                </div>
                <span className={`text-xs px-3 py-1 rounded-full border ${statusColor(selectedComplaint.status)}`}>{selectedComplaint.status}</span>
              </div>
              <p className="text-sm text-muted-foreground mb-4">{selectedComplaint.description}</p>

              {/* Timeline */}
              <h4 className="font-semibold text-sm mb-3">Complaint Timeline</h4>
              <div className="space-y-3 mb-4">
                <div className="flex gap-3 items-start">
                  <div className="w-2 h-2 rounded-full bg-accent mt-2" /><div><p className="text-sm">Registered by {selectedComplaint.citizenName}</p><p className="text-xs text-muted-foreground">{selectedComplaint.createdAt}</p></div>
                </div>
                <div className="flex gap-3 items-start">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2" /><div><p className="text-sm">Assigned to {selectedComplaint.assignedWorker}</p><p className="text-xs text-muted-foreground">{selectedComplaint.department}</p></div>
                </div>
                {selectedComplaint.progressNotes.map((n, i) => (
                  <div key={i} className="flex gap-3 items-start">
                    <div className="w-2 h-2 rounded-full bg-yellow-500 mt-2" /><div><p className="text-sm">{n.note}</p><p className="text-xs text-muted-foreground">{n.date} • {n.by}</p></div>
                  </div>
                ))}
                {selectedComplaint.resolvedAt && (
                  <div className="flex gap-3 items-start">
                    <div className="w-2 h-2 rounded-full bg-accent mt-2" /><div><p className="text-sm font-medium">Resolved</p><p className="text-xs text-muted-foreground">{selectedComplaint.resolvedAt}</p></div>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3 text-sm">
                <div><span className="text-muted-foreground">Votes:</span> <span className="font-medium ml-1">{selectedComplaint.votes}</span></div>
                <div><span className="text-muted-foreground">Priority:</span> <span className="font-medium ml-1">{selectedComplaint.priority}</span></div>
              </div>

              {/* Citizen Feedback */}
              {selectedComplaint.rating ? (
                <div className="border-t border-border pt-4 mt-4">
                  <h4 className="font-semibold text-sm mb-2 flex items-center gap-2">
                    <Star className="w-4 h-4 text-yellow-400" /> Citizen Feedback
                  </h4>
                  <div className="flex gap-1 mb-2">
                    {[1, 2, 3, 4, 5].map(s => (
                      <Star key={s} className={`w-5 h-5 ${s <= (selectedComplaint.rating || 0) ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground'}`} />
                    ))}
                    <span className="text-sm font-medium ml-2">{selectedComplaint.rating}/5</span>
                  </div>
                  {selectedComplaint.feedback && (
                    <div className="bg-secondary/50 rounded-lg p-3">
                      <p className="text-sm text-muted-foreground italic">"{selectedComplaint.feedback}"</p>
                      <p className="text-xs text-muted-foreground mt-1">— {selectedComplaint.citizenName}</p>
                    </div>
                  )}
                </div>
              ) : selectedComplaint.status === 'Resolved' ? (
                <div className="border-t border-border pt-4 mt-4">
                  <p className="text-sm text-muted-foreground italic">⏳ Awaiting citizen feedback</p>
                </div>
              ) : null}
            </div>
          </div>
        )}

        {/* Workers */}
        {tab === 'Workers' && !selectedWorker && (
          <div className="animate-fade-in">
            {/* Workload Balancing */}
            <div className="glass-card p-4 mb-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-sm flex items-center gap-2"><Users className="w-4 h-4" /> Workload Overview</h3>
                <Button size="sm" variant="outline" onClick={() => toast.success('Auto-balance triggered! Tasks redistributed.')}>
                  <Zap className="w-3 h-3 mr-1" /> Auto Balance
                </Button>
              </div>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={chartData.workerPerformance}>
                  <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="completed" fill="hsl(152, 60%, 42%)" name="Completed" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="pending" fill="hsl(0, 70%, 55%)" name="Pending" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Worker Table */}
            <div className="glass-card overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 text-muted-foreground font-medium">Name</th>
                    <th className="text-left py-3 px-4 text-muted-foreground font-medium">Department</th>
                    <th className="text-left py-3 px-4 text-muted-foreground font-medium hidden md:table-cell">Active</th>
                    <th className="text-left py-3 px-4 text-muted-foreground font-medium hidden md:table-cell">Completed</th>
                    <th className="text-left py-3 px-4 text-muted-foreground font-medium">Efficiency</th>
                    <th className="text-left py-3 px-4 text-muted-foreground font-medium hidden lg:table-cell">Rating</th>
                    <th className="text-left py-3 px-4 text-muted-foreground font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {workerData.map(w => (
                    <tr key={w.id} className="border-b border-border/50 hover:bg-secondary/30">
                      <td className="py-3 px-4 font-medium">{w.name}</td>
                      <td className="py-3 px-4">{w.department}</td>
                      <td className="py-3 px-4 hidden md:table-cell">{w.activeTasks}</td>
                      <td className="py-3 px-4 hidden md:table-cell">{w.completedTasks}</td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <div className="w-16 bg-border rounded-full h-2">
                            <div className="h-2 rounded-full bg-accent" style={{ width: `${w.efficiencyScore}%` }} />
                          </div>
                          <span className="text-xs">{w.efficiencyScore}%</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 hidden lg:table-cell">
                        <div className="flex items-center gap-1">
                          <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                          <span className="text-xs">{w.rating}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <Button size="sm" variant="outline" onClick={() => setSelectedWorker(w)}>View</Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Leaderboard */}
            <div className="glass-card p-4 mt-6">
              <h3 className="font-semibold text-sm mb-3">🏆 Top Performers</h3>
              <div className="space-y-2">
                {[...workerData].sort((a, b) => b.efficiencyScore - a.efficiencyScore).slice(0, 3).map((w, i) => (
                  <div key={w.id} className="flex items-center gap-3 p-2 rounded-lg bg-secondary/50">
                    <span className="text-lg font-bold text-accent">{['🥇', '🥈', '🥉'][i]}</span>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{w.name}</p>
                      <p className="text-xs text-muted-foreground">{w.department} • {w.completedTasks} completed</p>
                    </div>
                    <span className="text-sm font-semibold text-accent">{w.efficiencyScore}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Worker Detail */}
        {tab === 'Workers' && selectedWorker && (
          <div className="max-w-2xl animate-fade-in">
            <Button variant="outline" size="sm" onClick={() => setSelectedWorker(null)} className="mb-4">← Back</Button>
            <div className="glass-card-elevated p-6">
              <h2 className="font-display text-xl font-bold mb-1">{selectedWorker.name}</h2>
              <p className="text-muted-foreground text-sm mb-4">{selectedWorker.department} Department • {selectedWorker.email}</p>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
                {[
                  { label: 'Active Tasks', value: selectedWorker.activeTasks },
                  { label: 'Completed', value: selectedWorker.completedTasks },
                  { label: 'Avg Days', value: selectedWorker.avgResolutionDays },
                  { label: 'Efficiency', value: `${selectedWorker.efficiencyScore}%` },
                ].map((s, i) => (
                  <div key={i} className="bg-secondary/50 rounded-lg p-3 text-center">
                    <p className="text-xl font-display font-bold">{s.value}</p>
                    <p className="text-xs text-muted-foreground">{s.label}</p>
                  </div>
                ))}
              </div>

              <h4 className="font-semibold text-sm mb-3">Assigned Complaints</h4>
              <div className="space-y-2">
                {complaints.filter(c => c.assignedWorkerId === selectedWorker.id).map(c => (
                  <div key={c.id} className="bg-secondary/30 rounded-lg p-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium">{c.id}: {c.title}</p>
                        <p className="text-xs text-muted-foreground">{c.location}</p>
                      </div>
                      <span className={`text-xs px-2 py-1 rounded-full border ${statusColor(c.status)}`}>{c.status}</span>
                    </div>
                    {c.rating && (
                      <div className="mt-2 pt-2 border-t border-border/50 flex items-center gap-2">
                        <div className="flex gap-0.5">
                          {[1, 2, 3, 4, 5].map(s => (
                            <Star key={s} className={`w-3 h-3 ${s <= (c.rating || 0) ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground'}`} />
                          ))}
                        </div>
                        {c.feedback && <p className="text-xs text-muted-foreground italic truncate flex-1">"{c.feedback}"</p>}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Feedback Summary */}
              {(() => {
                const workerComplaints = complaints.filter(c => c.assignedWorkerId === selectedWorker.id && c.rating);
                if (workerComplaints.length === 0) return null;
                const avgRating = workerComplaints.reduce((sum, c) => sum + (c.rating || 0), 0) / workerComplaints.length;
                return (
                  <div className="border-t border-border pt-4 mt-4">
                    <h4 className="font-semibold text-sm mb-3 flex items-center gap-2">
                      <Star className="w-4 h-4 text-yellow-400" /> Citizen Feedback Summary
                    </h4>
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-2xl font-display font-bold">{avgRating.toFixed(1)}</span>
                      <div>
                        <div className="flex gap-0.5">
                          {[1, 2, 3, 4, 5].map(s => (
                            <Star key={s} className={`w-4 h-4 ${s <= Math.round(avgRating) ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground'}`} />
                          ))}
                        </div>
                        <p className="text-xs text-muted-foreground">{workerComplaints.length} review{workerComplaints.length > 1 ? 's' : ''}</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      {workerComplaints.map(c => (
                        <div key={c.id} className="bg-secondary/30 rounded-lg p-3">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-xs font-mono text-muted-foreground">{c.id}</span>
                            <div className="flex gap-0.5">
                              {[1, 2, 3, 4, 5].map(s => (
                                <Star key={s} className={`w-3 h-3 ${s <= (c.rating || 0) ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground'}`} />
                              ))}
                            </div>
                          </div>
                          {c.feedback && <p className="text-sm text-muted-foreground italic">"{c.feedback}"</p>}
                          <p className="text-xs text-muted-foreground mt-1">— {c.citizenName}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })()}
            </div>
          </div>
        )}

        {/* Analytics */}
        {tab === 'Analytics' && (
          <div className="space-y-6 animate-fade-in">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="glass-card p-4">
                <h3 className="font-semibold text-sm mb-4">Complaints Over Time</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={chartData.complaintsOverTime}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="complaints" stroke="hsl(220, 70%, 25%)" name="Filed" strokeWidth={2} />
                    <Line type="monotone" dataKey="resolved" stroke="hsl(152, 60%, 42%)" name="Resolved" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div className="glass-card p-4">
                <h3 className="font-semibold text-sm mb-4">Category Distribution</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie data={chartData.categoryDistribution} cx="50%" cy="50%" outerRadius={90} paddingAngle={3} dataKey="value">
                      {chartData.categoryDistribution.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="glass-card p-4">
                <h3 className="font-semibold text-sm mb-4">Worker Performance Comparison</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={chartData.workerPerformance}>
                    <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Bar dataKey="score" fill="hsl(152, 60%, 42%)" name="Efficiency %" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="glass-card p-4">
                <h3 className="font-semibold text-sm mb-4">Area-wise Complaints</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={chartData.areaComplaints} layout="vertical">
                    <XAxis type="number" tick={{ fontSize: 11 }} />
                    <YAxis dataKey="area" type="category" tick={{ fontSize: 11 }} width={80} />
                    <Tooltip />
                    <Bar dataKey="count" fill="hsl(220, 70%, 25%)" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Insights Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { title: 'Most Common Issue', value: 'Roads (28%)', sub: 'Potholes are the top complaint' },
                { title: 'Highest Complaints Area', value: 'Old City (31)', sub: 'Infrastructure needs attention' },
                { title: 'Best Worker', value: 'Sunita Devi (96%)', sub: 'Sanitation department' },
              ].map((c, i) => (
                <div key={i} className="glass-card p-4">
                  <p className="text-xs text-muted-foreground mb-1">{c.title}</p>
                  <p className="font-display font-bold text-lg">{c.value}</p>
                  <p className="text-xs text-muted-foreground mt-1">{c.sub}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Notifications */}
        {tab === 'Notifications' && (
          <div className="space-y-6 animate-fade-in max-w-2xl">
            {/* Custom Notification Form */}
            <div className="glass-card-elevated p-6">
              <h3 className="font-display font-semibold text-lg mb-4 flex items-center gap-2">
                <Send className="w-5 h-5 text-accent" /> Send Custom Notification
              </h3>
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium mb-1 block">Recipient</label>
                  <select
                    value={customNotifTarget}
                    onChange={e => setCustomNotifTarget(e.target.value)}
                    className="w-full rounded-lg bg-secondary px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-accent"
                  >
                    <option value="all">All Workers</option>
                    {workerData.map(w => (
                      <option key={w.id} value={w.id}>{w.name} — {w.department}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Priority</label>
                  <div className="grid grid-cols-4 gap-2">
                    {(['info', 'warning', 'urgent', 'success'] as const).map(t => (
                      <button key={t} type="button" onClick={() => setCustomNotifType(t)}
                        className={`py-2 rounded-lg text-xs font-medium capitalize transition-all border ${
                          customNotifType === t
                            ? t === 'urgent' ? 'bg-destructive/20 border-destructive text-destructive'
                              : t === 'warning' ? 'bg-yellow-500/20 border-yellow-500 text-yellow-600'
                              : t === 'success' ? 'bg-accent/20 border-accent text-accent'
                              : 'bg-primary/20 border-primary text-primary'
                            : 'bg-secondary border-border text-muted-foreground hover:border-primary/30'
                        }`}>
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Message</label>
                  <textarea
                    value={customNotifMsg}
                    onChange={e => setCustomNotifMsg(e.target.value)}
                    placeholder="Type your notification message here..."
                    rows={3}
                    className="w-full rounded-lg bg-secondary px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-accent resize-none"
                  />
                </div>
                <Button
                  className="w-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold"
                  disabled={!customNotifMsg.trim()}
                  onClick={() => {
                    const targetName = customNotifTarget === 'all'
                      ? 'All Workers'
                      : workerData.find(w => w.id === customNotifTarget)?.name || 'Worker';
                    const newNotif = {
                      id: `n${Date.now()}`,
                      message: `[To: ${targetName}] ${customNotifMsg}`,
                      type: customNotifType,
                      time: 'Just now',
                      read: false,
                    };
                    setNotifications(prev => [newNotif, ...prev]);
                    toast.success(`Notification sent to ${targetName}`);
                    setCustomNotifMsg('');
                  }}
                >
                  <Send className="w-4 h-4 mr-2" /> Send Notification
                </Button>
              </div>
            </div>

            {/* Existing Notifications */}
            <div>
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-semibold">All Notifications</h3>
                <Button size="sm" variant="outline" onClick={() => toast.success('All notifications sent to officers')}>
                  <Send className="w-3 h-3 mr-1" /> Notify All Officers
                </Button>
              </div>
              {notifications.map(n => (
                <div key={n.id} className={`glass-card p-4 flex items-start gap-3 mb-3 ${!n.read ? 'border-l-4 border-l-accent' : ''}`}>
                  <div className={`w-2 h-2 rounded-full mt-2 shrink-0 ${n.type === 'urgent' ? 'bg-destructive' : n.type === 'warning' ? 'bg-yellow-500' : n.type === 'success' ? 'bg-accent' : 'bg-primary'}`} />
                  <div className="flex-1">
                    <p className="text-sm">{n.message}</p>
                    <p className="text-xs text-muted-foreground mt-1">{n.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

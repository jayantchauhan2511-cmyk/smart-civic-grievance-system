import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, Plus, Search, ThumbsUp, Filter, ArrowLeft, Brain, Star, Send, Image } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useApp } from '@/context/AppContext';
import { CATEGORIES, LOCATIONS, detectCategory, findSimilarComplaints, type Complaint, type Category } from '@/data/mockData';
import { toast } from 'sonner';
import Navbar from '@/components/Navbar';
import Chatbot from '@/components/Chatbot';

export default function CitizenDashboard() {
  const { user, complaints, setComplaints } = useApp();
  const navigate = useNavigate();
  const [view, setView] = useState<'list' | 'new' | 'detail'>('list');
  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [filterCat, setFilterCat] = useState('All');

  // New complaint form
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [category, setCategory] = useState<Category>('Roads');
  const [location, setLocation] = useState(LOCATIONS[0]);
  const [aiCategory, setAiCategory] = useState<Category | null>(null);
  const [similarComplaints, setSimilarComplaints] = useState<Complaint[]>([]);
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState('');

  const myComplaints = complaints.filter(c => c.citizenId === (user?.id || 'c1'));

  const filtered = myComplaints.filter(c => {
    if (filterStatus !== 'All' && c.status !== filterStatus) return false;
    if (filterCat !== 'All' && c.category !== filterCat) return false;
    if (search && !c.title.toLowerCase().includes(search.toLowerCase()) && !c.id.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const handleDescChange = (val: string) => {
    setDesc(val);
    const detected = detectCategory(val);
    if (detected) {
      setAiCategory(detected);
      setCategory(detected);
    }
  };

  const handleLocationChange = (loc: string) => {
    setLocation(loc);
    const similar = findSimilarComplaints(category, loc, complaints);
    setSimilarComplaints(similar.filter(c => c.citizenId !== (user?.id || 'c1')).slice(0, 3));
  };

  const handleVote = (id: string) => {
    setComplaints(prev => prev.map(c =>
      c.id === id && !c.votedBy.includes(user?.id || 'c1')
        ? { ...c, votes: c.votes + 1, votedBy: [...c.votedBy, user?.id || 'c1'] }
        : c
    ));
    toast.success('Vote recorded!');
  };

  const handleAdoptComplaint = (complaint: Complaint) => {
    if (!complaint.votedBy.includes(user?.id || 'c1')) {
      handleVote(complaint.id);
    }
    toast.success(`Linked to complaint ${complaint.id}`);
    setView('list');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newComplaint: Complaint = {
      id: `CMP-${String(complaints.length + 1).padStart(3, '0')}`,
      title, description: desc, category, location,
      status: 'Pending', priority: 'Medium', votes: 1,
      citizenId: user?.id || 'c1', citizenName: user?.name || 'Citizen',
      assignedWorker: 'Pending Assignment', assignedWorkerId: '',
      department: category, createdAt: new Date().toISOString().split('T')[0],
      deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      progressNotes: [], votedBy: [user?.id || 'c1'],
    };
    setComplaints(prev => [newComplaint, ...prev]);
    toast.success('Complaint Submitted Successfully!');
    setTitle(''); setDesc(''); setView('list');
  };

  const handleFeedback = (complaintId: string) => {
    setComplaints(prev => prev.map(c =>
      c.id === complaintId ? { ...c, rating, feedback } : c
    ));
    toast.success('Feedback submitted!');
    setRating(0); setFeedback(''); setSelectedComplaint(null); setView('list');
  };

  const statusColor = (s: string) => s === 'Resolved' ? 'status-resolved' : s === 'In Progress' ? 'status-progress' : 'status-pending';

  if (!user) { navigate('/login'); return null; }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-20 pb-10">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
            <div>
              <h1 className="font-display text-2xl md:text-3xl font-bold">Citizen Dashboard</h1>
              <p className="text-muted-foreground text-sm">Welcome, {user.name}</p>
            </div>
            {view === 'list' && (
              <Button onClick={() => { setView('new'); setSimilarComplaints([]); setAiCategory(null); }}
                className="bg-accent text-accent-foreground hover:bg-accent/90">
                <Plus className="w-4 h-4 mr-2" /> New Complaint
              </Button>
            )}
            {view !== 'list' && (
              <Button variant="outline" onClick={() => { setView('list'); setSelectedComplaint(null); }}>
                <ArrowLeft className="w-4 h-4 mr-2" /> Back
              </Button>
            )}
          </div>

          {/* Stats */}
          {view === 'list' && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {[
                { label: 'Total', value: myComplaints.length, color: 'bg-primary text-primary-foreground' },
                { label: 'Pending', value: myComplaints.filter(c => c.status === 'Pending').length, color: 'bg-destructive/10 text-destructive' },
                { label: 'In Progress', value: myComplaints.filter(c => c.status === 'In Progress').length, color: 'bg-yellow-500/10 text-yellow-600' },
                { label: 'Resolved', value: myComplaints.filter(c => c.status === 'Resolved').length, color: 'bg-accent/10 text-accent' },
              ].map((s, i) => (
                <div key={i} className="glass-card p-4">
                  <p className="text-2xl font-display font-bold">{s.value}</p>
                  <p className="text-muted-foreground text-sm">{s.label}</p>
                </div>
              ))}
            </div>
          )}

          {/* List View */}
          {view === 'list' && (
            <>
              <div className="flex flex-col sm:flex-row gap-3 mb-6">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search complaints..."
                    className="w-full pl-9 pr-4 py-2.5 rounded-lg bg-secondary text-sm outline-none focus:ring-2 focus:ring-accent" />
                </div>
                <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)}
                  className="rounded-lg bg-secondary px-4 py-2.5 text-sm outline-none">
                  <option>All</option><option>Pending</option><option>In Progress</option><option>Resolved</option>
                </select>
                <select value={filterCat} onChange={e => setFilterCat(e.target.value)}
                  className="rounded-lg bg-secondary px-4 py-2.5 text-sm outline-none">
                  <option>All</option>{CATEGORIES.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>

              <div className="space-y-3">
                {filtered.map(c => (
                  <div key={c.id} className="glass-card p-4 hover-lift cursor-pointer" onClick={() => { setSelectedComplaint(c); setView('detail'); }}>
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-mono text-muted-foreground">{c.id}</span>
                          <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${statusColor(c.status)}`}>{c.status}</span>
                          <span className="text-xs px-2 py-0.5 rounded-full bg-secondary">{c.priority}</span>
                        </div>
                        <h3 className="font-semibold">{c.title}</h3>
                        <p className="text-sm text-muted-foreground">{c.location} • {c.category}</p>
                      </div>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <ThumbsUp className="w-3.5 h-3.5" /> {c.votes}
                      </div>
                    </div>
                  </div>
                ))}
                {filtered.length === 0 && (
                  <div className="text-center py-12 text-muted-foreground">
                    <FileText className="w-12 h-12 mx-auto mb-3 opacity-40" />
                    <p>No complaints found</p>
                  </div>
                )}
              </div>
            </>
          )}

          {/* Detail View */}
          {view === 'detail' && selectedComplaint && (
            <div className="max-w-2xl mx-auto glass-card-elevated p-6 animate-fade-in">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <span className="text-xs font-mono text-muted-foreground">{selectedComplaint.id}</span>
                  <h2 className="font-display text-xl font-bold mt-1">{selectedComplaint.title}</h2>
                </div>
                <span className={`text-xs px-3 py-1 rounded-full border font-medium ${statusColor(selectedComplaint.status)}`}>
                  {selectedComplaint.status}
                </span>
              </div>
              <p className="text-sm text-muted-foreground mb-4">{selectedComplaint.description}</p>

              <div className="grid grid-cols-2 gap-3 text-sm mb-6">
                <div><span className="text-muted-foreground">Category:</span> <span className="font-medium ml-1">{selectedComplaint.category}</span></div>
                <div><span className="text-muted-foreground">Location:</span> <span className="font-medium ml-1">{selectedComplaint.location}</span></div>
                <div><span className="text-muted-foreground">Worker:</span> <span className="font-medium ml-1">{selectedComplaint.assignedWorker}</span></div>
                <div><span className="text-muted-foreground">Priority:</span> <span className="font-medium ml-1">{selectedComplaint.priority}</span></div>
                <div><span className="text-muted-foreground">Created:</span> <span className="font-medium ml-1">{selectedComplaint.createdAt}</span></div>
                <div><span className="text-muted-foreground">Deadline:</span> <span className="font-medium ml-1">{selectedComplaint.deadline}</span></div>
              </div>

              {/* Progress Timeline */}
              {selectedComplaint.progressNotes.length > 0 && (
                <div className="mb-6">
                  <h4 className="font-semibold text-sm mb-3">Progress Updates</h4>
                  <div className="space-y-3">
                    {selectedComplaint.progressNotes.map((n, i) => (
                      <div key={i} className="flex gap-3">
                        <div className="flex flex-col items-center">
                          <div className="w-2 h-2 rounded-full bg-accent mt-2" />
                          {i < selectedComplaint.progressNotes.length - 1 && <div className="w-0.5 flex-1 bg-border" />}
                        </div>
                        <div className="pb-3">
                          <p className="text-sm font-medium">{n.note}</p>
                          <p className="text-xs text-muted-foreground">{n.date} • {n.by}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Feedback for resolved */}
              {selectedComplaint.status === 'Resolved' && !selectedComplaint.rating && (
                <div className="border-t border-border pt-4">
                  <h4 className="font-semibold text-sm mb-3">Rate this resolution</h4>
                  <div className="flex gap-1 mb-3">
                    {[1, 2, 3, 4, 5].map(s => (
                      <button key={s} onClick={() => setRating(s)}>
                        <Star className={`w-6 h-6 ${s <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground'}`} />
                      </button>
                    ))}
                  </div>
                  <textarea value={feedback} onChange={e => setFeedback(e.target.value)}
                    placeholder="Your feedback..." className="w-full rounded-lg bg-secondary p-3 text-sm outline-none focus:ring-2 focus:ring-accent mb-3" rows={3} />
                  <Button onClick={() => handleFeedback(selectedComplaint.id)} className="bg-accent text-accent-foreground hover:bg-accent/90" size="sm">
                    <Send className="w-3.5 h-3.5 mr-2" /> Submit Feedback
                  </Button>
                </div>
              )}
              {selectedComplaint.rating && (
                <div className="border-t border-border pt-4">
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map(s => (
                      <Star key={s} className={`w-5 h-5 ${s <= (selectedComplaint.rating || 0) ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground'}`} />
                    ))}
                  </div>
                  {selectedComplaint.feedback && <p className="text-sm text-muted-foreground mt-2">"{selectedComplaint.feedback}"</p>}
                </div>
              )}
            </div>
          )}

          {/* New Complaint */}
          {view === 'new' && (
            <div className="max-w-2xl mx-auto">
              <form onSubmit={handleSubmit} className="glass-card-elevated p-6 animate-fade-in space-y-4">
                <h2 className="font-display text-xl font-bold mb-2">Submit New Complaint</h2>

                <div>
                  <label className="text-sm font-medium mb-1 block">Title</label>
                  <input value={title} onChange={e => setTitle(e.target.value)} required
                    placeholder="Brief title of the issue" className="w-full rounded-lg bg-secondary px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-accent" />
                </div>

                <div>
                  <label className="text-sm font-medium mb-1 block">Description</label>
                  <textarea value={desc} onChange={e => handleDescChange(e.target.value)} required rows={4}
                    placeholder="Describe the issue in detail..." className="w-full rounded-lg bg-secondary px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-accent" />
                  {aiCategory && (
                    <div className="flex items-center gap-2 mt-2 text-sm text-accent">
                      <Brain className="w-4 h-4" />
                      <span>AI suggests category: <strong>{aiCategory}</strong></span>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-1 block">Category</label>
                    <select value={category} onChange={e => setCategory(e.target.value as Category)}
                      className="w-full rounded-lg bg-secondary px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-accent">
                      {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1 block">Location</label>
                    <select value={location} onChange={e => handleLocationChange(e.target.value)}
                      className="w-full rounded-lg bg-secondary px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-accent">
                      {LOCATIONS.map(l => <option key={l}>{l}</option>)}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium mb-1 block">Attach Image (Preview)</label>
                  <div className="border-2 border-dashed border-border rounded-lg p-8 text-center cursor-pointer hover:border-accent/50 transition-colors">
                    <Image className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">Click to upload (UI preview only)</p>
                  </div>
                </div>

                {/* Similar Complaints */}
                {similarComplaints.length > 0 && (
                  <div className="bg-secondary/50 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <Brain className="w-4 h-4 text-accent" />
                      <h4 className="font-semibold text-sm">Similar complaints found — you can vote instead:</h4>
                    </div>
                    <div className="space-y-2">
                      {similarComplaints.map(sc => (
                        <div key={sc.id} className="flex items-center justify-between bg-card rounded-lg p-3">
                          <div>
                            <p className="text-sm font-medium">{sc.id}: {sc.title}</p>
                            <p className="text-xs text-muted-foreground">{sc.location} • {sc.votes} votes</p>
                          </div>
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline" onClick={() => handleVote(sc.id)}>
                              <ThumbsUp className="w-3 h-3 mr-1" /> Vote
                            </Button>
                            <Button size="sm" className="bg-accent text-accent-foreground hover:bg-accent/90" onClick={() => handleAdoptComplaint(sc)}>
                              Adopt
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <Button type="submit" className="w-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold">
                  Submit Complaint
                </Button>
              </form>
            </div>
          )}
        </div>
      </div>
      <Chatbot />
    </div>
  );
}

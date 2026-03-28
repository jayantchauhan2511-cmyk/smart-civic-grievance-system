import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Search, ArrowRight, Brain, MapPin, BarChart3, Users, MessageSquare, Activity,
  CheckCircle2, Clock, UserCheck, Cog, Shield, Zap, Eye, TrendingUp,
  ChevronRight, Star, ThumbsUp
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Chatbot from '@/components/Chatbot';
import { complaints } from '@/data/mockData';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

export default function Index() {
  const [trackId, setTrackId] = useState('');
  const [trackResult, setTrackResult] = useState<typeof complaints[0] | null>(null);
  const [trackError, setTrackError] = useState('');
  const navigate = useNavigate();

  const totalResolved = complaints.filter(c => c.status === 'Resolved').length;
  const totalActive = complaints.filter(c => c.status !== 'Resolved').length;
  const resolutionRate = Math.round((totalResolved / complaints.length) * 100);

  const handleTrack = () => {
    const found = complaints.find(c => c.id.toLowerCase() === trackId.trim().toLowerCase());
    if (found) { setTrackResult(found); setTrackError(''); }
    else { setTrackResult(null); setTrackError('Complaint not found. Try CMP-001 to CMP-010.'); }
  };

  const features = [
    { icon: Brain, title: 'AI Complaint Categorization', desc: 'Automatically categorize complaints using smart keyword detection' },
    { icon: Activity, title: 'Real-Time Tracking', desc: 'Track complaint status from submission to resolution' },
    { icon: UserCheck, title: 'Worker Assignment', desc: 'AI-based workload balancing and smart assignment' },
    { icon: BarChart3, title: 'Performance Analytics', desc: 'Data-driven insights for governance improvement' },
    { icon: MessageSquare, title: 'Citizen Feedback', desc: 'Rate and review resolution quality' },
    { icon: MapPin, title: 'Location-Based Tracking', desc: 'Map-based issue identification and clustering' },
  ];

  const steps = [
    { icon: CheckCircle2, title: 'Complaint Registered', desc: 'Citizen submits complaint with details' },
    { icon: Brain, title: 'AI Categorization', desc: 'Smart system categorizes and prioritizes' },
    { icon: UserCheck, title: 'Assigned to Worker', desc: 'Auto-assigned based on workload' },
    { icon: Clock, title: 'Work in Progress', desc: 'Real-time updates from field workers' },
    { icon: Star, title: 'Issue Resolved', desc: 'Citizen rates the resolution' },
  ];

  const roles = [
    { icon: Users, title: 'Citizens', desc: 'Register & track complaints, vote on issues, provide feedback', color: 'bg-accent' },
    { icon: Cog, title: 'Workers', desc: 'Manage assigned tasks, update progress, upload proof', color: 'bg-gov-blue' },
    { icon: Shield, title: 'Admins / Politicians', desc: 'Monitor analytics, manage workers, ensure accountability', color: 'bg-primary' },
  ];

  const whyChoose = [
    { icon: Eye, title: 'Transparency', desc: 'Every step tracked and visible to citizens' },
    { icon: Shield, title: 'Accountability', desc: 'Worker performance monitored and rated' },
    { icon: Zap, title: 'Faster Resolution', desc: 'AI-powered prioritization reduces resolution time' },
    { icon: TrendingUp, title: 'Data-Driven Governance', desc: 'Analytics help identify and prevent issues' },
  ];

  const statusColor = (s: string) => s === 'Resolved' ? 'status-resolved' : s === 'In Progress' ? 'status-progress' : 'status-pending';

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="gradient-hero relative overflow-hidden pt-32 pb-20 lg:pt-40 lg:pb-28">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-accent rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-10 right-20 w-96 h-96 bg-gov-blue-light rounded-full blur-3xl animate-float" style={{ animationDelay: '1.5s' }} />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
              className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6">
              Connecting Citizens with{' '}
              <span className="text-accent">Governance</span> in Real-Time
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.5 }}
              className="text-primary-foreground/80 text-lg md:text-xl mb-8 max-w-2xl mx-auto">
              AI-powered platform for complaint tracking and governance transparency. Register, track, and resolve civic issues efficiently.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/signup">
                <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold px-8">
                  Get Started <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link to="/login">
                <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                  Login
                </Button>
              </Link>
            </motion.div>
          </div>

          {/* Stats */}
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
            className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
            {[
              { label: 'Complaints Resolved', value: '2,847' },
              { label: 'Active Cases', value: `${totalActive}` },
              { label: 'Resolution Rate', value: `${resolutionRate}%` },
            ].map((s, i) => (
              <div key={i} className="bg-primary-foreground/10 backdrop-blur-lg rounded-xl p-4 text-center border border-primary-foreground/10">
                <p className="text-2xl md:text-3xl font-display font-bold text-accent">{s.value}</p>
                <p className="text-primary-foreground/70 text-sm mt-1">{s.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Track Complaint */}
      <section className="py-12 bg-secondary/50">
        <div className="container mx-auto px-4">
          <div className="max-w-xl mx-auto glass-card-elevated p-6">
            <h3 className="font-display font-semibold text-lg mb-4 text-center">🔍 Track Your Complaint</h3>
            <div className="flex gap-2">
              <input
                value={trackId} onChange={e => setTrackId(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleTrack()}
                placeholder="Enter Complaint ID (e.g. CMP-001)"
                className="flex-1 rounded-lg bg-secondary px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-accent"
              />
              <Button onClick={handleTrack} className="bg-accent text-accent-foreground hover:bg-accent/90">
                <Search className="w-4 h-4 mr-2" /> Track
              </Button>
            </div>
            {trackError && <p className="text-destructive text-sm mt-3">{trackError}</p>}
            {trackResult && (
              <div className="mt-4 p-4 rounded-lg bg-secondary/80 space-y-2 animate-fade-in">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-semibold text-sm">{trackResult.id}: {trackResult.title}</p>
                    <p className="text-muted-foreground text-xs">{trackResult.location} • {trackResult.category}</p>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full border font-medium ${statusColor(trackResult.status)}`}>{trackResult.status}</span>
                </div>
                <p className="text-xs text-muted-foreground">Assigned: {trackResult.assignedWorker}</p>
                <div className="w-full bg-border rounded-full h-2 mt-2">
                  <div className={`h-2 rounded-full transition-all ${trackResult.status === 'Resolved' ? 'w-full bg-accent' : trackResult.status === 'In Progress' ? 'w-3/5 bg-yellow-500' : 'w-1/5 bg-destructive'}`} />
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">Powerful Features</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">Everything you need for efficient civic issue management</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.div key={i} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
                className="glass-card p-6 hover-lift group cursor-default">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                  <f.icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-display font-semibold text-lg mb-2">{f.title}</h3>
                <p className="text-muted-foreground text-sm">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="about" className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-muted-foreground">From complaint to resolution in simple steps</p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {steps.map((s, i) => (
                <motion.div key={i} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
                  className="flex flex-col items-center text-center relative">
                  <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mb-3 relative">
                    <s.icon className="w-7 h-7 text-accent" />
                    <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-accent text-accent-foreground text-xs font-bold flex items-center justify-center">{i + 1}</span>
                  </div>
                  <h4 className="font-display font-semibold text-sm mb-1">{s.title}</h4>
                  <p className="text-muted-foreground text-xs">{s.desc}</p>
                  {i < 4 && <ChevronRight className="hidden md:block absolute right-0 top-6 text-muted-foreground/40 -mr-4 w-5 h-5" />}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* User Roles */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">Built for Everyone</h2>
            <p className="text-muted-foreground">Tailored experiences for every stakeholder</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {roles.map((r, i) => (
              <motion.div key={i} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
                className="glass-card-elevated p-8 text-center hover-lift">
                <div className={`w-16 h-16 rounded-2xl ${r.color} flex items-center justify-center mx-auto mb-4`}>
                  <r.icon className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="font-display font-bold text-xl mb-2">{r.title}</h3>
                <p className="text-muted-foreground text-sm">{r.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Live Tracking Preview */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">Live Tracking Preview</h2>
            <p className="text-muted-foreground">See how complaint tracking looks in action</p>
          </div>
          <div className="max-w-lg mx-auto glass-card-elevated p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="font-display font-semibold">CMP-001</p>
                <p className="text-sm text-muted-foreground">Large Pothole on Main Road</p>
              </div>
              <span className="text-xs px-3 py-1 rounded-full border font-medium status-progress">In Progress</span>
            </div>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between"><span className="text-muted-foreground">Assigned Worker</span><span className="font-medium">Rajesh Kumar</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Department</span><span className="font-medium">Roads</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Priority</span><span className="font-medium text-destructive">High</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Votes</span><span className="font-medium flex items-center gap-1"><ThumbsUp className="w-3 h-3" /> 24</span></div>
            </div>
            <div className="mt-4">
              <div className="flex justify-between text-xs mb-1"><span>Progress</span><span>60%</span></div>
              <div className="w-full bg-border rounded-full h-2.5">
                <div className="h-2.5 rounded-full bg-yellow-500 w-3/5 transition-all" />
              </div>
            </div>
            <div className="mt-4 space-y-2">
              <p className="text-xs font-semibold text-muted-foreground">Timeline:</p>
              {[
                { date: 'Mar 15', note: 'Complaint registered by citizen' },
                { date: 'Mar 16', note: 'Inspection completed' },
                { date: 'Mar 18', note: 'Material ordered for repair' },
              ].map((t, i) => (
                <div key={i} className="flex gap-3 items-start">
                  <div className="flex flex-col items-center">
                    <div className="w-2 h-2 rounded-full bg-accent mt-1.5" />
                    {i < 2 && <div className="w-0.5 h-6 bg-border" />}
                  </div>
                  <div>
                    <p className="text-xs font-medium">{t.note}</p>
                    <p className="text-xs text-muted-foreground">{t.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">Why Choose Us</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {whyChoose.map((w, i) => (
              <motion.div key={i} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
                className="text-center p-6 glass-card hover-lift">
                <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto mb-4">
                  <w.icon className="w-7 h-7 text-accent" />
                </div>
                <h3 className="font-display font-semibold mb-2">{w.title}</h3>
                <p className="text-muted-foreground text-sm">{w.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <Chatbot />
    </div>
  );
}

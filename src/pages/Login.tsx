import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useApp } from '@/context/AppContext';
import type { UserRole } from '@/data/mockData';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>('citizen');
  const [showPw, setShowPw] = useState(false);
  const { setUser } = useApp();
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const users: Record<UserRole, { id: string; name: string; email: string }> = {
      citizen: { id: 'c1', name: 'Rahul Mehta', email: 'rahul@citizen.com' },
      worker: { id: 'w1', name: 'Rajesh Kumar', email: 'rajesh@gov.in' },
      admin: { id: 'a1', name: 'Admin User', email: 'admin@gov.in' },
    };
    const u = users[role];
    setUser({ ...u, role });
    navigate(role === 'admin' ? '/admin' : role === 'worker' ? '/worker' : '/citizen');
  };

  return (
    <div className="min-h-screen gradient-hero flex items-center justify-center p-4">
      <div className="w-full max-w-md glass-card-elevated p-8 animate-scale-in">
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center mx-auto mb-4">
            <span className="text-accent-foreground font-bold">PS</span>
          </div>
          <h1 className="font-display text-2xl font-bold">Welcome Back</h1>
          <p className="text-muted-foreground text-sm mt-1">Login to Public Services CRM</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-1 block">Role</label>
            <div className="grid grid-cols-3 gap-2">
              {(['citizen', 'worker', 'admin'] as UserRole[]).map(r => (
                <button key={r} type="button" onClick={() => setRole(r)}
                  className={`py-2 rounded-lg text-sm font-medium transition-all ${role === r ? 'bg-accent text-accent-foreground' : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'}`}>
                  {r.charAt(0).toUpperCase() + r.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-sm font-medium mb-1 block">Email</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)}
              placeholder="you@example.com" className="w-full rounded-lg bg-secondary px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-accent" />
          </div>

          <div>
            <label className="text-sm font-medium mb-1 block">Password</label>
            <div className="relative">
              <input type={showPw ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)}
                placeholder="••••••••" className="w-full rounded-lg bg-secondary px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-accent pr-10" />
              <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <Button type="submit" className="w-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold">
            Login as {role.charAt(0).toUpperCase() + role.slice(1)}
          </Button>
        </form>

        <p className="text-center text-sm text-muted-foreground mt-6">
          Don't have an account?{' '}
          <Link to="/signup" className="text-accent font-medium hover:underline">Sign Up</Link>
        </p>
        <Link to="/" className="block text-center text-xs text-muted-foreground mt-3 hover:text-foreground">← Back to Home</Link>
      </div>
    </div>
  );
}

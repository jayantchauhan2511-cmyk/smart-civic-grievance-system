import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useApp } from '@/context/AppContext';
import type { UserRole } from '@/data/mockData';

export default function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>('citizen');
  const { setUser } = useApp();
  const navigate = useNavigate();

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    setUser({ id: 'u-new', name: name || 'New User', email, role });
    navigate(role === 'admin' ? '/admin' : role === 'worker' ? '/worker' : '/citizen');
  };

  return (
    <div className="min-h-screen gradient-hero flex items-center justify-center p-4">
      <div className="w-full max-w-md glass-card-elevated p-8 animate-scale-in">
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center mx-auto mb-4">
            <span className="text-accent-foreground font-bold">PS</span>
          </div>
          <h1 className="font-display text-2xl font-bold">Create Account</h1>
          <p className="text-muted-foreground text-sm mt-1">Join Public Services CRM</p>
        </div>

        <form onSubmit={handleSignup} className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-1 block">I am a</label>
            <div className="grid grid-cols-2 gap-2">
              {(['citizen', 'admin'] as UserRole[]).map(r => (
                <button key={r} type="button" onClick={() => setRole(r)}
                  className={`py-2 rounded-lg text-sm font-medium transition-all ${role === r ? 'bg-accent text-accent-foreground' : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'}`}>
                  {r.charAt(0).toUpperCase() + r.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-sm font-medium mb-1 block">Full Name</label>
            <input type="text" value={name} onChange={e => setName(e.target.value)}
              placeholder="John Doe" className="w-full rounded-lg bg-secondary px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-accent" />
          </div>

          <div>
            <label className="text-sm font-medium mb-1 block">Email</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)}
              placeholder="you@example.com" className="w-full rounded-lg bg-secondary px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-accent" />
          </div>

          <div>
            <label className="text-sm font-medium mb-1 block">Password</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)}
              placeholder="••••••••" className="w-full rounded-lg bg-secondary px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-accent" />
          </div>

          <Button type="submit" className="w-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold">
            Sign Up as {role.charAt(0).toUpperCase() + role.slice(1)}
          </Button>
        </form>

        <p className="text-center text-sm text-muted-foreground mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-accent font-medium hover:underline">Login</Link>
        </p>
        <Link to="/" className="block text-center text-xs text-muted-foreground mt-3 hover:text-foreground">← Back to Home</Link>
      </div>
    </div>
  );
}

import { Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer id="contact" className="gradient-hero text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
                <span className="text-accent-foreground font-bold text-sm">PS</span>
              </div>
              <span className="font-display font-bold text-lg">Public Services CRM</span>
            </div>
            <p className="text-sm opacity-80">AI-powered platform connecting citizens with governance for transparency and accountability.</p>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-4">Quick Links</h4>
            <div className="space-y-2 text-sm opacity-80">
              <Link to="/" className="block hover:opacity-100 transition-opacity">Home</Link>
              <Link to="/#features" className="block hover:opacity-100 transition-opacity">Features</Link>
              <Link to="/login" className="block hover:opacity-100 transition-opacity">Login</Link>
              <Link to="/signup" className="block hover:opacity-100 transition-opacity">Sign Up</Link>
            </div>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-4">Legal</h4>
            <div className="space-y-2 text-sm opacity-80">
              <a href="#" className="block hover:opacity-100">Privacy Policy</a>
              <a href="#" className="block hover:opacity-100">Terms & Conditions</a>
              <a href="#" className="block hover:opacity-100">Cookie Policy</a>
            </div>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-4">Contact</h4>
            <div className="space-y-3 text-sm opacity-80">
              <div className="flex items-center gap-2"><Mail className="w-4 h-4" /> support@publicservicescrm.gov.in</div>
              <div className="flex items-center gap-2"><Phone className="w-4 h-4" /> 1800-XXX-XXXX</div>
              <div className="flex items-center gap-2"><MapPin className="w-4 h-4" /> New Delhi, India</div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-12 pt-8 text-center text-sm opacity-60">
          © 2025 Public Services CRM. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

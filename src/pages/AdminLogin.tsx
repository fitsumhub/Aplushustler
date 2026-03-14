import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Eye, EyeOff, Shield, Lock, AlertTriangle } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { toast } from "sonner";

export default function AdminLogin() {
  const [password, setPassword] = useState("");
  const [pin, setPin] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const result = await login(password, pin);

    if (result.success) {
      toast.success("Welcome back, Admin!");
      navigate("/admin");
    } else {
      setError(result.error || "Invalid credentials. Please try again.");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#050810] relative overflow-hidden flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-grid opacity-10" />
      <div className="scanner-line opacity-20" />
      
      {/* Background Blobs */}
      <div className="absolute top-1/4 -left-20 w-80 h-80 bg-primary/20 rounded-full blur-[100px] animate-blob" />
      <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-cyan-500/10 rounded-full blur-[100px] animate-blob [animation-delay:4s]" />
      
      <div className="w-full max-w-md relative z-10">
        {/* Logo */}
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-4 mb-6 relative">
            <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full" />
            <img src="/logo.png" alt="A Plus Hustler" className="h-20 w-20 rounded-full object-contain shadow-2xl border-2 border-primary/40 relative z-10" />
          </div>
          <h1 className="font-display text-4xl font-black text-white text-glow mb-2">ACCESS CONTROL</h1>
          <p className="text-primary/60 text-xs font-bold tracking-[0.3em] uppercase">Security Level: Maximum</p>
        </div>

        <div className="glass-card rounded-[2.5rem] p-10 border-white/5 shadow-3xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4">
            <div className="cyber-badge">
              <Shield className="h-3 w-3" /> SECURE
            </div>
          </div>

          <div className="flex items-center gap-3 text-white/50 mb-8 border-b border-white/5 pb-6">
            <Lock className="h-4 w-4" />
            <span className="text-xs font-black tracking-widest uppercase">Admin Terminal</span>
          </div>

          {error && (
            <div className="flex items-start gap-3 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl mb-6 text-sm text-red-400">
              <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
              <span className="font-medium">{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="text-sm font-medium mb-1.5 block">Admin Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="Enter password"
                  className="w-full pl-10 pr-10 py-2.5 border rounded-lg bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div>
              <label className="text-sm font-medium mb-1.5 block">Admin PIN</label>
              <input
                id="admin-pin"
                type="password"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                required
                placeholder="Enter PIN"
                inputMode="numeric"
                pattern="[0-9]*"
                maxLength={12}
                className="w-full px-4 py-2.5 border rounded-lg bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 tracking-widest"
              />
            </div>

            <button
              id="admin-login-btn"
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-primary text-white rounded-2xl font-black text-xs tracking-[0.2em] flex items-center justify-center gap-3 transition-all hover:scale-[1.02] active:scale-95 disabled:opacity-60 shadow-2xl shadow-primary/30 uppercase shimmer-primary"
            >
              {loading ? (
                <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <><Shield className="h-4 w-4" /> AUTHORIZE ACCESS</>
              )}
            </button>
          </form>
        </div>

        <div className="text-center mt-6">
          <Link to="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            ← Back to Website
          </Link>
        </div>
      </div>
    </div>
  );
}

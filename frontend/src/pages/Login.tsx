import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { FileText, Lock, Mail, AlertCircle } from "lucide-react";
import { toast } from "sonner";

export function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Validation
    if (!email || !password) {
      setError("Please fill in all fields");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    setIsLoading(true);

    // Simulate login API call
    setTimeout(() => {
      try {
        // Store login info in localStorage
        localStorage.setItem("user", JSON.stringify({
          email,
          loginTime: new Date().toISOString(),
        }));

        toast.success("Login successful!");
        navigate("/dashboard");
      } catch {
        setError("Login failed. Please try again.");
        toast.error("Login failed");
      } finally {
        setIsLoading(false);
      }
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#EACFA5] via-white to-[#E6BB96] flex items-center justify-center p-4">
      {/* Animated background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#7B9579]/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-[#BE9A98]/10 rounded-full blur-3xl"></div>
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* Logo and Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-[#7B9579] to-[#BE9A98] rounded-2xl flex items-center justify-center shadow-lg">
              <FileText className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">NGO Transparency</h1>
          <p className="text-slate-600">Admin Portal Login</p>
        </div>

        {/* Login Card */}
        <Card className="rounded-2xl border-[#BE9A98]/30 shadow-xl backdrop-blur-sm bg-white/95">
          <CardHeader className="space-y-2">
            <CardTitle className="text-2xl text-slate-900">Welcome Back</CardTitle>
            <p className="text-sm text-slate-600">Sign in to access the blockchain dashboard</p>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleLogin} className="space-y-6">
              {/* Error Alert */}
              {error && (
                <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-red-800">{error}</p>
                </div>
              )}

              {/* Email Field */}
              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-medium text-slate-700 flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#7B9579]" />
                  Email Address
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="admin@ngo.org"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isLoading}
                  className="rounded-xl border-slate-300 focus:border-[#7B9579] focus:ring-[#7B9579] transition-all"
                />
              </div>

              {/* Password Field */}
              <div className="space-y-2">
                <Label htmlFor="password" className="text-sm font-medium text-slate-700 flex items-center gap-2">
                  <Lock className="w-4 h-4 text-[#7B9579]" />
                  Password
                </Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={isLoading}
                  className="rounded-xl border-slate-300 focus:border-[#7B9579] focus:ring-[#7B9579] transition-all"
                />
              </div>

              {/* Remember & Forgot */}
              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-[#7B9579]" />
                  <span className="text-slate-600">Remember me</span>
                </label>
                <button type="button" className="text-[#7B9579] hover:text-[#6a8469] font-medium">
                  Forgot password?
                </button>
              </div>

              {/* Login Button */}
              <Button
                type="submit"
                disabled={isLoading}
                className="w-full bg-[#7B9579] hover:bg-[#6a8469] text-white py-6 rounded-xl font-semibold text-base transition-all shadow-lg shadow-[#7B9579]/20 disabled:opacity-70"
              >
                {isLoading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                    Signing in...
                  </>
                ) : (
                  "Sign In"
                )}
              </Button>

              {/* Demo Credentials */}
              <div className="bg-[#7B9579]/5 border border-[#7B9579]/20 rounded-xl p-4">
                <p className="text-xs font-semibold text-[#7B9579] mb-2">Demo Credentials</p>
                <p className="text-xs text-slate-600">Email: <span className="font-mono">demo@ngo.org</span></p>
                <p className="text-xs text-slate-600">Password: <span className="font-mono">demo123</span></p>
              </div>
            </form>

            {/* Footer Links */}
            <div className="mt-6 text-center text-sm text-slate-600 space-y-2 pt-6 border-t border-slate-200">
              <p>
                New to NGO Transparency?
                <button
                  onClick={() => navigate("/")}
                  className="text-[#7B9579] hover:text-[#6a8469] font-semibold ml-1"
                >
                  Visit our website
                </button>
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Security Info */}
        <div className="mt-8 text-center text-xs text-slate-500 space-y-1">
          <p>🔒 Secure connection • Your data is encrypted</p>
          <p>Protected by blockchain technology</p>
        </div>
      </div>
    </div>
  );
}

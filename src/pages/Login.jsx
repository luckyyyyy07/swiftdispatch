
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Truck,
  Eye,
  EyeOff,
  Mail,
  Lock,
  ArrowRight,
  Package,
  ShieldCheck,
} from "lucide-react";

function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      setError("Please enter both email and password.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    localStorage.setItem("swiftUser", JSON.stringify({
      email,
      remember,
    }));

    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-white flex flex-col lg:flex-row">

      <div className="w-full lg:w-1/2 min-h-[240px] lg:min-h-screen bg-blue-700 text-white p-7 sm:p-12 lg:p-16 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-3">
            <div className="bg-white/15 p-3 rounded-xl">
              <Truck size={28} />
            </div>
            <h1 className="text-2xl font-bold">SwiftDispatch</h1>
          </div>

          <div className="mt-12 lg:mt-24">
            <p className="text-blue-200 text-sm font-semibold uppercase tracking-widest">
              Smart Logistics Platform
            </p>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mt-4 max-w-lg">
              Every package has a journey. Track every moment.
            </h2>

            <p className="text-blue-100 mt-5 max-w-md leading-7">
              Experience smarter shipment management with real-time
              visibility and reliable delivery tracking.
            </p>
          </div>
        </div>

        <div className="hidden lg:grid grid-cols-2 gap-4 mt-12">
          <div className="bg-white/10 rounded-2xl p-5">
            <Package size={25} />
            <p className="text-2xl font-bold mt-4">Real-time</p>
            <p className="text-sm text-blue-200">Shipment visibility</p>
          </div>

          <div className="bg-white/10 rounded-2xl p-5">
            <ShieldCheck size={25} />
            <p className="text-2xl font-bold mt-4">Reliable</p>
            <p className="text-sm text-blue-200">Delivery experience</p>
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center px-5 py-12 sm:px-10 lg:px-16">
        <div className="w-full max-w-md">
          <h2 className="text-3xl font-bold text-slate-900">
            Welcome back
          </h2>

          <p className="text-slate-500 mt-2">
            Sign in to your SwiftDispatch account.
          </p>

          <form onSubmit={handleLogin} className="mt-8 space-y-5">
            <div>
              <label className="block text-sm font-semibold mb-2">
                Email address
              </label>

              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={19} />

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full border border-slate-200 rounded-xl pl-12 pr-4 py-3.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                Password
              </label>

              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={19} />

                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full border border-slate-200 rounded-xl pl-12 pr-12 py-3.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
              <label className="flex items-center gap-2 text-slate-600">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="accent-blue-600"
                />
                Remember me
              </label>

              <button
                type="button"
                onClick={() => setError("Demo mode: password recovery is not connected yet.")}
                className="text-blue-600 font-semibold"
              >
                Forgot password?
              </button>
            </div>

            {error && (
              <p className="text-sm text-red-600 bg-red-50 p-3 rounded-lg">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl py-3.5 flex items-center justify-center gap-2 transition-colors"
            >
              Sign In
              <ArrowRight size={19} />
            </button>
          </form>

          <p className="text-center text-xs text-slate-400 mt-8">
            SwiftDispatch Logistics Platform · Demo Version
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
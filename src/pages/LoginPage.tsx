import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth0 } from "@/auth/LocalAuth";
import { toast } from "sonner";
import { UtensilsCrossed, Mail, Lock, User, ArrowRight, Sparkles, ChefHat } from "lucide-react";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:7000";

const LoginPage = () => {
  const navigate = useNavigate();
  const { loginLocally } = useAuth0();
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const BASE_URL = API_BASE_URL || "http://localhost:7000";

  // Instant one-click Demo login helper (Auto-Logins or Auto-Registers on the backend database)
  const handleDemoLogin = async (role: "customer" | "owner") => {
    setLoading(true);
    const demoEmail = role === "customer" ? "customer@zaika.com" : "owner@zaika.com";
    const demoName = role === "customer" ? "Aarav Sharma" : "Chef Rajesh Singh";
    const demoPassword = "password123";

    try {
      // Step 1: Try to login directly on your real localhost:7000 backend
      let response = await fetch(`${BASE_URL}/api/my/user/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: demoEmail, password: demoPassword }),
      });

      // Step 2: If the demo user doesn't exist yet on the backend database, auto-register them
      if (!response.ok) {
        response = await fetch(`${BASE_URL}/api/my/user/register`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: demoEmail,
            password: demoPassword,
            name: demoName,
          }),
        });
      }

      if (!response.ok) {
        throw new Error("Failed to authenticate demo user on backend");
      }

      const data = await response.json();
      
      // Step 3: Set states and save the real token in localStorage
      loginLocally(data.token, data.user);

      toast.success(`Demo ${role} session loaded!`, {
        description: `Logged in as ${data.user.name || demoName}`,
      });
      navigate("/");
    } catch (error) {
      console.error(error);
      toast.error("Failed to connect with localhost:7000 backend");
    } finally {
      setLoading(false);
    }
  };

  // Submit Handler for custom local login or registration
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password || (isRegister && !name)) {
      toast.error("Please fill out all required fields.");
      return;
    }

    setLoading(true);

    try {
      if (isRegister) {
        // Real Backend Register call
        const response = await fetch(`${BASE_URL}/api/my/user/register`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password, name }),
        });

        if (!response.ok) {
          const errData = await response.json();
          throw new Error(errData.message || "Failed to register account");
        }

        const data = await response.json();
        loginLocally(data.token, data.user);
        toast.success("Account created successfully! 🎉");
      } else {
        // Real Backend Login call
        const response = await fetch(`${BASE_URL}/api/my/user/login`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        });

        if (!response.ok) {
          const errData = await response.json();
          throw new Error(errData.message || "Incorrect email or password");
        }

        const data = await response.json();
        loginLocally(data.token, data.user);
        toast.success(`Welcome back, ${data.user.name || email}! 👋`);
      }
      navigate("/");
    } catch (err: any) {
      console.error(err);
      toast.error(err.message || "Authentication failed. Is the server running?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center py-10 px-4 md:px-0">
      
      {/* Dynamic background bubbles */}
      <div className="absolute top-1/4 left-1/4 w-60 h-60 bg-orange-100/40 rounded-full blur-3xl -z-10 animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-red-100/30 rounded-full blur-3xl -z-10 animate-pulse"></div>

      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-gray-100 p-8 flex flex-col gap-6 relative overflow-hidden select-none hover:shadow-orange-500/5 transition-all duration-300">
        
        {/* Brand logo display */}
        <div className="flex flex-col items-center gap-2 text-center mt-2">
          <div className="bg-gradient-to-tr from-orange-500 to-red-600 p-2.5 rounded-2xl text-white shadow-lg animate-bounce">
            <UtensilsCrossed size={26} className="stroke-[2.5]" />
          </div>
          <h2 className="text-3xl font-black tracking-tight text-gray-900 mt-2">
            Zaika<span className="text-orange-500">Express</span>
          </h2>
          <p className="text-sm text-gray-500">
            {isRegister ? "Join us to order delicious Indian delicacies" : "Log in to unlock mouth-watering flavors"}
          </p>
        </div>

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-2">
          
          {/* Display Name Input (Only on registration) */}
          {isRegister && (
            <div className="flex flex-col gap-1">
              <label className="text-xs font-bold text-gray-600 ml-1">Full Name</label>
              <div className="relative">
                <User size={18} className="absolute left-3.5 top-3.5 text-gray-400" />
                <input 
                  type="text"
                  placeholder="Aarav Sharma"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm font-semibold transition-all"
                  required
                />
              </div>
            </div>
          )}

          {/* Email Input */}
          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold text-gray-600 ml-1">Email Address</label>
            <div className="relative">
              <Mail size={18} className="absolute left-3.5 top-3.5 text-gray-400" />
              <input 
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm font-semibold transition-all"
                required
              />
            </div>
          </div>

          {/* Password Input */}
          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold text-gray-600 ml-1">Password</label>
            <div className="relative">
              <Lock size={18} className="absolute left-3.5 top-3.5 text-gray-400" />
              <input 
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm font-semibold transition-all"
                required
              />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-xl font-bold hover:shadow-lg hover:shadow-orange-500/20 active:scale-98 transition-all flex items-center justify-center gap-2 disabled:opacity-50 mt-2 cursor-pointer"
          >
            {loading ? "Authenticating..." : isRegister ? "Create Account" : "Log In"}
            {!loading && <ArrowRight size={16} />}
          </button>
        </form>

        {/* Toggle Login/Register */}
        <div className="text-center text-xs font-bold text-gray-500 mt-2">
          {isRegister ? "Already have an account?" : "New to ZaikaExpress?"}
          <button 
            onClick={() => setIsRegister(!isRegister)}
            className="text-orange-600 ml-1 hover:underline font-black cursor-pointer"
          >
            {isRegister ? "Log In here" : "Sign Up here"}
          </button>
        </div>

        {/* Separator line */}
        <div className="flex items-center gap-3 my-1">
          <div className="flex-1 h-[1px] bg-gray-150"></div>
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Instant Demo Login</span>
          <div className="flex-1 h-[1px] bg-gray-150"></div>
        </div>

        {/* Demo Fast Login Buttons */}
        <div className="grid grid-cols-2 gap-3 shrink-0">
          <button
            onClick={() => handleDemoLogin("customer")}
            disabled={loading}
            className="py-2.5 px-3 border border-orange-200 hover:bg-orange-50 text-orange-600 rounded-xl font-extrabold text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Sparkles size={13} className="fill-orange-600 shrink-0" /> Demo Customer
          </button>
          <button
            onClick={() => handleDemoLogin("owner")}
            disabled={loading}
            className="py-2.5 px-3 border border-red-200 hover:bg-red-50 text-red-600 rounded-xl font-extrabold text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <ChefHat size={14} className="shrink-0" /> Demo Chef/Owner
          </button>
        </div>

      </div>
    </div>
  );
};

export default LoginPage;

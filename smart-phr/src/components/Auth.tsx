import { useState } from "react";
import { motion } from "motion/react";
import { LogIn, UserPlus, HeartPulse, Loader2, ArrowLeft, Languages } from "lucide-react";
import { translations, type Language } from "../translations";

export default function Auth({ 
  onLogin, 
  lang, 
  toggleLang 
}: { 
  onLogin: (user: any) => void, 
  lang: Language, 
  toggleLang: () => void 
}) {
  const t = translations[lang];
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    name: ""
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const endpoint = isLogin ? "/api/auth/login" : "/api/auth/register";
    
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      
      const data = await res.json();
      
      if (res.ok) {
        localStorage.setItem("smart_phr_user", JSON.stringify(data));
        onLogin(data);
      } else {
        setError(data.error || "Something went wrong");
      }
    } catch (err) {
      setError("Failed to connect to server");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-emerald-50 flex items-center justify-center p-4 relative">
      <div className="absolute top-8 left-8 right-8 flex justify-between items-center">
        <button 
          onClick={() => window.location.reload()}
          className="flex items-center gap-2 text-emerald-700 font-bold hover:gap-3 transition-all"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Home
        </button>

        <button 
          onClick={toggleLang}
          className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm text-emerald-700 font-bold hover:bg-emerald-50 transition-all"
        >
          <Languages className="w-4 h-4" />
          {lang === "en" ? "தமிழ்" : "English"}
        </button>
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl shadow-emerald-100 p-10"
      >
        <div className="flex flex-col items-center mb-10">
          <div className="bg-emerald-100 p-5 rounded-3xl mb-4 shadow-inner">
            <HeartPulse className="w-12 h-12 text-emerald-600" />
          </div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">{t.appName}</h1>
          <p className="text-slate-500 font-medium">{t.tagline}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {!isLogin && (
            <div className="space-y-1.5">
              <label className="block text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Full Name</label>
              <input 
                type="text"
                required
                className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all bg-slate-50 focus:bg-white"
                placeholder="John Doe"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
          )}
          <div className="space-y-1.5">
            <label className="block text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Email Address</label>
            <input 
              type="email"
              required
              className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all bg-slate-50 focus:bg-white"
              placeholder="john@example.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>
          <div className="space-y-1.5">
            <label className="block text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Password</label>
            <input 
              type="password"
              required
              className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all bg-slate-50 focus:bg-white"
              placeholder="••••••••"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            />
          </div>

          {error && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-red-500 text-sm font-bold bg-red-50 p-4 rounded-2xl border border-red-100"
            >
              {error}
            </motion.div>
          )}

          <button 
            type="submit"
            disabled={loading}
            className="w-full bg-emerald-600 text-white py-5 rounded-2xl font-black text-lg shadow-2xl shadow-emerald-100 hover:bg-emerald-700 transition-all flex items-center justify-center gap-3 active:scale-95 disabled:opacity-50"
          >
            {loading ? (
              <Loader2 className="w-6 h-6 animate-spin" />
            ) : isLogin ? (
              <>
                <LogIn className="w-6 h-6" />
                {t.signIn}
              </>
            ) : (
              <>
                <UserPlus className="w-6 h-6" />
                {t.signUp}
              </>
            )}
          </button>
        </form>

        <div className="mt-10 text-center">
          <button 
            onClick={() => setIsLogin(!isLogin)}
            className="text-emerald-600 font-black text-sm hover:underline tracking-tight"
          >
            {isLogin ? (lang === "en" ? "Don't have an account? Sign up" : "கணக்கு இல்லையா? பதிவு செய்க") : (lang === "en" ? "Already have an account? Sign in" : "ஏற்கனவே கணக்கு உள்ளதா? உள்நுழைக")}
          </button>
        </div>
      </motion.div>
    </div>
  );
}

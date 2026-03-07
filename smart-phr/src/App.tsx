import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Activity, 
  ShieldAlert, 
  LayoutDashboard, 
  ScanLine, 
  MapPin, 
  User, 
  LogOut,
  Plus,
  HeartPulse
} from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

// Components
import Dashboard from "./components/Dashboard";
import Scanner from "./components/Scanner";
import NearbyHospitals from "./components/NearbyHospitals";
import Profile from "./components/Profile";
import Auth from "./components/Auth";
import SOSOverlay from "./components/SOSOverlay";
import LandingPage from "./components/LandingPage";

import { translations, type Language } from "./translations";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function App() {
  const [user, setUser] = useState<any>(null);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [isSOSActive, setIsSOSActive] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const [lang, setLang] = useState<Language>("en");

  const t = translations[lang];

  useEffect(() => {
    const savedUser = localStorage.getItem("smart_phr_user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    const savedLang = localStorage.getItem("smart_phr_lang") as Language;
    if (savedLang) {
      setLang(savedLang);
    }
  }, []);

  const toggleLang = () => {
    const newLang = lang === "en" ? "ta" : "en";
    setLang(newLang);
    localStorage.setItem("smart_phr_lang", newLang);
  };

  const handleLogout = () => {
    localStorage.removeItem("smart_phr_user");
    setUser(null);
    setShowAuth(false);
  };

  if (!user) {
    if (showAuth) {
      return <Auth onLogin={setUser} lang={lang} toggleLang={toggleLang} />;
    }
    return (
      <>
        <LandingPage 
          onGetStarted={() => setShowAuth(true)} 
          onActivateSOS={() => setIsSOSActive(true)}
          lang={lang} 
          toggleLang={toggleLang} 
        />
        <AnimatePresence>
          {isSOSActive && (
            <SOSOverlay user={null} lang={lang} onClose={() => setIsSOSActive(false)} />
          )}
        </AnimatePresence>
      </>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans">
      {/* Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-lg border-t border-slate-200 px-6 py-3 z-50 md:top-0 md:bottom-auto md:border-t-0 md:border-b">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="hidden md:flex items-center gap-2 text-emerald-600 font-black text-xl tracking-tighter">
            <HeartPulse className="w-8 h-8" />
            <span>{t.appName}</span>
          </div>

          <div className="flex items-center justify-around w-full md:w-auto md:gap-8">
            <NavButton 
              active={activeTab === "dashboard"} 
              onClick={() => setActiveTab("dashboard")}
              icon={<LayoutDashboard className="w-6 h-6" />}
              label={t.dashboard}
            />
            <NavButton 
              active={activeTab === "scanner"} 
              onClick={() => setActiveTab("scanner")}
              icon={<ScanLine className="w-6 h-6" />}
              label={t.scan}
            />
            <button 
              onClick={() => setIsSOSActive(true)}
              className="flex flex-col items-center gap-1 -mt-8 bg-red-600 text-white p-4 rounded-full shadow-xl shadow-red-200 md:mt-0 md:p-3 md:rounded-xl md:flex-row md:gap-2 md:px-4 active:scale-95 transition-transform"
            >
              <ShieldAlert className="w-6 h-6" />
              <span className="text-[10px] font-bold uppercase tracking-wider md:text-sm">{t.sos}</span>
            </button>
            <NavButton 
              active={activeTab === "hospitals"} 
              onClick={() => setActiveTab("hospitals")}
              icon={<MapPin className="w-6 h-6" />}
              label={t.nearby}
            />
            <NavButton 
              active={activeTab === "profile"} 
              onClick={() => setActiveTab("profile")}
              icon={<User className="w-6 h-6" />}
              label={t.profile}
            />
          </div>

          <div className="hidden md:flex items-center gap-4">
            <button 
              onClick={toggleLang}
              className="text-xs font-bold bg-slate-100 px-3 py-1.5 rounded-full hover:bg-slate-200 transition-colors"
            >
              {lang === "en" ? "தமிழ்" : "English"}
            </button>
            <button 
              onClick={handleLogout}
              className="flex items-center gap-2 text-slate-400 hover:text-slate-600 transition-colors"
            >
              <LogOut className="w-5 h-5" />
              <span className="text-sm font-medium">{t.logout}</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pb-24 pt-6 px-4 max-w-5xl mx-auto md:pt-24">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === "dashboard" && <Dashboard user={user} lang={lang} />}
            {activeTab === "scanner" && <Scanner user={user} lang={lang} onComplete={() => setActiveTab("dashboard")} />}
            {activeTab === "hospitals" && <NearbyHospitals lang={lang} />}
            {activeTab === "profile" && <Profile user={user} lang={lang} />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* SOS Overlay */}
      <AnimatePresence>
        {isSOSActive && (
          <SOSOverlay user={user} lang={lang} onClose={() => setIsSOSActive(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}

function NavButton({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "flex flex-col items-center gap-1 transition-all duration-200",
        active ? "text-emerald-600" : "text-slate-400 hover:text-slate-600"
      )}
    >
      {icon}
      <span className="text-[10px] font-medium md:text-xs">{label}</span>
      {active && (
        <motion.div 
          layoutId="nav-indicator"
          className="w-1 h-1 bg-emerald-600 rounded-full mt-1"
        />
      )}
    </button>
  );
}

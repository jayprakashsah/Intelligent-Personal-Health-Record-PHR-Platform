import { useState, useEffect } from "react";
import { 
  User, 
  Droplets, 
  AlertTriangle, 
  Phone, 
  Save, 
  Loader2, 
  CheckCircle2,
  LogOut,
  Heart,
  ShieldAlert,
  Contact,
  MapPin
} from "lucide-react";
import { translations, type Language } from "../translations";

export default function Profile({ user, lang }: { user: any, lang: Language }) {
  const t = translations[lang];
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);
  const [formData, setFormData] = useState({
    blood_group: "",
    allergies: "",
    emergency_contact: "",
    address: ""
  });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await fetch(`/api/profile/${user.id}`);
      const data = await res.json();
      setFormData({
        blood_group: data.blood_group || "",
        allergies: data.allergies || "",
        emergency_contact: data.emergency_contact || "",
        address: data.address || ""
      });
    } catch (err) {
      console.error(err);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch(`/api/profile/${user.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <header className="flex items-center gap-4">
        <div className="w-16 h-16 bg-emerald-600 rounded-[1.5rem] flex items-center justify-center text-white font-black text-2xl shadow-xl shadow-emerald-100">
          {user.name[0]}
        </div>
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">{t.profileTitle}</h1>
          <p className="text-slate-500 font-medium">{user.email}</p>
        </div>
      </header>

      <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden">
        <div className="bg-slate-900 p-8 text-white flex items-center gap-6 relative overflow-hidden">
          <div className="relative z-10 w-20 h-20 bg-emerald-500 rounded-2xl flex items-center justify-center text-3xl font-black shadow-lg shadow-emerald-500/20">
            {user.name[0]}
          </div>
          <div className="relative z-10">
            <h2 className="text-2xl font-black tracking-tight">{user.name}</h2>
            <p className="text-slate-400 font-medium">{user.email}</p>
          </div>
          <Heart className="absolute -bottom-6 -right-6 w-32 h-32 text-white opacity-5" />
        </div>

        <form onSubmit={handleSave} className="p-8 space-y-8">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="space-y-3">
              <label className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
                <Droplets className="w-4 h-4 text-red-500" />
                {t.bloodGroup}
              </label>
              <select 
                className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 focus:ring-2 focus:ring-emerald-500 outline-none font-medium transition-all"
                value={formData.blood_group}
                onChange={(e) => setFormData({ ...formData, blood_group: e.target.value })}
              >
                <option value="">Select Blood Group</option>
                {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map(bg => (
                  <option key={bg} value={bg}>{bg}</option>
                ))}
              </select>
            </div>

            <div className="space-y-3">
              <label className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
                <Contact className="w-4 h-4 text-emerald-600" />
                {t.emergencyContact}
              </label>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                <input 
                  type="tel"
                  placeholder="+91 98765 43210"
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 rounded-2xl border border-slate-100 focus:ring-2 focus:ring-emerald-500 outline-none font-medium transition-all"
                  value={formData.emergency_contact}
                  onChange={(e) => setFormData({ ...formData, emergency_contact: e.target.value })}
                />
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
              <MapPin className="w-4 h-4 text-blue-500" />
              {t.address}
            </label>
            <textarea 
              placeholder="Enter your full residential address..."
              className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 focus:ring-2 focus:ring-emerald-500 outline-none font-medium transition-all min-h-[80px]"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            />
          </div>

          <div className="space-y-3">
            <label className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-amber-500" />
              {t.allergies}
            </label>
            <textarea 
              placeholder="List any allergies, chronic conditions, or medications you take regularly..."
              className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 focus:ring-2 focus:ring-emerald-500 outline-none font-medium transition-all min-h-[120px]"
              value={formData.allergies}
              onChange={(e) => setFormData({ ...formData, allergies: e.target.value })}
            />
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="w-full bg-emerald-600 text-white py-5 rounded-2xl font-black text-lg shadow-2xl shadow-emerald-100 flex items-center justify-center gap-3 hover:bg-emerald-700 transition-all active:scale-95"
          >
            {loading ? (
              <Loader2 className="w-6 h-6 animate-spin" />
            ) : saved ? (
              <>
                <CheckCircle2 className="w-6 h-6" />
                Profile Updated
              </>
            ) : (
              <>
                <Save className="w-6 h-6" />
                {t.saveProfile}
              </>
            )}
          </button>
        </form>
      </div>

      <div className="bg-emerald-50 p-6 rounded-[2rem] border border-emerald-100 flex items-start gap-4">
        <div className="bg-white p-3 rounded-xl shadow-sm">
          <Heart className="w-6 h-6 text-emerald-600" />
        </div>
        <div>
          <h4 className="font-black text-emerald-900 tracking-tight">Why complete your profile?</h4>
          <p className="text-sm text-emerald-700/80 font-medium leading-relaxed mt-1">
            Your medical info is shared with emergency responders during an SOS alert, potentially saving critical time.
          </p>
        </div>
      </div>

      <button 
        onClick={() => {
          localStorage.removeItem("smart_phr_user");
          window.location.reload();
        }}
        className="w-full py-5 rounded-2xl font-black text-red-600 bg-red-50 border border-red-100 flex items-center justify-center gap-3 hover:bg-red-100 transition-all active:scale-95"
      >
        <LogOut className="w-6 h-6" />
        Sign Out
      </button>
    </div>
  );
}

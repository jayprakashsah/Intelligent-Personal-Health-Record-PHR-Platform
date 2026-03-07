import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ShieldAlert, 
  X, 
  MapPin, 
  Phone, 
  Hospital, 
  Loader2, 
  CheckCircle2,
  AlertCircle,
  Mail,
  Navigation
} from "lucide-react";
import { translations, type Language } from "../translations";

export default function SOSOverlay({ user, lang, onClose }: { user: any, lang: Language, onClose: () => void }) {
  const t = translations[lang];
  const [step, setStep] = useState(1); // 1: Locating, 2: Confirming, 3: Dispatched
  const [location, setLocation] = useState<{lat: number, lng: number} | null>(null);
  const [nearestHospital, setNearestHospital] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Start locating immediately
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const loc = { lat: pos.coords.latitude, lng: pos.coords.longitude };
          setLocation(loc);
          findNearestHospital(loc.lat, loc.lng);
        },
        () => {
          setStep(-1); // Error
        }
      );
    }
  }, []);

  const findNearestHospital = async (lat: number, lng: number) => {
    try {
      const query = `[out:json];node["amenity"="hospital"](around:10000, ${lat}, ${lng});out 1;`;
      const res = await fetch(`https://overpass-api.de/api/interpreter?data=${encodeURIComponent(query)}`);
      const data = await res.json();
      if (data.elements.length > 0) {
        const h = data.elements[0];
        setNearestHospital({
          name: h.tags.name || "Emergency Services",
          phone: h.tags.phone || h.tags["contact:phone"] || "108",
          lat: h.lat,
          lng: h.lon
        });
        setStep(2);
      } else {
        setNearestHospital({ name: "General Emergency", phone: "108" });
        setStep(2);
      }
    } catch (err) {
      setNearestHospital({ name: "General Emergency", phone: "108" });
      setStep(2);
    }
  };

  const dispatchSOS = async () => {
    setLoading(true);
    try {
      await fetch("/api/sos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: user?.id || "demo_user",
          lat: location?.lat,
          lng: location?.lng,
          hospital: nearestHospital
        })
      });
      setStep(3);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-red-600 flex flex-col items-center justify-center p-6 text-white overflow-y-auto"
    >
      <button 
        onClick={onClose}
        className="absolute top-6 right-6 p-2 rounded-full bg-white/20 hover:bg-white/30 transition-colors"
      >
        <X className="w-8 h-8" />
      </button>

      <div className="w-full max-w-md text-center space-y-8 py-12">
        <motion.div 
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="bg-white p-8 rounded-full inline-block shadow-2xl shadow-red-900/50"
        >
          <ShieldAlert className="w-16 h-16 text-red-600" />
        </motion.div>

        {step === 1 && (
          <div className="space-y-4">
            <h1 className="text-4xl font-black uppercase tracking-tighter">{t.locating}</h1>
            <p className="text-red-100 text-lg">Acquiring GPS coordinates for emergency dispatch.</p>
            <div className="flex justify-center">
              <Loader2 className="w-8 h-8 animate-spin opacity-50" />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <div className="space-y-2">
              <h1 className="text-4xl font-black uppercase tracking-tighter">{t.emergencyAlert}</h1>
              <p className="text-red-100 text-lg">Nearest help: <span className="font-bold">{nearestHospital?.name}</span></p>
            </div>

            <div className="bg-white/10 backdrop-blur-md p-6 rounded-3xl border border-white/20 text-left space-y-4">
              <div className="flex items-center gap-4">
                <div className="bg-white/20 p-3 rounded-xl">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs uppercase font-bold opacity-60">Your Location</p>
                  <p className="font-medium">{location?.lat.toFixed(4)}, {location?.lng.toFixed(4)}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="bg-white/20 p-3 rounded-xl">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs uppercase font-bold opacity-60">Emergency Contact</p>
                  <p className="font-medium">{nearestHospital?.phone}</p>
                </div>
              </div>
            </div>

            <button 
              onClick={dispatchSOS}
              disabled={loading}
              className="w-full bg-white text-red-600 py-5 rounded-2xl font-black text-xl shadow-2xl hover:bg-red-50 transition-all flex items-center justify-center gap-3 active:scale-95"
            >
              {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : "DISPATCH SOS NOW"}
            </button>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-full inline-block">
              <CheckCircle2 className="w-16 h-16 text-green-500" />
            </div>
            <h1 className="text-4xl font-black uppercase tracking-tighter">{t.alertSent}</h1>
            <p className="text-red-100 text-lg">Emergency services and your contacts have been notified with your medical profile and location.</p>
            
            <div className="bg-white/10 p-6 rounded-3xl border border-white/20">
              <p className="text-sm font-bold uppercase mb-4 opacity-60">Next Steps</p>
              <ul className="text-left space-y-3 text-sm">
                <li className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-[10px] font-bold">1</div>
                  Stay where you are if safe
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-[10px] font-bold">2</div>
                  Keep your phone unlocked
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-[10px] font-bold">3</div>
                  Help is on the way
                </li>
              </ul>
            </div>

            <button 
              onClick={onClose}
              className="w-full bg-white/20 py-4 rounded-2xl font-bold hover:bg-white/30 transition-colors"
            >
              Close
            </button>
          </div>
        )}

        {step === -1 && (
          <div className="space-y-6">
            <AlertCircle className="w-16 h-16 mx-auto" />
            <h1 className="text-3xl font-black uppercase tracking-tighter">Location Error</h1>
            <p className="text-red-100">We couldn't access your GPS. Please enable location services for emergency features.</p>
            <button 
              onClick={onClose}
              className="w-full bg-white text-red-600 py-4 rounded-2xl font-bold"
            >
              Go Back
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
}

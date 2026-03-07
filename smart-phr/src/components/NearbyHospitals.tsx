import { useState, useEffect } from "react";
import { 
  MapPin, 
  Navigation, 
  Phone, 
  Clock, 
  Loader2, 
  AlertCircle,
  ExternalLink,
  Hospital
} from "lucide-react";
import { translations, type Language } from "../translations";

export default function NearbyHospitals({ lang }: { lang: Language }) {
  const t = translations[lang];
  const [hospitals, setHospitals] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [location, setLocation] = useState<{lat: number, lng: number} | null>(null);

  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const loc = { lat: pos.coords.latitude, lng: pos.coords.longitude };
          setLocation(loc);
          fetchHospitals(loc.lat, loc.lng);
        },
        (err) => {
          setError("Location permission denied. Please enable GPS.");
          setLoading(false);
        }
      );
    }
  }, []);

  const fetchHospitals = async (lat: number, lng: number) => {
    try {
      // Overpass API query for hospitals within 5km
      const query = `
        [out:json];
        node["amenity"="hospital"](around:5000, ${lat}, ${lng});
        out;
      `;
      const res = await fetch(`https://overpass-api.de/api/interpreter?data=${encodeURIComponent(query)}`);
      const data = await res.json();
      
      const formatted = data.elements.map((h: any) => ({
        id: h.id,
        name: h.tags.name || "Unnamed Hospital",
        lat: h.lat,
        lng: h.lon,
        address: h.tags["addr:street"] || "Address not available",
        phone: h.tags.phone || h.tags["contact:phone"] || "No contact info",
        distance: calculateDistance(lat, lng, h.lat, h.lon).toFixed(1)
      })).sort((a: any, b: any) => a.distance - b.distance);

      setHospitals(formatted);
    } catch (err) {
      setError("Failed to fetch nearby hospitals.");
    } finally {
      setLoading(false);
    }
  };

  const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    const R = 6371; // km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">{t.nearbyTitle}</h1>
        <p className="text-slate-500 font-medium">{t.nearbyDesc}</p>
      </header>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 gap-6 bg-white rounded-[2.5rem] border border-slate-100 shadow-sm">
          <div className="relative">
            <div className="w-20 h-20 border-4 border-emerald-100 rounded-full animate-ping absolute inset-0" />
            <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center relative z-10">
              <MapPin className="w-10 h-10 text-emerald-600 animate-bounce" />
            </div>
          </div>
          <p className="text-slate-500 font-black uppercase tracking-widest text-xs">Scanning area...</p>
        </div>
      ) : error ? (
        <div className="bg-red-50 p-8 rounded-[2.5rem] border border-red-100 flex flex-col items-center gap-4 text-center">
          <AlertCircle className="w-12 h-12 text-red-600" />
          <div>
            <h3 className="font-black text-red-900">Location Error</h3>
            <p className="text-red-600/80 font-medium">{error}</p>
          </div>
        </div>
      ) : (
        <div className="grid gap-4">
          {hospitals.map((h) => (
            <div key={h.id} className="bg-white p-6 rounded-[2rem] border border-slate-200 shadow-sm hover:shadow-xl transition-all group">
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-start gap-4">
                  <div className="bg-emerald-50 p-4 rounded-2xl group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                    <Hospital className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-black text-slate-900 text-xl tracking-tight leading-tight">{h.name}</h3>
                    <p className="text-sm text-slate-500 mt-1 font-medium">{h.address}</p>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className="bg-emerald-50 text-emerald-700 text-xs font-black px-3 py-1.5 rounded-full border border-emerald-100">
                    {h.distance} km
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-4 pt-4 border-t border-slate-100">
                <a 
                  href={`tel:${h.phone}`}
                  className="flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl bg-slate-50 text-slate-700 text-sm font-black hover:bg-slate-100 transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  Call
                </a>
                <a 
                  href={`https://www.google.com/maps/dir/?api=1&destination=${h.lat},${h.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl bg-emerald-600 text-white text-sm font-black shadow-lg shadow-emerald-100 hover:bg-emerald-700 transition-all active:scale-95"
                >
                  <Navigation className="w-4 h-4" />
                  Navigate
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

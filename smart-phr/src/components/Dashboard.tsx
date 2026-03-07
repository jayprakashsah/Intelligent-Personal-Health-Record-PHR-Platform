import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { 
  Activity, 
  FileText, 
  Calendar, 
  Hospital, 
  Stethoscope, 
  ChevronRight, 
  ChevronDown,
  Volume2,
  Pill,
  ClipboardList,
  Search,
  Sparkles
} from "lucide-react";
import { translations, type Language } from "../translations";

export default function Dashboard({ user, lang }: { user: any, lang: Language }) {
  const t = translations[lang];
  const [records, setRecords] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    fetchRecords();
  }, [user.id]);

  const fetchRecords = async () => {
    try {
      const res = await fetch(`/api/records/${user.id}`);
      const data = await res.json();
      setRecords(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filteredRecords = records.filter(r => 
    r.diagnosis.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.hospital_name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-2">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-emerald-600 rounded-2xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-emerald-100">
            {user.name[0]}
          </div>
          <div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">Hello, {user.name}</h1>
            <p className="text-slate-500 text-sm font-medium">You have {records.length} health records stored.</p>
          </div>
        </div>
      </header>

      <div className="relative group">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 group-focus-within:text-emerald-500 transition-colors" />
        <input 
          type="text"
          placeholder={t.searchPlaceholder}
          className="w-full pl-12 pr-4 py-4 bg-white rounded-2xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none shadow-sm transition-all"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {loading ? (
        <div className="grid gap-4">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-24 bg-slate-100 animate-pulse rounded-2xl" />
          ))}
        </div>
      ) : filteredRecords.length === 0 ? (
        <div className="bg-white p-12 rounded-[2.5rem] border border-dashed border-slate-200 text-center space-y-4">
          <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto">
            <FileText className="w-10 h-10 text-slate-300" />
          </div>
          <div>
            <h3 className="text-xl font-black text-slate-900 tracking-tight">{t.noRecords}</h3>
            <p className="text-slate-500">{t.noRecordsSub}</p>
          </div>
        </div>
      ) : (
        <div className="grid gap-4">
          {filteredRecords.map((record) => (
            <RecordCard 
              key={record.id} 
              record={record} 
              lang={lang}
              isExpanded={expandedId === record.id}
              onToggle={() => setExpandedId(expandedId === record.id ? null : record.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function RecordCard({ record, isExpanded, onToggle, lang }: { record: any, isExpanded: boolean, onToggle: () => void, lang: Language }) {
  const t = translations[lang];
  const medicines = JSON.parse(record.medicines || "[]");

  const playAudio = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (record.audio_data) {
      const audio = new Audio(`data:audio/mp3;base64,${record.audio_data}`);
      audio.play();
    }
  };

  return (
    <div className="bg-white rounded-[2rem] border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-all">
      <div 
        onClick={onToggle}
        className="p-5 flex items-center justify-between cursor-pointer group"
      >
        <div className="flex items-center gap-4">
          <div className="bg-emerald-50 p-3.5 rounded-2xl group-hover:scale-110 transition-transform">
            <Activity className="w-6 h-6 text-emerald-600" />
          </div>
          <div>
            <h3 className="font-black text-slate-900 text-lg tracking-tight">{record.diagnosis}</h3>
            <div className="flex items-center gap-3 text-xs text-slate-500 mt-1 font-medium">
              <span className="flex items-center gap-1"><Hospital className="w-3.5 h-3.5" /> {record.hospital_name}</span>
              <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {record.visit_date}</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {record.audio_data && (
            <button 
              onClick={playAudio}
              className="p-2 rounded-full bg-emerald-50 text-emerald-600 hover:bg-emerald-100 transition-colors"
            >
              <Volume2 className="w-5 h-5" />
            </button>
          )}
          {isExpanded ? <ChevronDown className="w-6 h-6 text-slate-400" /> : <ChevronRight className="w-6 h-6 text-slate-400" />}
        </div>
      </div>

      <motion.div
        initial={false}
        animate={{ height: isExpanded ? "auto" : 0 }}
        className="overflow-hidden bg-slate-50/30"
      >
        <div className="p-6 border-t border-slate-100 space-y-8">
          {/* Summary */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="bg-emerald-100 p-1.5 rounded-lg">
                <Sparkles className="w-4 h-4 text-emerald-600" />
              </div>
              <h4 className="text-sm font-black text-slate-900 uppercase tracking-widest">
                {t.aiSummary}
              </h4>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm relative">
              <p className="text-sm text-slate-600 leading-relaxed italic">
                "{record.summary}"
              </p>
              <div className="absolute -top-2 -left-2 bg-emerald-600 text-white p-1 rounded-lg">
                <ClipboardList className="w-3 h-3" />
              </div>
            </div>
          </div>

          {/* Medicines */}
          <div className="space-y-4">
            <h4 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
              <Pill className="w-4 h-4 text-emerald-600" />
              {t.prescribedMeds}
            </h4>
            <div className="grid gap-3">
              {medicines.map((med: any, i: number) => (
                <div key={i} className="bg-white p-4 rounded-2xl border border-slate-100 flex justify-between items-center shadow-sm">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center">
                      <Pill className="w-5 h-5 text-slate-400" />
                    </div>
                    <div>
                      <span className="font-black text-slate-900 text-sm">{med.name}</span>
                      <p className="text-xs text-slate-500 font-medium">{med.purpose}</p>
                    </div>
                  </div>
                  <span className="text-xs font-black text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-100">
                    {med.dosage}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Action Plan */}
          <div className="space-y-4">
            <h4 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
              <Stethoscope className="w-4 h-4 text-emerald-600" />
              {t.actionPlan}
            </h4>
            <div className="bg-emerald-600 text-white p-6 rounded-2xl shadow-lg shadow-emerald-100 relative overflow-hidden">
              <p className="text-sm font-medium leading-relaxed relative z-10">
                {record.action_plan}
              </p>
              <Activity className="absolute -bottom-4 -right-4 w-24 h-24 opacity-10" />
            </div>
          </div>

          <div className="flex items-center gap-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest pt-2">
            <span>Doctor: {record.doctor_name}</span>
            <span className="w-1 h-1 bg-slate-200 rounded-full" />
            <span>ID: #{record.id}</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

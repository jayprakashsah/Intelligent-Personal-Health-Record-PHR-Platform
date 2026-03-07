import { useState, useRef } from "react";
import { motion } from "motion/react";
import { 
  Camera, 
  Upload, 
  X, 
  Loader2, 
  CheckCircle2, 
  AlertCircle,
  Sparkles,
  Volume2,
  Pill,
  ClipboardList
} from "lucide-react";
import { GoogleGenAI, Modality, Type } from "@google/genai";
import { translations, type Language } from "../translations";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export default function Scanner({ user, onComplete, lang }: { user: any, onComplete: () => void, lang: Language }) {
  const t = translations[lang];
  const [image, setImage] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const analyzeReport = async () => {
    if (!image) return;
    setAnalyzing(true);
    setError("");

    try {
      const base64Data = image.split(",")[1];
      
      // 1. Analyze with Gemini
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: {
          parts: [
            { inlineData: { data: base64Data, mimeType: "image/jpeg" } },
            { text: "Analyze this medical report. Extract: hospital name, doctor name, visit date, diagnosis, a patient-friendly summary, a step-by-step action plan, and a list of medicines (name, dosage, purpose). Also provide a short narration script for the patient." }
          ]
        },
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              hospital_name: { type: Type.STRING },
              doctor_name: { type: Type.STRING },
              visit_date: { type: Type.STRING },
              diagnosis: { type: Type.STRING },
              summary: { type: Type.STRING },
              action_plan: { type: Type.STRING },
              narration: { type: Type.STRING },
              medicines: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    dosage: { type: Type.STRING },
                    purpose: { type: Type.STRING }
                  }
                }
              }
            }
          }
        }
      });

      const extractedData = JSON.parse(response.text || "{}");
      
      // 2. Generate Audio with Gemini TTS
      let audioBase64 = "";
      try {
        const ttsResponse = await ai.models.generateContent({
          model: "gemini-2.5-flash-preview-tts",
          contents: [{ parts: [{ text: `Here is your health update: ${extractedData.narration}` }] }],
          config: {
            responseModalities: [Modality.AUDIO],
            speechConfig: {
              voiceConfig: { prebuiltVoiceConfig: { voiceName: "Kore" } }
            }
          }
        });
        audioBase64 = ttsResponse.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data || "";
      } catch (ttsErr) {
        console.error("TTS failed", ttsErr);
      }

      setResult({ ...extractedData, audio_data: audioBase64 });
    } catch (err) {
      console.error(err);
      setError("Failed to analyze report. Please try a clearer image.");
    } finally {
      setAnalyzing(false);
    }
  };

  const saveReport = async () => {
    try {
      const res = await fetch("/api/records", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: user.id,
          ...result
        })
      });
      if (res.ok) {
        onComplete();
      }
    } catch (err) {
      setError("Failed to save report.");
    }
  };

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">{t.scanTitle}</h1>
        <p className="text-slate-500 font-medium">{t.scanDesc}</p>
      </header>

      {!image ? (
        <div 
          onClick={() => fileInputRef.current?.click()}
          className="bg-white border-2 border-dashed border-slate-200 rounded-[2.5rem] p-12 flex flex-col items-center justify-center gap-6 cursor-pointer hover:border-emerald-500 hover:bg-emerald-50/30 transition-all group shadow-sm"
        >
          <div className="bg-emerald-100 p-8 rounded-full group-hover:scale-110 transition-transform shadow-lg shadow-emerald-100">
            <Camera className="w-12 h-12 text-emerald-600" />
          </div>
          <div className="text-center space-y-2">
            <p className="font-black text-xl text-slate-900 tracking-tight">Tap to capture or upload</p>
            <p className="text-sm text-slate-500 font-medium">Supports JPG, PNG (Max 5MB)</p>
          </div>
          <input 
            type="file" 
            ref={fileInputRef} 
            className="hidden" 
            accept="image/*" 
            onChange={handleFileChange} 
          />
        </div>
      ) : !result ? (
        <div className="space-y-6">
          <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border border-slate-200 bg-white p-3">
            <img src={image} alt="Preview" className="w-full h-auto rounded-[2rem]" />
            <button 
              onClick={() => setImage(null)}
              className="absolute top-6 right-6 bg-black/50 text-white p-3 rounded-full backdrop-blur-md hover:bg-black/70 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
          
          <button 
            onClick={analyzeReport}
            disabled={analyzing}
            className="w-full bg-emerald-600 text-white py-5 rounded-2xl font-black text-lg shadow-2xl shadow-emerald-200 flex items-center justify-center gap-3 disabled:opacity-50 active:scale-95 transition-all"
          >
            {analyzing ? (
              <>
                <Loader2 className="w-6 h-6 animate-spin" />
                {t.analyzing}
              </>
            ) : (
              <>
                <Sparkles className="w-6 h-6" />
                Analyze with Gemini
              </>
            )}
          </button>
          {error && (
            <div className="bg-red-50 p-4 rounded-xl border border-red-100 flex items-center gap-3 text-red-600 font-medium text-sm">
              <AlertCircle className="w-5 h-5" />
              {error}
            </div>
          )}
        </div>
      ) : (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-[2.5rem] border border-slate-200 shadow-2xl overflow-hidden"
        >
          <div className="bg-emerald-600 p-8 text-white relative overflow-hidden">
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-black uppercase tracking-[0.2em] opacity-80">{t.analysisComplete}</span>
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h2 className="text-3xl font-black tracking-tight mb-1">{result.diagnosis}</h2>
              <p className="text-emerald-100 font-medium">{result.hospital_name} • {result.visit_date}</p>
            </div>
            <Sparkles className="absolute -bottom-6 -right-6 w-32 h-32 opacity-10" />
          </div>

          <div className="p-8 space-y-8">
            <div className="bg-emerald-50 p-6 rounded-2xl border border-emerald-100 relative">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-black text-emerald-900 text-sm uppercase tracking-widest flex items-center gap-2">
                  <ClipboardList className="w-4 h-4" />
                  {t.aiSummary}
                </h3>
                {result.audio_data && (
                  <button 
                    onClick={() => {
                      const audio = new Audio(`data:audio/mp3;base64,${result.audio_data}`);
                      audio.play();
                    }}
                    className="bg-white text-emerald-600 flex items-center gap-2 text-xs font-black px-4 py-2 rounded-full shadow-sm hover:shadow-md transition-all"
                  >
                    <Volume2 className="w-4 h-4" /> {t.listen}
                  </button>
                )}
              </div>
              <p className="text-sm text-emerald-800 leading-relaxed italic font-medium">"{result.summary}"</p>
            </div>

            <div className="space-y-4">
              <h3 className="font-black text-slate-900 text-sm uppercase tracking-widest flex items-center gap-2">
                <Pill className="w-4 h-4 text-emerald-600" />
                {t.prescribedMeds}
              </h3>
              <div className="grid gap-3">
                {result.medicines.map((med: any, i: number) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                        <Pill className="w-5 h-5 text-emerald-500" />
                      </div>
                      <div>
                        <p className="text-sm font-black text-slate-800">{med.name}</p>
                        <p className="text-xs text-slate-500 font-medium">{med.purpose}</p>
                      </div>
                    </div>
                    <span className="text-xs font-black text-emerald-600 bg-white px-3 py-1.5 rounded-full shadow-sm">
                      {med.dosage}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              <button 
                onClick={() => setResult(null)}
                className="flex-1 py-5 rounded-2xl font-black text-slate-600 border border-slate-200 hover:bg-slate-50 transition-colors"
              >
                Retake
              </button>
              <button 
                onClick={saveReport}
                className="flex-[2] bg-emerald-600 text-white py-5 rounded-2xl font-black text-lg shadow-2xl shadow-emerald-200 hover:bg-emerald-700 transition-all active:scale-95"
              >
                {t.saveToRecords}
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}

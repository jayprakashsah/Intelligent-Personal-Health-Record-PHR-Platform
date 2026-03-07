import { motion } from "motion/react";
import {
  HeartPulse,
  ScanLine,
  ShieldAlert,
  MapPin,
  ArrowRight,
  Activity,
  BrainCircuit,
  Smartphone,
  Users,
  Globe,
  Volume2,
  ShieldCheck,
  AlertCircle,
  CheckCircle2,
  Upload,
  Zap,
  Lock,
  LayoutDashboard,
  Eye,
  Stethoscope,
  History,
  TrendingUp,
  Watch,
  Hospital,
  Pill,
  FileText
} from "lucide-react";
import { translations, type Language } from "../translations";

export default function LandingPage({
  onGetStarted,
  onActivateSOS,
  lang,
  toggleLang
}: {
  onGetStarted: () => void,
  onActivateSOS: () => void,
  lang: Language,
  toggleLang: () => void
}) {
  const t = translations[lang];

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-emerald-100 overflow-x-hidden relative">
      {/* Background Image for the whole page */}
      <div className="fixed inset-0 -z-20 opacity-[0.03] pointer-events-none">
        <img
          src="https://images.unsplash.com/photo-1532187863486-abf9d397199a?auto=format&fit=crop&q=80&w=2000"
          alt="Medical Pattern"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2 text-emerald-600 font-black text-2xl tracking-tighter">
            <HeartPulse className="w-8 h-8" />
            <span>{t.appName}</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-bold text-slate-500 uppercase tracking-widest">
            <button onClick={toggleLang} className="flex items-center gap-2 hover:text-emerald-600 transition-colors">
              <Globe className="w-4 h-4" />
              {lang === "en" ? "தமிழ்" : "English"}
            </button>
            <a href="#features" className="hover:text-emerald-600 transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-emerald-600 transition-colors">Process</a>
            <button
              onClick={onGetStarted}
              className="bg-emerald-600 text-white px-6 py-2.5 rounded-full hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200"
            >
              {t.signIn}
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-32 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img
            src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=2070"
            alt="Medical Background"
            className="w-full h-full object-cover opacity-20"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent" />
          <div className="absolute top-1/4 left-10 w-64 h-64 bg-emerald-400/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl animate-pulse delay-1000" />
        </div>

        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="flex flex-wrap gap-2">
              <Badge icon={<BrainCircuit className="w-3 h-3" />} text={t.scanTitle} />
              <Badge icon={<Volume2 className="w-3 h-3" />} text={t.audioTitle} />
              <Badge icon={<ShieldCheck className="w-3 h-3" />} text={t.vaultTitle} />
              <Badge icon={<MapPin className="w-3 h-3" />} text={t.nearbyTitle} />
              <Badge icon={<AlertCircle className="w-3 h-3" />} text={t.sosTitle} />
            </div>

            <h1 className="text-5xl md:text-6xl font-black text-slate-900 leading-[0.9] tracking-tighter">
              {t.heroTitle}
            </h1>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <button
                onClick={onGetStarted}
                className="bg-emerald-600 text-white px-8 py-5 rounded-[1.5rem] font-black text-lg shadow-xl shadow-emerald-200 hover:bg-emerald-700 transition-all flex items-center justify-center gap-3 group active:scale-95"
              >
                <Zap className="w-5 h-5 fill-white" />
                {t.getStarted}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={onActivateSOS}
                className="bg-red-600 text-white px-8 py-5 rounded-[1.5rem] font-black text-lg shadow-xl shadow-red-200 hover:bg-red-700 transition-all flex items-center justify-center gap-3 group active:scale-95"
              >
                <AlertCircle className="w-5 h-5 animate-pulse" />
                Activate SOS
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 bg-white rounded-[2.5rem] shadow-2xl shadow-slate-200 border border-slate-100 p-4 transform rotate-1 hover:rotate-0 transition-transform duration-700 ease-out">
              <img
                src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=1000"
                alt="AI Medical Interface"
                className="rounded-[2rem] w-full h-auto shadow-inner"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-[2rem] shadow-2xl border border-slate-100 flex items-center gap-4 animate-bounce-slow">
                <div className="bg-emerald-100 p-3 rounded-xl">
                  <Activity className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">AI Clinical Intelligence</p>
                  <p className="text-base font-black text-slate-900">Real-time Analysis</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 1 — The Problem */}
      <section className="py-24 bg-slate-50/50">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <h2 className="text-[10px] font-black text-emerald-600 uppercase tracking-[0.3em]">The Problem</h2>
            <h3 className="text-4xl font-black text-slate-900 leading-tight tracking-tighter">
              {t.problemTitle}
            </h3>
            <p className="text-lg text-slate-600 leading-relaxed font-medium">
              {t.problemSub}
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              <ProblemItem text="Lose prescriptions" />
              <ProblemItem text="Jargon confusion" />
              <ProblemItem text="Emergency access" />
              <ProblemItem text="Hospital search" />
            </div>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800"
              alt="Medical Research"
              className="rounded-[2rem] shadow-xl"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -top-6 -right-6 bg-white p-4 rounded-2xl shadow-lg border border-slate-100">
              <ShieldAlert className="w-8 h-8 text-red-500" />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 — How It Works */}
      <section id="how-it-works" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-2">
            <h2 className="text-[10px] font-black text-emerald-600 uppercase tracking-[0.3em]">Process</h2>
            <h3 className="text-4xl font-black text-slate-900 tracking-tighter">{t.howItWorksTitle}</h3>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            <StepCard
              number="1"
              icon={<Upload className="w-6 h-6" />}
              title={t.step1Title}
              description={t.step1Desc}
            />
            <StepCard
              number="2"
              icon={<BrainCircuit className="w-6 h-6" />}
              title={t.step2Title}
              description={t.step2Desc}
            />
            <StepCard
              number="3"
              icon={<Lock className="w-6 h-6" />}
              title={t.step3Title}
              description={t.step3Desc}
            />
            <StepCard
              number="4"
              icon={<Smartphone className="w-6 h-6" />}
              title={t.step4Title}
              description={t.step4Desc}
            />
          </div>
        </div>
      </section>

      {/* SECTION 3 — Core Features */}
      <section id="features" className="py-24 bg-slate-900 text-white rounded-[3rem] mx-6">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-2">
            <h2 className="text-[10px] font-black text-emerald-400 uppercase tracking-[0.3em]">Features</h2>
            <h3 className="text-4xl font-black tracking-tighter">Everything You Need</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            <FeatureItem
              icon={<BrainCircuit className="w-8 h-8" />}
              title={t.scanTitle}
              description={t.scanDesc}
            />
            <FeatureItem
              icon={<Volume2 className="w-8 h-8" />}
              title={t.audioTitle}
              description={t.audioDesc}
            />
            <FeatureItem
              icon={<ShieldCheck className="w-8 h-8" />}
              title={t.vaultTitle}
              description={t.vaultDesc}
            />
            <FeatureItem
              icon={<MapPin className="w-8 h-8" />}
              title={t.nearbyTitle}
              description={t.nearbyDesc}
            />
            <FeatureItem
              icon={<AlertCircle className="w-8 h-8" />}
              title={t.sosTitle}
              description={t.sosDesc}
            />
            <FeatureItem
              icon={<Smartphone className="w-8 h-8" />}
              title="Mobile First"
              description="Access records anywhere, anytime on any device."
            />
          </div>
        </div>
      </section>

      {/* SECTION 4 — Secure & Private */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative order-2 lg:order-1">
            <div className="bg-emerald-50 rounded-[2.5rem] p-10 aspect-square flex items-center justify-center">
              <Lock className="w-48 h-48 text-emerald-600 opacity-10 absolute" />
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="w-full h-full border-2 border-dashed border-emerald-200 rounded-full flex items-center justify-center"
              >
                <div className="bg-white p-8 rounded-full shadow-xl">
                  <ShieldCheck className="w-16 h-16 text-emerald-600" />
                </div>
              </motion.div>
            </div>
          </div>
          <div className="space-y-6 order-1 lg:order-2">
            <h2 className="text-[10px] font-black text-emerald-600 uppercase tracking-[0.3em]">Security</h2>
            <h3 className="text-4xl font-black text-slate-900 tracking-tighter">{t.securityTitle}</h3>
            <p className="text-lg text-slate-600 leading-relaxed font-medium">{t.securityDesc}</p>
            <ul className="space-y-3">
              <SecurityPoint text="Patient ID Encryption" />
              <SecurityPoint text="Zero Cross-User Access" />
              <SecurityPoint text="Privacy Isolation" />
            </ul>
          </div>
        </div>
      </section>

      {/* SECTION 5 — Dashboard Preview */}
      <section className="py-32 bg-emerald-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <h2 className="text-sm font-black text-emerald-600 uppercase tracking-[0.3em]">Interface</h2>
              <h3 className="text-5xl font-black text-slate-900 tracking-tighter">{t.dashboardPreviewTitle}</h3>
              <p className="text-xl text-slate-600 leading-relaxed font-medium">{t.dashboardPreviewDesc}</p>
              <div className="grid gap-4">
                <DashboardFeature icon={<History className="w-5 h-5" />} text="View diagnosis history" />
                <DashboardFeature icon={<Volume2 className="w-5 h-5" />} text="Listen to audio explanations" />
                <DashboardFeature icon={<Hospital className="w-5 h-5" />} text="Track hospital visits" />
                <DashboardFeature icon={<Pill className="w-5 h-5" />} text="See medicine breakdown" />
                <DashboardFeature icon={<Stethoscope className="w-5 h-5" />} text="Review action plans" />
              </div>
            </div>
            <div className="relative">
              <div className="bg-white rounded-[3rem] shadow-2xl border border-slate-100 p-4 transform -rotate-2">
                <img
                  src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=1000"
                  alt="Dashboard"
                  className="rounded-[2.5rem]"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6 — Emergency Highlight */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-red-600 rounded-[3rem] p-10 md:p-16 text-white relative overflow-hidden shadow-xl shadow-red-100">
            <div className="relative z-10 grid lg:grid-cols-2 gap-10 items-center">
              <div className="space-y-6">
                <h3 className="text-4xl md:text-5xl font-black tracking-tighter leading-none">
                  {t.emergencyBanner}
                </h3>
                <p className="text-lg font-medium opacity-90">
                  {t.emergencySub}
                </p>
                <button
                  onClick={onActivateSOS}
                  className="bg-white text-red-600 px-10 py-5 rounded-[1.5rem] font-black text-lg hover:bg-red-50 transition-all shadow-lg active:scale-95"
                >
                  Activate SOS
                </button>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <EmergencyFeature icon={<MapPin className="w-5 h-5" />} text="Detect GPS" />
                <EmergencyFeature icon={<Hospital className="w-5 h-5" />} text="Find Hospital" />
                <EmergencyFeature icon={<FileText className="w-5 h-5" />} text="Medical Profile" />
                <EmergencyFeature icon={<Smartphone className="w-5 h-5" />} text="Instant Contact" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7 — Who Is It For? */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-2">
            <h2 className="text-[10px] font-black text-emerald-600 uppercase tracking-[0.3em]">Community</h2>
            <h3 className="text-4xl font-black text-slate-900 tracking-tighter">{t.whoIsItForTitle}</h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            <AudienceItem icon={<Users className="w-6 h-6" />} text="Patients" />
            <AudienceItem icon={<Hospital className="w-6 h-6" />} text="Campus Residents" />
            <AudienceItem icon={<Smartphone className="w-6 h-6" />} text="Hostel Communities" />
            <AudienceItem icon={<BrainCircuit className="w-6 h-6" />} text="Educational Institutions" />
            <AudienceItem icon={<HeartPulse className="w-6 h-6" />} text="Health-Conscious" />
          </div>
        </div>
      </section>

      {/* SECTION 8 — Vision */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <h2 className="text-[10px] font-black text-emerald-400 uppercase tracking-[0.3em]">Future</h2>
            <h3 className="text-4xl font-black tracking-tighter">{t.visionTitle}</h3>
            <p className="text-lg opacity-70 leading-relaxed font-medium">
              Smart PHR aims to become a complete digital health ecosystem with advanced integrations.
            </p>
            <div className="grid gap-4">
              <VisionItem icon={<BrainCircuit className="w-5 h-5" />} text="AI Health Assistant" />
              <VisionItem icon={<Users className="w-5 h-5" />} text="Doctor sharing access" />
              <VisionItem icon={<TrendingUp className="w-5 h-5" />} text="Health timeline analytics" />
              <VisionItem icon={<Watch className="w-5 h-5" />} text="Wearable device integration" />
            </div>
          </div>
          <div className="relative">
            <div className="bg-emerald-500/10 rounded-[3rem] p-10 border border-emerald-500/20">
              <TrendingUp className="w-full h-auto text-emerald-500 opacity-50" />
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA SECTION */}
      <section className="py-32 text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 space-y-10 relative z-10">
          <h2 className="text-5xl md:text-6xl font-black text-slate-900 tracking-tighter leading-none">
            {t.finalCtaTitle}
          </h2>
          <p className="text-lg text-slate-500 font-bold uppercase tracking-[0.2em]">
            {t.finalCtaSub}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={onGetStarted}
              className="bg-emerald-600 text-white px-10 py-6 rounded-[1.5rem] font-black text-xl shadow-xl shadow-emerald-200 hover:bg-emerald-700 transition-all active:scale-95"
            >
              Create Free Account
            </button>
            <button
              onClick={onActivateSOS}
              className="bg-red-600 text-white px-10 py-6 rounded-[1.5rem] font-black text-xl shadow-xl shadow-red-200 hover:bg-red-700 transition-all active:scale-95"
            >
              {t.tryEmergencyDemo}
            </button>
          </div>
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-emerald-50 rounded-full -z-10 blur-3xl opacity-50" />
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-12 border-b border-slate-800 pb-12 mb-12">
            <div className="flex items-center gap-2 text-emerald-500 font-black text-3xl tracking-tighter">
              <HeartPulse className="w-10 h-10" />
              <span>SMART PHR</span>
            </div>
            <div className="flex gap-8 text-sm font-bold text-slate-400 uppercase tracking-widest">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">Contact</a>
            </div>
          </div>
          <p className="text-center text-slate-500 text-sm">
            © 2024 Smart PHR. Designed for Campus Excellence.
          </p>
        </div>
      </footer>
    </div>
  );
}

function Badge({ icon, text }: { icon: React.ReactNode, text: string }) {
  return (
    <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm border border-slate-100 px-4 py-2 rounded-full text-[10px] font-black text-slate-600 uppercase tracking-widest shadow-sm">
      {icon}
      {text}
    </div>
  );
}

function ProblemItem({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-3 font-bold text-slate-700">
      <div className="bg-red-100 p-1 rounded-full">
        <ShieldAlert className="w-4 h-4 text-red-600" />
      </div>
      {text}
    </div>
  );
}

function StepCard({ number, icon, title, description }: { number: string, icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all group">
      <div className="flex justify-between items-start mb-8">
        <div className="bg-emerald-50 w-16 h-16 rounded-2xl flex items-center justify-center text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
          {icon}
        </div>
        <span className="text-4xl font-black text-slate-100 group-hover:text-emerald-50 transition-colors">0{number}</span>
      </div>
      <h4 className="text-xl font-black text-slate-900 mb-4 tracking-tight">{title}</h4>
      <p className="text-slate-500 leading-relaxed font-medium">{description}</p>
    </div>
  );
}

function FeatureItem({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="space-y-6 group">
      <div className="bg-white/10 w-20 h-20 rounded-3xl flex items-center justify-center text-emerald-400 group-hover:bg-emerald-400 group-hover:text-slate-900 transition-all">
        {icon}
      </div>
      <h4 className="text-2xl font-black tracking-tight">{title}</h4>
      <p className="text-slate-400 leading-relaxed font-medium">{description}</p>
    </div>
  );
}

function SecurityPoint({ text }: { text: string }) {
  return (
    <li className="flex items-center gap-4 font-black text-slate-800">
      <CheckCircle2 className="w-6 h-6 text-emerald-600" />
      {text}
    </li>
  );
}

function DashboardFeature({ icon, text }: { icon: React.ReactNode, text: string }) {
  return (
    <div className="flex items-center gap-4 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
      <div className="bg-emerald-50 p-2 rounded-lg text-emerald-600">
        {icon}
      </div>
      <span className="font-black text-slate-900">{text}</span>
    </div>
  );
}

function EmergencyFeature({ icon, text }: { icon: React.ReactNode, text: string }) {
  return (
    <div className="flex items-center gap-4 bg-white/10 p-5 rounded-3xl backdrop-blur-sm">
      <div className="bg-white/20 p-3 rounded-2xl">
        {icon}
      </div>
      <span className="font-black text-sm">{text}</span>
    </div>
  );
}

function AudienceItem({ icon, text }: { icon: React.ReactNode, text: string }) {
  return (
    <div className="flex flex-col items-center gap-4 text-center group">
      <div className="bg-emerald-50 w-20 h-20 rounded-full flex items-center justify-center text-emerald-600 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <span className="font-black text-slate-900 text-sm">{text}</span>
    </div>
  );
}

function VisionItem({ icon, text }: { icon: React.ReactNode, text: string }) {
  return (
    <div className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/10">
      <div className="text-emerald-400">
        {icon}
      </div>
      <span className="font-bold">{text}</span>
    </div>
  );
}

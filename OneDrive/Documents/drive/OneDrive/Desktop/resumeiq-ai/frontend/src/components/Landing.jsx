import { ArrowRight, CheckCircle2, FileSearch, ShieldCheck, Sparkles } from 'lucide-react'
import Logo from './Logo'

const points = ['AI-powered ATS analysis', 'Actionable, role-aware coaching', 'Your resume stays private']

export default function Landing({ onStart }) {
  return <main className="min-h-screen overflow-hidden bg-[radial-gradient(circle_at_80%_10%,#dbeafe_0,transparent_30%),linear-gradient(145deg,#f8fbff_0%,#f2f6ff_60%,#eef5ff_100%)]">
    <header className="page-shell flex items-center justify-between py-6"><Logo /><button onClick={onStart} className="text-sm font-semibold text-ocean hover:text-blue-800">Analyze my resume</button></header>
    <section className="page-shell grid items-center gap-12 py-14 lg:grid-cols-[1.1fr_.9fr] lg:py-24">
      <div className="max-w-2xl animate-[fadeIn_.7s_ease-out]">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-sm font-semibold text-ocean shadow-sm"><Sparkles size={16} /> Career clarity, powered by AI</div>
        <h1 className="font-display text-5xl leading-[1.04] text-ink sm:text-6xl">Turn your resume into your <span className="text-ocean">next advantage.</span></h1>
        <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">Get a clear ATS score, discover the skills recruiters see, and receive precise recommendations to make every application stronger.</p>
        <div className="mt-8 flex flex-wrap gap-x-5 gap-y-3">{points.map(point => <span key={point} className="flex items-center gap-2 text-sm font-medium text-slate-700"><CheckCircle2 size={17} className="text-emerald-500" />{point}</span>)}</div>
        <button onClick={onStart} className="mt-10 inline-flex items-center gap-2 rounded-2xl bg-ocean px-6 py-4 font-semibold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-0.5 hover:bg-blue-700">Get your free analysis <ArrowRight size={18} /></button>
      </div>
      <div className="relative mx-auto w-full max-w-md">
        <div className="absolute -inset-6 -z-10 rounded-full bg-blue-200/40 blur-3xl" />
        <div className="glass rounded-[2rem] p-6">
          <div className="flex items-center justify-between border-b pb-5"><div className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-xl bg-blue-50 text-ocean"><FileSearch size={20} /></span><div><p className="font-bold">Resume health</p><p className="text-xs text-slate-500">Updated just now</p></div></div><span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">Strong</span></div>
          <div className="my-7 flex items-center gap-6"><div className="grid size-24 place-items-center rounded-full border-[9px] border-ocean"><strong className="text-2xl">84</strong></div><div><p className="font-bold">ATS readiness</p><p className="mt-1 text-sm text-slate-500">Above average for your role</p></div></div>
          <div className="space-y-4">{[['Technical skills', '88%'], ['Writing quality', '76%'], ['Keyword alignment', '81%']].map(([label, value]) => <div key={label}><div className="mb-1 flex justify-between text-sm font-medium"><span>{label}</span><span className="text-ocean">{value}</span></div><div className="h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-ocean" style={{ width: value }} /></div></div>)}</div>
        </div>
        <div className="absolute -bottom-5 -left-6 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-soft"><ShieldCheck className="text-emerald-500" /><span className="text-sm font-semibold">Private by design</span></div>
      </div>
    </section>
  </main>
}

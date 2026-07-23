import { Sparkles } from 'lucide-react'

export default function Logo() {
  return <div className="flex items-center gap-2 font-bold tracking-tight text-ink">
    <span className="grid size-9 place-items-center rounded-xl bg-ocean text-white"><Sparkles size={18} /></span>
    <span>ResumeIQ <em className="not-italic text-ocean">AI</em></span>
  </div>
}

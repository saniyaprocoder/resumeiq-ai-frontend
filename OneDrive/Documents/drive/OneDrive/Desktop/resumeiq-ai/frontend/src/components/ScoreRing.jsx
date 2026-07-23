export default function ScoreRing({ score, label, size = 'large' }) {
  const radius = size === 'large' ? 72 : 42
  const stroke = size === 'large' ? 12 : 8
  const viewBox = (radius + stroke) * 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (Math.min(100, Math.max(0, score)) / 100) * circumference
  const gradient = score >= 80 ? '#22c55e' : score >= 60 ? '#246bfe' : '#f59e0b'

  return <div className="flex flex-col items-center gap-2">
    <div className="relative" style={{ width: viewBox, height: viewBox }}>
      <svg className="-rotate-90" width={viewBox} height={viewBox}>
        <circle cx={viewBox / 2} cy={viewBox / 2} r={radius} fill="none" stroke="#eaf0fa" strokeWidth={stroke} />
        <circle cx={viewBox / 2} cy={viewBox / 2} r={radius} fill="none" stroke={gradient} strokeWidth={stroke} strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={offset} className="transition-all duration-1000" />
      </svg>
      <div className="absolute inset-0 grid place-items-center"><span className={size === 'large' ? 'text-4xl font-bold' : 'text-xl font-bold'}>{score}</span></div>
    </div>
    {label && <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">{label}</span>}
  </div>
}

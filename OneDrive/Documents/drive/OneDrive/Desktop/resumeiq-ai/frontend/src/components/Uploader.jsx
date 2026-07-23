import { FileText, LoaderCircle, Upload, X } from 'lucide-react'
import { useRef, useState } from 'react'

export default function Uploader({ onAnalyze, onBack, error, loading }) {
  const inputRef = useRef(null)
  const [file, setFile] = useState(null)
  const [role, setRole] = useState('')
  const [dragging, setDragging] = useState(false)
  const [fileError, setFileError] = useState('')

  function selectFile(candidate) {
    if (!candidate) return
    const valid = /\.(pdf|docx)$/i.test(candidate.name)
    if (!valid) {
      setFileError('Please choose a PDF or DOCX resume.')
      return
    }
    if (candidate.size > 8 * 1024 * 1024) {
      setFileError('Your resume must be 8 MB or smaller.')
      return
    }
    setFileError('')
    setFile(candidate)
  }
  function submit(event) { event.preventDefault(); if (file && !loading) onAnalyze(file, role) }
  function removeFile() {
    setFile(null)
    setFileError('')
    if (inputRef.current) inputRef.current.value = ''
  }

  return <main className="min-h-screen bg-mist py-6 sm:py-12"><div className="page-shell max-w-3xl">
    <button type="button" onClick={onBack} className="mb-8 text-sm font-semibold text-slate-500 hover:text-ocean">← Back</button>
    <div className="card shadow-soft"><div className="text-center"><span className="mx-auto grid size-14 place-items-center rounded-2xl bg-blue-50 text-ocean"><Upload /></span><h1 className="mt-5 font-display text-4xl">Let’s review your resume.</h1><p className="mx-auto mt-3 max-w-lg text-slate-600">Upload your latest PDF or DOCX. We’ll read it in memory and turn it into an actionable plan.</p></div>
      <form onSubmit={submit} className="mt-9 space-y-5">
        <div role="button" tabIndex={0} aria-label="Choose a PDF or DOCX resume" onClick={() => inputRef.current?.click()} onKeyDown={event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); inputRef.current?.click() } }} onDragOver={event => { event.preventDefault(); setDragging(true) }} onDragLeave={() => setDragging(false)} onDrop={event => { event.preventDefault(); setDragging(false); selectFile(event.dataTransfer.files[0]) }} className={`flex min-h-52 w-full cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed p-6 transition ${dragging ? 'border-ocean bg-blue-50' : 'border-slate-200 bg-slate-50 hover:border-blue-300 hover:bg-blue-50/40'}`}>
          <input ref={inputRef} type="file" className="hidden" accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document" onChange={event => selectFile(event.target.files[0])} />
          {file ? <><span className="grid size-12 place-items-center rounded-xl bg-emerald-100 text-emerald-600"><FileText /></span><strong className="mt-3 max-w-full truncate px-4">{file.name}</strong><span className="mt-1 text-sm text-slate-500">{Math.ceil(file.size / 1024)} KB · ready to analyze</span></> : <><span className="grid size-12 place-items-center rounded-xl bg-white text-ocean shadow-sm"><Upload /></span><strong className="mt-3">Drop your resume here</strong><span className="mt-1 text-sm text-slate-500">or click to browse · PDF or DOCX · up to 8 MB</span></>}
        </div>
        {file && <button type="button" onClick={removeFile} className="mx-auto flex items-center gap-1 text-sm font-semibold text-rose-600 hover:text-rose-700"><X size={15} /> Remove selected file</button>}
        <label className="block text-sm font-semibold text-slate-700">Target role <span className="font-normal text-slate-400">(optional)</span><input value={role} onChange={event => setRole(event.target.value)} maxLength="120" placeholder="e.g. Software Engineering Intern" className="mt-2 w-full rounded-xl border bg-white px-4 py-3 outline-none transition focus:border-ocean focus:ring-4 focus:ring-blue-100" /></label>
        {(error || fileError) && <p role="alert" className="rounded-xl bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">{fileError || error}</p>}
        <button disabled={!file || loading} className="flex w-full items-center justify-center gap-2 rounded-xl bg-ocean px-5 py-4 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300">{loading ? <><LoaderCircle size={19} className="animate-spin" /> Preparing analysis</> : 'Analyze my resume'}</button>
      </form>
    </div></div></main>
}

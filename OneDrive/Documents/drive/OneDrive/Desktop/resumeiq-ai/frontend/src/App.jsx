import { useState } from 'react'
import Dashboard from './components/Dashboard'
import Landing from './components/Landing'
import Processing from './components/Processing'
import Uploader from './components/Uploader'
import { analyzeResume } from './services/api'

export default function App() {
  const [screen, setScreen] = useState('landing')
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  async function submit(file, targetRole) {
    setError('')
    setScreen('processing')
    try {
      const data = await analyzeResume(file, targetRole)
      setResult(data)
      setScreen('dashboard')
    } catch (requestError) {
      setError(requestError.message)
      setScreen('upload')
    }
  }

  if (screen === 'upload') return <Uploader onAnalyze={submit} onBack={() => { setError(''); setScreen('landing') }} error={error} loading={false} />
  if (screen === 'processing') return <Processing />
  if (screen === 'dashboard' && result) return <Dashboard result={result} onRestart={() => { setResult(null); setError(''); setScreen('upload') }} />
  return <Landing onStart={() => setScreen('upload')} />
}

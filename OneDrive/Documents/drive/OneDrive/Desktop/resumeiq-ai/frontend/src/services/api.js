const API_BASE = import.meta.env.VITE_API_URL || 'http://resumeiq-env.eba-mcigjwai.eu-north-1.elasticbeanstalk.com/api'
export async function analyzeResume(file, targetRole) {
  const body = new FormData()
  body.append('resume', file)
  body.append('targetRole', targetRole)

  const response = await fetch(`${API_BASE}/analyze`, { method: 'POST', body })
  const data = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(data.error || 'Unable to analyze the resume.')
  return data
}

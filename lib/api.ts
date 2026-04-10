const API = process.env.API_URL || 'https://web-production-b4ae4.up.railway.app'

export interface Tender {
  id: string; objet: string; acheteur: string; secteur: string
  region: string; montant: string; date_limite: string
  date_publication: string; description: string; url: string
  statut: string; views: number; scraped_at: string
}

export interface TendersResponse {
  ok: boolean; total: number; page: number; results: Tender[]
}

export async function getTenders(params: {
  q?: string; s?: string; r?: string; page?: number; limit?: number
} = {}): Promise<TendersResponse> {
  const sp = new URLSearchParams()
  if (params.q)     sp.set('q', params.q)
  if (params.s)     sp.set('secteur', params.s)
  if (params.r)     sp.set('region', params.r)
  if (params.page)  sp.set('page', String(params.page))
  sp.set('limit', String(params.limit || 25))
  const res = await fetch(`${API}/api/v1/tenders?${sp}`, { next: { revalidate: 60 } })
  return res.json()
}

export async function getTender(id: string): Promise<{ ok: boolean; tender: Tender }> {
  const res = await fetch(`${API}/api/v1/tenders/${id}`, { next: { revalidate: 120 } })
  return res.json()
}

export async function getStats() {
  const res = await fetch(`${API}/api/v1/stats`, { next: { revalidate: 300 } })
  return res.json()
}

export async function getSecteurs(): Promise<{ secteur: string; cnt: number }[]> {
  const res = await fetch(`${API}/api/v1/secteurs`, { next: { revalidate: 300 } })
  const d   = await res.json()
  return d.secteurs || []
}

export function daysLeft(dl: string) {
  if (!dl) return { n: 999, label: '', color: '' }
  const m = dl.match(/(\d{2})\/(\d{2})\/(\d{4})/)
  if (!m)  return { n: 999, label: '', color: '' }
  const d     = new Date(parseInt(m[3]), parseInt(m[2])-1, parseInt(m[1]))
  const today = new Date(); today.setHours(0,0,0,0)
  const diff  = Math.round((d.getTime() - today.getTime()) / 86400000)
  if (diff < 0)   return { n: diff, label: 'Expiré',       color: '#4a4740' }
  if (diff === 0) return { n: 0,    label: "Aujourd'hui!",  color: '#e05454' }
  if (diff === 1) return { n: 1,    label: 'Demain',        color: '#e05454' }
  if (diff <= 3)  return { n: diff, label: `${diff}j 🔥`,  color: '#e05454' }
  if (diff <= 7)  return { n: diff, label: `${diff}j ⏳`,  color: '#d4a843' }
  return { n: diff, label: `${diff} jours`, color: '#2ec27e' }
}

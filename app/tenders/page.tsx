import { getTenders, getSecteurs, daysLeft } from '@/lib/api'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import TenderCard from '@/components/TenderCard'
import Link from 'next/link'

interface Props {
  searchParams: { q?: string; s?: string; r?: string; page?: string; sort?: string }
}

export default async function TendersPage({ searchParams }: Props) {
  const page = parseInt(searchParams.page || '1')
  const [{ results, total }, secteurs] = await Promise.all([
    getTenders({ q: searchParams.q, s: searchParams.s, r: searchParams.r, page, limit: 25 }),
    getSecteurs()
  ])
  const pages = Math.ceil(total / 25)

  const sp = (extra?: Record<string,string>) => {
    const p: Record<string,string> = {}
    if (searchParams.q) p.q = searchParams.q
    if (searchParams.s) p.s = searchParams.s
    if (searchParams.r) p.r = searchParams.r
    return new URLSearchParams({...p,...extra}).toString()
  }

  return (
    <>
      <Nav/>
      <main style={{maxWidth:'1200px',margin:'0 auto',padding:'40px 24px'}}>
        {/* Header */}
        <div style={{marginBottom:'32px'}}>
          <div style={{fontFamily:'"JetBrains Mono",monospace',fontSize:'9px',color:'#d4a843',letterSpacing:'2px',marginBottom:'8px'}}>MARCHÉS ACTIFS</div>
          <div style={{fontFamily:'"Playfair Display",serif',fontStyle:'italic',fontSize:'30px',color:'#f0ede8'}}>
            {total.toLocaleString()} marchés disponibles
          </div>
        </div>

        {/* Filters */}
        <form style={{display:'flex',gap:'8px',marginBottom:'24px',flexWrap:'wrap'}}>
          <input name="q" defaultValue={searchParams.q} placeholder="Rechercher un marché…"
            style={{flex:1,minWidth:'200px',maxWidth:'340px',background:'#0c0c14',border:'1.5px solid #1c1c2e',borderRadius:'8px',padding:'10px 14px',color:'#f0ede8',fontSize:'14px',outline:'none'}}/>
          <select name="s" defaultValue={searchParams.s}
            style={{width:'200px',background:'#0c0c14',border:'1.5px solid #1c1c2e',borderRadius:'8px',padding:'10px 14px',color:'#f0ede8',fontSize:'14px',outline:'none'}}
            onChange={e=>{const f=e.target.form; if(f) f.submit()}}>
            <option value="">Tous les secteurs</option>
            {secteurs.map(s => <option key={s.secteur} value={s.secteur}>{s.secteur} ({s.cnt})</option>)}
          </select>
          <button type="submit" style={{padding:'10px 20px',borderRadius:'8px',fontSize:'14px',fontWeight:600,color:'#000',background:'#d4a843',border:'none',cursor:'pointer'}}>
            Filtrer
          </button>
          {(searchParams.q || searchParams.s) && (
            <Link href="/tenders" style={{padding:'10px 16px',borderRadius:'8px',fontSize:'14px',fontWeight:600,color:'#c8c4bc',border:'1.5px solid #252538',textDecoration:'none'}}>
              ✕ Effacer
            </Link>
          )}
        </form>

        {/* Results */}
        {results.length > 0 ? (
          <div style={{display:'flex',flexDirection:'column',gap:'8px'}}>
            {results.map(t => <TenderCard key={t.id} t={t}/>)}
          </div>
        ) : (
          <div style={{textAlign:'center',padding:'80px',color:'#4a4740'}}>
            <div style={{fontSize:'36px',marginBottom:'16px'}}>📋</div>
            <div style={{fontSize:'16px',color:'#8a8680',marginBottom:'8px'}}>Aucun marché trouvé</div>
            <div style={{fontSize:'13px'}}>Modifiez vos filtres ou attendez le prochain scan</div>
          </div>
        )}

        {/* Pagination */}
        {pages > 1 && (
          <div style={{display:'flex',gap:'6px',justifyContent:'center',marginTop:'32px',flexWrap:'wrap'}}>
            {page > 1 && <Link href={`/tenders?${sp({page:String(page-1)})}`} style={pagBtn}>← Préc.</Link>}
            {Array.from({length:Math.min(pages,7)},(_,i)=>{
              const pp = page <= 4 ? i+1 : page - 3 + i
              if(pp < 1 || pp > pages) return null
              return <Link key={pp} href={`/tenders?${sp({page:String(pp)})}`}
                style={{...pagBtn, ...(pp===page ? {background:'#d4a843',color:'#000',borderColor:'#d4a843',fontWeight:700} : {})}}>
                {pp}
              </Link>
            })}
            {page < pages && <Link href={`/tenders?${sp({page:String(page+1)})}`} style={pagBtn}>Suiv. →</Link>}
          </div>
        )}
      </main>
      <Footer year={new Date().getFullYear()}/>
    </>
  )
}

const pagBtn: React.CSSProperties = {
  padding:'7px 12px',borderRadius:'6px',fontSize:'12px',textDecoration:'none',
  border:'1px solid #1c1c2e',background:'#0c0c14',color:'#8a8680',
}

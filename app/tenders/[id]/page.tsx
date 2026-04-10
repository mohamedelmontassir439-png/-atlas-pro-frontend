import { getTender, getTenders, daysLeft } from '@/lib/api'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import TenderCard from '@/components/TenderCard'
import Link from 'next/link'
import { notFound } from 'next/navigation'

export default async function TenderDetail({ params }: { params: { id: string } }) {
  const { ok, tender: t } = await getTender(params.id)
  if (!ok || !t) notFound()

  const { results: related } = await getTenders({ s: t.secteur, limit: 4 })
  const dl = daysLeft(t.date_limite)

  return (
    <>
      <Nav/>
      <main style={{maxWidth:'1100px',margin:'0 auto',padding:'40px 24px'}}>
        <Link href="/tenders" style={{display:'inline-flex',alignItems:'center',gap:'6px',fontFamily:'"JetBrains Mono",monospace',fontSize:'10px',color:'#4a4740',textDecoration:'none',marginBottom:'24px',letterSpacing:'1px'}}>
          ← RETOUR AUX MARCHÉS
        </Link>

        <div style={{display:'grid',gridTemplateColumns:'1fr 300px',gap:'24px'}}>
          {/* LEFT */}
          <div>
            <div style={{background:'#0c0c14',border:'1px solid #1c1c2e',borderRadius:'12px',padding:'28px',marginBottom:'16px'}}>
              <div style={{display:'flex',gap:'8px',flexWrap:'wrap',marginBottom:'20px'}}>
                <span style={{padding:'3px 10px',borderRadius:'99px',fontSize:'10px',fontWeight:700,background:'rgba(212,168,67,.1)',color:'#d4a843',border:'1px solid rgba(212,168,67,.2)'}}>{t.secteur}</span>
                {t.region && <span style={{padding:'3px 10px',borderRadius:'99px',fontSize:'10px',background:'#11111c',color:'#4a4740'}}>{t.region}</span>}
              </div>

              <h1 style={{fontFamily:'"Playfair Display",serif',fontStyle:'italic',fontSize:'clamp(18px,3vw,26px)',fontWeight:400,color:'#f0ede8',lineHeight:1.45,marginBottom:'24px'}}>
                {t.objet}
              </h1>

              {/* Deadline badge */}
              {dl.label && (
                <div style={{padding:'12px 18px',borderRadius:'8px',marginBottom:'20px',fontSize:'13px',fontWeight:600,
                  background:dl.n<=7?'rgba(224,84,84,.06)':'rgba(46,194,126,.05)',
                  border:`1px solid ${dl.n<=7?'rgba(224,84,84,.2)':'rgba(46,194,126,.15)'}`,
                  color:dl.color}}>
                  ⏱ {dl.label} {dl.n >= 0 && t.date_limite && `— Date limite: ${t.date_limite}`}
                </div>
              )}

              {/* Info grid */}
              <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'1px',background:'#1c1c2e',border:'1px solid #1c1c2e',borderRadius:'8px',overflow:'hidden',marginBottom:'20px'}}>
                {[
                  ['🏢 Acheteur',    t.acheteur||'—',        '#c8c4bc'],
                  ['🏷 Secteur',     t.secteur,               '#d4a843'],
                  ['📅 Publication', t.date_publication||'—', '#8a8680'],
                  ['⏰ Date limite', t.date_limite||'—',      '#e05454'],
                  ['💰 Montant',     t.montant||'—',          '#2ec27e'],
                  ['👁 Vues',        String(t.views||0),      '#8a8680'],
                ].map(([label,val,color]) => (
                  <div key={label} style={{background:'#0c0c14',padding:'14px 18px'}}>
                    <div style={{fontFamily:'"JetBrains Mono",monospace',fontSize:'9px',color:'#4a4740',letterSpacing:'1px',textTransform:'uppercase',marginBottom:'6px'}}>{label}</div>
                    <div style={{fontSize:'13px',fontWeight:500,color}}>{val.slice(0,80)}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Related */}
            {related.filter(r=>r.id!==t.id).slice(0,3).length > 0 && (
              <div>
                <div style={{fontFamily:'"JetBrains Mono",monospace',fontSize:'9px',color:'#4a4740',letterSpacing:'2px',textTransform:'uppercase',marginBottom:'14px'}}>
                  MARCHÉS SIMILAIRES
                </div>
                <div style={{display:'flex',flexDirection:'column',gap:'8px'}}>
                  {related.filter(r=>r.id!==t.id).slice(0,3).map(r=><TenderCard key={r.id} t={r}/>)}
                </div>
              </div>
            )}
          </div>

          {/* RIGHT / STICKY */}
          <div style={{position:'sticky',top:'80px',alignSelf:'start'}}>
            <div style={{background:'#0c0c14',border:'1px solid #1c1c2e',borderRadius:'12px',padding:'20px',marginBottom:'14px'}}>
              <a href={t.url} target="_blank" rel="noopener" style={{display:'block',padding:'12px 20px',borderRadius:'8px',fontSize:'14px',fontWeight:600,textDecoration:'none',color:'#000',background:'#d4a843',textAlign:'center',marginBottom:'10px'}}>
                Voir sur marchespublics ↗
              </a>
              <Link href="/register" style={{display:'block',padding:'10px 20px',borderRadius:'8px',fontSize:'13px',fontWeight:600,textDecoration:'none',color:'#c8c4bc',border:'1.5px solid #252538',textAlign:'center'}}>
                🔔 Activer les alertes
              </Link>
            </div>
            <div style={{background:'rgba(212,168,67,.05)',border:'1px solid rgba(212,168,67,.2)',borderRadius:'12px',padding:'20px'}}>
              <div style={{fontSize:'13px',fontWeight:600,color:'#d4a843',marginBottom:'8px'}}>📲 Alerte automatique</div>
              <div style={{fontSize:'12px',color:'#8a8680',lineHeight:1.65,marginBottom:'14px'}}>
                Recevez les prochains marchés {t.secteur} par Email & Telegram.
              </div>
              <Link href="/register" style={{display:'block',padding:'10px 20px',borderRadius:'8px',fontSize:'13px',fontWeight:600,textDecoration:'none',color:'#000',background:'#d4a843',textAlign:'center'}}>
                Créer mon alerte
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer year={new Date().getFullYear()}/>
    </>
  )
}

import { getStats, getSecteurs, getTenders } from '@/lib/api'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import TenderCard from '@/components/TenderCard'
import Link from 'next/link'

export default async function Home() {
  const [stats, sectors, { results: recent }] = await Promise.all([
    getStats(), getSecteurs(), getTenders({ limit: 9 })
  ])

  return (
    <>
      <Nav />
      <main>
        {/* HERO */}
        <section style={{padding:'90px 0 80px',position:'relative',overflow:'hidden'}}>
          <div style={{position:'absolute',inset:0,background:'radial-gradient(ellipse 90% 70% at 50% 0%,rgba(212,168,67,.06) 0%,transparent 65%)',pointerEvents:'none'}}/>
          <div style={{maxWidth:'1200px',margin:'0 auto',padding:'0 24px'}}>
            <div style={{display:'grid',gridTemplateColumns:'1fr 400px',gap:'64px',alignItems:'center'}}>
              <div>
                <div style={{display:'inline-flex',alignItems:'center',gap:'8px',padding:'6px 16px',background:'rgba(212,168,67,.05)',border:'1px solid rgba(212,168,67,.2)',borderRadius:'99px',fontFamily:'"JetBrains Mono",monospace',fontSize:'10px',color:'#d4a843',letterSpacing:'1.5px',marginBottom:'28px'}}>
                  <span style={{display:'inline-block',width:'6px',height:'6px',background:'#2ec27e',borderRadius:'50%',animation:'pulse 2s infinite'}}/>
                  SCAN EN TEMPS RÉEL · 10 SOURCES
                </div>

                <h1 style={{fontFamily:'"Playfair Display",Georgia,serif',fontSize:'clamp(36px,4.5vw,60px)',fontWeight:700,color:'#f0ede8',lineHeight:1.12,marginBottom:'20px'}}>
                  Le portail de référence<br/>
                  des <em style={{color:'#d4a843',fontStyle:'italic'}}>marchés publics</em><br/>
                  au Maroc
                </h1>

                <p style={{fontSize:'17px',color:'#8a8680',lineHeight:1.8,maxWidth:'500px',marginBottom:'36px'}}>
                  ATLAS PRO surveille <strong style={{color:'#c8c4bc'}}>10 sources officielles</strong> en continu et vous alerte dès qu'un marché correspond à votre secteur.
                </p>

                <div style={{display:'flex',gap:'12px',flexWrap:'wrap',marginBottom:'32px'}}>
                  <Link href="/register" style={{display:'inline-flex',alignItems:'center',padding:'14px 32px',borderRadius:'8px',fontSize:'15px',fontWeight:600,textDecoration:'none',color:'#000',background:'#d4a843'}}>
                    Accès d'essai gratuit →
                  </Link>
                  <Link href="/tenders" style={{display:'inline-flex',alignItems:'center',padding:'14px 28px',borderRadius:'8px',fontSize:'15px',fontWeight:600,textDecoration:'none',color:'#c8c4bc',border:'1.5px solid #252538'}}>
                    Explorer les marchés
                  </Link>
                </div>

                <div style={{display:'flex',gap:'20px',fontSize:'12px',color:'#4a4740'}}>
                  <span>✅ Gratuit 14 jours</span>
                  <span>✅ Sans carte bancaire</span>
                  <span>✅ Email + Telegram</span>
                </div>
              </div>

              {/* Stats Box */}
              <div style={{background:'#0c0c14',border:'1px solid #1c1c2e',borderRadius:'20px',padding:'32px'}}>
                <div style={{fontFamily:'"JetBrains Mono",monospace',fontSize:'9px',color:'#4a4740',letterSpacing:'2px',marginBottom:'20px'}}>
                  STATISTIQUES EN DIRECT
                </div>
                {[
                  { n: stats.tenders, label: 'Marchés actifs en base', delta: `↑ ${stats.today} publiés aujourd'hui` },
                  { n: 10,           label: 'Sources surveillées',     delta: 'marchespublics · ONDA · ONEE · IAM...' },
                  { n: stats.members, label: 'Entreprises inscrites',   delta: '↑ Croissance continue' },
                ].map((item, i) => (
                  <div key={i} style={{padding:'18px 0',borderBottom: i < 2 ? '1px solid #1c1c2e' : 'none'}}>
                    <div style={{fontFamily:'"Playfair Display",serif',fontStyle:'italic',fontSize:'42px',color:'#d4a843',lineHeight:1,fontWeight:700}}>
                      {item.n?.toLocaleString()}
                    </div>
                    <div style={{fontFamily:'"JetBrains Mono",monospace',fontSize:'9px',color:'#4a4740',letterSpacing:'1.5px',textTransform:'uppercase',marginTop:'4px'}}>
                      {item.label}
                    </div>
                    <div style={{fontSize:'11px',color:'#2ec27e',fontFamily:'"JetBrains Mono",monospace',marginTop:'4px'}}>
                      {item.delta}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SOURCES STRIP */}
        <div style={{background:'#0c0c14',borderTop:'1px solid #1c1c2e',borderBottom:'1px solid #1c1c2e',padding:'20px 0'}}>
          <div style={{maxWidth:'1200px',margin:'0 auto',padding:'0 24px',display:'flex',gap:'32px',flexWrap:'wrap',alignItems:'center',fontSize:'13px',color:'#8a8680'}}>
            {['🏛 marchespublics.gov.ma','✈ ONDA — Aéroports','⚡ ONEE — Électricité','🚆 ONCF — Train','📺 SNRT','📰 Le Matin'].map(s => (
              <span key={s} style={{display:'flex',alignItems:'center',gap:'6px'}}>{s}</span>
            ))}
          </div>
        </div>

        {/* RECENT TENDERS */}
        {recent.length > 0 && (
          <section style={{padding:'72px 0'}}>
            <div style={{maxWidth:'1200px',margin:'0 auto',padding:'0 24px'}}>
              <div style={{display:'flex',alignItems:'flex-end',justifyContent:'space-between',marginBottom:'40px'}}>
                <div>
                  <div style={{fontFamily:'"JetBrains Mono",monospace',fontSize:'10px',color:'#d4a843',letterSpacing:'2.5px',textTransform:'uppercase',marginBottom:'10px'}}>
                    DERNIÈRES PUBLICATIONS
                  </div>
                  <h2 style={{fontFamily:'"Playfair Display",serif',fontSize:'clamp(26px,3vw,38px)',color:'#f0ede8',fontWeight:600}}>
                    Marchés récemment publiés
                  </h2>
                </div>
                <Link href="/tenders" style={{padding:'10px 20px',borderRadius:'8px',fontSize:'14px',fontWeight:600,textDecoration:'none',color:'#c8c4bc',border:'1.5px solid #252538'}}>
                  Voir tous →
                </Link>
              </div>
              <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:'16px'}}>
                {recent.map(t => <TenderCard key={t.id} t={t}/>)}
              </div>
            </div>
          </section>
        )}

        {/* SECTORS */}
        <section style={{padding:'0 0 72px'}}>
          <div style={{maxWidth:'1200px',margin:'0 auto',padding:'0 24px'}}>
            <div style={{fontFamily:'"JetBrains Mono",monospace',fontSize:'10px',color:'#d4a843',letterSpacing:'2.5px',textTransform:'uppercase',marginBottom:'12px'}}>SECTEURS</div>
            <h2 style={{fontFamily:'"Playfair Display",serif',fontSize:'clamp(26px,3vw,38px)',color:'#f0ede8',fontWeight:600,marginBottom:'32px'}}>
              Marchés par secteur d'activité
            </h2>
            <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:'10px'}}>
              {sectors.map(s => (
                <Link key={s.secteur} href={`/tenders?s=${encodeURIComponent(s.secteur)}`} style={{
                  background:'#0c0c14',border:'1px solid #1c1c2e',borderRadius:'8px',
                  padding:'16px 20px',display:'flex',alignItems:'center',justifyContent:'space-between',
                  textDecoration:'none',transition:'all .15s',
                }}
                onMouseEnter={e=>(e.currentTarget as HTMLElement).style.borderColor='#d4a843'}
                onMouseLeave={e=>(e.currentTarget as HTMLElement).style.borderColor='#1c1c2e'}>
                  <span style={{fontSize:'14px',color:'#c8c4bc',fontWeight:500}}>{s.secteur}</span>
                  <span style={{fontFamily:'"JetBrains Mono",monospace',fontSize:'11px',color:'#d4a843',fontWeight:700,background:'rgba(212,168,67,.08)',padding:'2px 8px',borderRadius:'99px'}}>
                    {s.cnt}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section style={{background:'linear-gradient(135deg,rgba(212,168,67,.06),transparent)',borderTop:'1px solid rgba(212,168,67,.15)',borderBottom:'1px solid rgba(212,168,67,.15)',padding:'72px 0',textAlign:'center'}}>
          <div style={{maxWidth:'600px',margin:'0 auto',padding:'0 24px'}}>
            <h2 style={{fontFamily:'"Playfair Display",serif',fontStyle:'italic',fontSize:'clamp(28px,3.5vw,44px)',color:'#f0ede8',marginBottom:'14px'}}>
              Ne ratez plus aucune opportunité
            </h2>
            <p style={{color:'#8a8680',fontSize:'16px',marginBottom:'28px'}}>
              Inscription gratuite · 14 jours d'essai · Email & Telegram · Sans engagement
            </p>
            <Link href="/register" style={{display:'inline-flex',alignItems:'center',padding:'16px 40px',borderRadius:'8px',fontSize:'16px',fontWeight:600,textDecoration:'none',color:'#000',background:'#d4a843'}}>
              Créer mon accès gratuit →
            </Link>
          </div>
        </section>
      </main>
      <Footer year={new Date().getFullYear()}/>
      <style>{`@keyframes pulse{0%,100%{opacity:1}50%{opacity:.3}}`}</style>
    </>
  )
}

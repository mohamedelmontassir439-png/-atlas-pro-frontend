import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import Link from 'next/link'

const PLANS = [
  { name:'Gratuit', price:0, period:'Pour toujours', cta:'Commencer gratuitement', ctaHref:'/register', featured:false,
    features:['15 marchés/jour','Recherche & filtres','Favoris illimités','Email basique'],
    missing:['Alertes Telegram','Alertes illimitées','Accès API','Export CSV'] },
  { name:'Pro', price:99, period:'MAD / mois', cta:'Essai 14 jours gratuit →', ctaHref:'/register', featured:true,
    features:['Marchés illimités','Email HTML complet','Alertes Telegram instantanées','16 secteurs','API REST'],
    missing:['Export CSV'] },
  { name:'Business', price:299, period:'MAD / mois', cta:'Contacter les ventes', ctaHref:'mailto:contact@atlaspro.ma', featured:false,
    features:['Tout le plan Pro','Export CSV illimité','Multi-utilisateurs','Rapport hebdomadaire','Support prioritaire'],
    missing:[] },
]

export default function Tarifs() {
  return (
    <>
      <Nav/>
      <main>
        <div style={{textAlign:'center',padding:'72px 24px 52px'}}>
          <div style={{fontFamily:'"JetBrains Mono",monospace',fontSize:'10px',color:'#d4a843',letterSpacing:'2.5px',marginBottom:'12px'}}>TARIFS</div>
          <h1 style={{fontFamily:'"Playfair Display",serif',fontSize:'clamp(36px,5vw,60px)',color:'#f0ede8',marginBottom:'14px'}}>
            Simple & transparent
          </h1>
          <p style={{color:'#8a8680',fontSize:'16px'}}>Commencez gratuitement. Passez au plan Pro quand vous êtes prêt.</p>
        </div>

        <div style={{maxWidth:'960px',margin:'0 auto',padding:'0 24px 80px',display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:'16px'}}>
          {PLANS.map(plan => (
            <div key={plan.name} style={{
              background: plan.featured ? 'linear-gradient(135deg,rgba(212,168,67,.06),#0c0c14)' : '#0c0c14',
              border: `1px solid ${plan.featured ? '#d4a843' : '#1c1c2e'}`,
              borderRadius:'16px', padding:'32px', position:'relative',
            }}>
              {plan.featured && (
                <div style={{position:'absolute',top:'-12px',left:'50%',transform:'translateX(-50%)',background:'#d4a843',color:'#000',padding:'4px 16px',borderRadius:'99px',fontSize:'10px',fontWeight:700,letterSpacing:'1px',whiteSpace:'nowrap'}}>
                  ⭐ LE PLUS POPULAIRE
                </div>
              )}
              <div style={{fontFamily:'"JetBrains Mono",monospace',fontSize:'10px',color:'#4a4740',letterSpacing:'2px',textTransform:'uppercase',marginBottom:'10px'}}>{plan.name}</div>
              <div style={{fontFamily:'"Playfair Display",serif',fontStyle:'italic',fontSize:'48px',color:plan.featured?'#d4a843':'#f0ede8',lineHeight:1,marginBottom:'6px'}}>{plan.price}</div>
              <div style={{fontSize:'12px',color:'#4a4740',marginBottom:'24px'}}>{plan.period}</div>
              <ul style={{listStyle:'none',display:'flex',flexDirection:'column',gap:'10px',marginBottom:'28px'}}>
                {plan.features.map(f => (
                  <li key={f} style={{fontSize:'13px',color:'#8a8680',display:'flex',alignItems:'center',gap:'8px'}}>
                    <span style={{color:'#2ec27e',fontWeight:700}}>✓</span>{f}
                  </li>
                ))}
                {plan.missing.map(f => (
                  <li key={f} style={{fontSize:'13px',color:'#4a4740',display:'flex',alignItems:'center',gap:'8px'}}>
                    <span>✕</span>{f}
                  </li>
                ))}
              </ul>
              <a href={plan.ctaHref} style={{display:'block',padding:'12px 20px',borderRadius:'8px',fontSize:'14px',fontWeight:600,textDecoration:'none',textAlign:'center',
                color: plan.featured ? '#000' : '#c8c4bc',
                background: plan.featured ? '#d4a843' : 'transparent',
                border: plan.featured ? 'none' : '1.5px solid #252538'}}>
                {plan.cta}
              </a>
            </div>
          ))}
        </div>

        {/* Payment methods */}
        <div style={{maxWidth:'680px',margin:'0 auto 80px',padding:'0 24px'}}>
          <div style={{background:'#0c0c14',border:'1px solid #1c1c2e',borderRadius:'12px',padding:'28px',textAlign:'center'}}>
            <div style={{fontSize:'20px',marginBottom:'12px'}}>💳</div>
            <h3 style={{fontSize:'15px',fontWeight:600,color:'#f0ede8',marginBottom:'8px'}}>Paiement facile & sécurisé</h3>
            <p style={{fontSize:'13px',color:'#8a8680',lineHeight:1.7,marginBottom:'16px'}}>
              Virements CIH, Attijariwafa, Banque Populaire · CIH Money · Cash Plus · Facture fournie
            </p>
            <div style={{display:'flex',gap:'8px',justifyContent:'center',flexWrap:'wrap'}}>
              {['🏦 Virement','📱 CIH Money','💵 Cash Plus','📧 Facture'].map(m=>(
                <span key={m} style={{padding:'4px 12px',borderRadius:'99px',fontSize:'11px',background:'#11111c',color:'#8a8680',border:'1px solid #1c1c2e'}}>{m}</span>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer year={new Date().getFullYear()}/>
    </>
  )
}

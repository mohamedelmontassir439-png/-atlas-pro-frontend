const SECTEURS = ['Travaux BTP','IT & Télécoms','Santé & Médical','Transport','Énergie','Hydraulique']

export default function Footer({ year = 2024 }: { year?: number }) {
  return (
    <footer style={{background:'#0c0c14',borderTop:'1px solid #1c1c2e',marginTop:'80px'}}>
      <div style={{maxWidth:'1200px',margin:'0 auto',padding:'56px 24px 20px'}}>
        <div style={{display:'grid',gridTemplateColumns:'2fr 1fr 1fr 1fr',gap:'40px',marginBottom:'40px'}}>
          <div>
            <div style={{fontFamily:'"Playfair Display",serif',fontStyle:'italic',fontSize:'32px',color:'#d4a843'}}>
              Atlas<span style={{color:'#4a4740',fontSize:'24px'}}>Pro</span>
            </div>
            <div style={{fontSize:'13px',color:'#4a4740',lineHeight:1.8,marginTop:'10px',maxWidth:'240px'}}>
              Veille marchés publics & privés Maroc. 10 sources surveillées en temps réel.
            </div>
            <a href="mailto:contact@atlaspro.ma" style={{display:'block',fontSize:'12px',color:'#8a8680',marginTop:'16px'}}>
              ✉ contact@atlaspro.ma
            </a>
          </div>
          <div>
            <div style={{fontFamily:'"JetBrains Mono",monospace',fontSize:'9px',color:'#d4a843',letterSpacing:'2px',textTransform:'uppercase',marginBottom:'16px'}}>Secteurs</div>
            <div style={{display:'flex',flexDirection:'column',gap:'8px'}}>
              {SECTEURS.map(s => (
                <a key={s} href={`/tenders?s=${encodeURIComponent(s)}`} style={{fontSize:'13px',color:'#4a4740',textDecoration:'none'}}>
                  {s}
                </a>
              ))}
            </div>
          </div>
          <div>
            <div style={{fontFamily:'"JetBrains Mono",monospace',fontSize:'9px',color:'#d4a843',letterSpacing:'2px',textTransform:'uppercase',marginBottom:'16px'}}>Services</div>
            <div style={{display:'flex',flexDirection:'column',gap:'8px'}}>
              {[['Portail marchés','/tenders'],['Nos offres','/tarifs'],['Accès gratuit','/register'],['API REST','/api/v1/stats']].map(([l,h]) => (
                <a key={h} href={h} style={{fontSize:'13px',color:'#4a4740',textDecoration:'none'}}>{l}</a>
              ))}
            </div>
          </div>
          <div>
            <div style={{fontFamily:'"JetBrains Mono",monospace',fontSize:'9px',color:'#d4a843',letterSpacing:'2px',textTransform:'uppercase',marginBottom:'16px'}}>Sources</div>
            <div style={{display:'flex',flexDirection:'column',gap:'8px'}}>
              {['marchespublics.gov.ma','ONDA — Aéroports','ONEE — Électricité','ONCF — Train','SNRT','Le Matin'].map(s => (
                <span key={s} style={{fontSize:'12px',color:'#4a4740'}}>{s}</span>
              ))}
            </div>
          </div>
        </div>
        <div style={{borderTop:'1px solid #1c1c2e',paddingTop:'16px',display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <div style={{fontFamily:'"JetBrains Mono",monospace',fontSize:'11px',color:'#4a4740'}}>
            © {year} ATLAS PRO · Tous droits réservés
          </div>
          <div style={{display:'flex',gap:'16px'}}>
            {['LinkedIn','Twitter','Facebook'].map(s => (
              <a key={s} href="#" style={{fontSize:'12px',color:'#4a4740',textDecoration:'none'}}>{s}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import Link from 'next/link'

const API   = process.env.API_URL || 'https://web-production-b4ae4.up.railway.app'
const SECTS = ['Travaux BTP','IT & Télécoms','Santé & Médical','Transport & Véhicules','Services Généraux','Études & Conseil','Formation','Restauration','Communication','Énergie','Hydraulique','Mobilier','Agriculture','Environnement']

const inp: React.CSSProperties = {
  width:'100%',background:'#0c0c14',border:'1.5px solid #1c1c2e',borderRadius:'8px',
  padding:'10px 14px',color:'#f0ede8',fontSize:'14px',outline:'none'
}

export default function Register() {
  return (
    <>
      <Nav/>
      <main style={{maxWidth:'560px',margin:'0 auto',padding:'60px 24px'}}>
        <div style={{textAlign:'center',marginBottom:'36px'}}>
          <div style={{fontFamily:'"JetBrains Mono",monospace',fontSize:'9px',color:'#d4a843',letterSpacing:'2px',marginBottom:'12px'}}>CRÉER UN COMPTE</div>
          <h1 style={{fontFamily:'"Playfair Display",serif',fontStyle:'italic',fontSize:'30px',color:'#f0ede8'}}>Commencer gratuitement</h1>
          <p style={{color:'#8a8680',fontSize:'13px',marginTop:'8px'}}>14 jours d'essai · Aucune carte requise</p>
        </div>
        <form action={`${API}/register`} method="post" style={{display:'flex',flexDirection:'column',gap:'16px'}}>
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'14px'}}>
            <div><label style={lbl}>Nom complet</label><input name="nom" style={inp} placeholder="Mohamed Alaoui"/></div>
            <div><label style={lbl}>Email *</label><input name="email" type="email" required style={inp} placeholder="email@entreprise.ma"/></div>
          </div>
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'14px'}}>
            <div><label style={lbl}>Téléphone</label><input name="phone" style={inp} placeholder="+212 6xx xxxxxx"/></div>
            <div><label style={lbl}>Entreprise</label><input name="company" style={inp} placeholder="Nom de votre société"/></div>
          </div>
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'14px'}}>
            <div><label style={lbl}>Mot de passe *</label><input name="pw" type="password" required minLength={8} style={inp} placeholder="Min. 8 caractères"/></div>
            <div><label style={lbl}>Confirmer *</label><input name="pw2" type="password" required style={inp} placeholder="Répéter"/></div>
          </div>
          <div>
            <label style={{...lbl,display:'block',marginBottom:'10px'}}>Vos secteurs d'activité</label>
            <div style={{display:'flex',flexWrap:'wrap',gap:'7px'}}>
              {SECTS.map(s=>(
                <label key={s} style={{display:'inline-flex',alignItems:'center',gap:'6px',padding:'6px 12px',background:'#0c0c14',border:'1px solid #1c1c2e',borderRadius:'99px',cursor:'pointer',fontSize:'11px',color:'#8a8680'}}>
                  <input type="checkbox" name="secteurs_sel" value={s} style={{accentColor:'#d4a843'}}/>{s}
                </label>
              ))}
            </div>
          </div>
          <button type="submit" style={{padding:'13px',borderRadius:'8px',fontSize:'14px',fontWeight:600,color:'#000',background:'#d4a843',border:'none',cursor:'pointer',marginTop:'4px'}}>
            Créer mon compte →
          </button>
          <p style={{textAlign:'center',fontSize:'12px',color:'#4a4740'}}>
            Déjà inscrit ? <Link href="/login" style={{color:'#d4a843',textDecoration:'none'}}>Se connecter</Link>
          </p>
        </form>
      </main>
      <Footer year={new Date().getFullYear()}/>
    </>
  )
}
const lbl: React.CSSProperties = {display:'block',fontSize:'11px',fontWeight:600,color:'#8a8680',letterSpacing:'.8px',textTransform:'uppercase',marginBottom:'6px'}

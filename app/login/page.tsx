import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import Link from 'next/link'

const API = process.env.API_URL || 'https://web-production-b4ae4.up.railway.app'

export default function Login() {
  return (
    <>
      <Nav/>
      <main style={{maxWidth:'400px',margin:'0 auto',padding:'72px 24px'}}>
        <div style={{textAlign:'center',marginBottom:'36px'}}>
          <div style={{fontFamily:'"JetBrains Mono",monospace',fontSize:'9px',color:'#d4a843',letterSpacing:'2px',marginBottom:'12px'}}>CONNEXION</div>
          <h1 style={{fontFamily:'"Playfair Display",serif',fontStyle:'italic',fontSize:'28px',color:'#f0ede8'}}>Bon retour</h1>
        </div>
        <form action={`${API}/login`} method="post" style={{display:'flex',flexDirection:'column',gap:'16px'}}>
          <div style={{display:'flex',flexDirection:'column',gap:'6px'}}>
            <label style={{fontSize:'11px',fontWeight:600,color:'#8a8680',letterSpacing:'.8px',textTransform:'uppercase'}}>Email</label>
            <input name="email" type="email" required autoFocus style={inputStyle} placeholder="votre@email.ma"/>
          </div>
          <div style={{display:'flex',flexDirection:'column',gap:'6px'}}>
            <label style={{fontSize:'11px',fontWeight:600,color:'#8a8680',letterSpacing:'.8px',textTransform:'uppercase'}}>Mot de passe</label>
            <input name="pw" type="password" required style={inputStyle} placeholder="••••••••"/>
          </div>
          <button type="submit" style={{padding:'13px',borderRadius:'8px',fontSize:'14px',fontWeight:600,color:'#000',background:'#d4a843',border:'none',cursor:'pointer'}}>
            Se connecter →
          </button>
          <p style={{textAlign:'center',fontSize:'12px',color:'#4a4740'}}>
            Pas encore de compte ? <Link href="/register" style={{color:'#d4a843',textDecoration:'none'}}>S'inscrire gratuitement</Link>
          </p>
        </form>
      </main>
      <Footer year={new Date().getFullYear()}/>
    </>
  )
}

const inputStyle: React.CSSProperties = {
  width:'100%', background:'#0c0c14', border:'1.5px solid #1c1c2e', borderRadius:'8px',
  padding:'10px 14px', color:'#f0ede8', fontSize:'14px', outline:'none',
}

'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Nav() {
  const path = usePathname()
  const active = (href: string) =>
    path === href || (href !== '/' && path.startsWith(href))
      ? 'text-gold border-b border-gold' : 'text-t3 hover:text-t1'

  return (
    <>
      {/* Topbar */}
      <div style={{background:'#0c0c14',borderBottom:'1px solid #1c1c2e',padding:'0 32px',height:'38px',display:'flex',alignItems:'center',justifyContent:'space-between',fontSize:'12px',color:'#4a4740'}}>
        <div style={{display:'flex',gap:'20px',alignItems:'center'}}>
          <span style={{display:'flex',alignItems:'center',gap:'6px'}}>
            <span style={{display:'inline-block',width:'6px',height:'6px',background:'#2ec27e',borderRadius:'50%',animation:'pulse 2s infinite'}}/>
            Scan en temps réel · marchespublics.gov.ma + 9 sources
          </span>
        </div>
        <div style={{display:'flex',gap:'16px'}}>
          <a href="mailto:contact@atlaspro.ma" style={{color:'#8a8680'}}>✉ contact@atlaspro.ma</a>
        </div>
      </div>

      {/* Nav */}
      <nav style={{position:'sticky',top:0,zIndex:200,background:'rgba(7,7,12,.95)',backdropFilter:'blur(24px)',borderBottom:'1px solid #1c1c2e',height:'66px',display:'flex',alignItems:'center',padding:'0 32px',gap:'0'}}>
        <Link href="/" style={{display:'flex',alignItems:'baseline',gap:'10px',marginRight:'40px',textDecoration:'none'}}>
          <span style={{fontFamily:'"Playfair Display",Georgia,serif',fontStyle:'italic',fontSize:'28px',color:'#d4a843',lineHeight:1}}>Atlas</span>
          <span style={{fontFamily:'"Playfair Display",Georgia,serif',fontStyle:'italic',fontSize:'20px',color:'#8a8680',lineHeight:1}}>Pro</span>
          <span style={{fontFamily:'"JetBrains Mono",monospace',fontSize:'8px',color:'#4a4740',letterSpacing:'2px',textTransform:'uppercase'}}>Marchés Publics</span>
        </Link>

        <div style={{display:'flex',gap:'2px',flex:1}}>
          {[
            {href:'/',        label:'Accueil'},
            {href:'/tenders', label:'Appels d\'offres'},
            {href:'/tarifs',  label:'Nos offres'},
          ].map(({href,label}) => (
            <Link key={href} href={href} style={{
              padding:'8px 16px', borderRadius:'8px', fontSize:'14px', fontWeight:500,
              textDecoration:'none', color: path===href||(href!=='/'&&path.startsWith(href)) ? '#d4a843' : '#8a8680',
              background: path===href||(href!=='/'&&path.startsWith(href)) ? '#0c0c14' : 'transparent',
              border: path===href||(href!=='/'&&path.startsWith(href)) ? '1px solid #1c1c2e' : '1px solid transparent',
              transition:'all .15s',
            }}>
              {label}
            </Link>
          ))}
        </div>

        <div style={{display:'flex',alignItems:'center',gap:'8px'}}>
          <Link href="/login" style={{
            padding:'7px 14px', borderRadius:'8px', fontSize:'13px', fontWeight:600,
            textDecoration:'none', color:'#c8c4bc',
            background:'transparent', border:'1.5px solid #252538',
          }}>
            Connexion
          </Link>
          <Link href="/register" style={{
            padding:'7px 14px', borderRadius:'8px', fontSize:'13px', fontWeight:600,
            textDecoration:'none', color:'#000', background:'#d4a843',
          }}>
            Essai gratuit →
          </Link>
        </div>
      </nav>
      <style>{`@keyframes pulse{0%,100%{opacity:1}50%{opacity:.3}}`}</style>
    </>
  )
}

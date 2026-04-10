'use client'
import Link from 'next/link'
import { daysLeft, type Tender } from '@/lib/api'

export default function TenderCard({ t }: { t: Tender }) {
  const dl = daysLeft(t.date_limite)
  return (
    <Link href={`/tenders/${t.id}`} style={{
      display:'block', background:'#0c0c14', border:'1px solid #1c1c2e',
      borderRadius:'12px', padding:'20px', textDecoration:'none',
      transition:'all .2s', position:'relative', overflow:'hidden',
    }}
    onMouseEnter={e=>{(e.currentTarget as HTMLElement).style.borderColor='#252538';(e.currentTarget as HTMLElement).style.transform='translateY(-2px)'}}
    onMouseLeave={e=>{(e.currentTarget as HTMLElement).style.borderColor='#1c1c2e';(e.currentTarget as HTMLElement).style.transform='none'}}
    >
      {/* Left accent */}
      <div style={{position:'absolute',left:0,top:0,bottom:0,width:'3px',background:'#d4a843',borderRadius:'3px 0 0 3px'}}/>

      {/* Badges */}
      <div style={{display:'flex',gap:'6px',flexWrap:'wrap',marginBottom:'10px',paddingLeft:'8px'}}>
        <span style={{display:'inline-flex',padding:'3px 9px',borderRadius:'99px',fontSize:'10px',fontWeight:700,background:'rgba(212,168,67,.1)',color:'#d4a843',border:'1px solid rgba(212,168,67,.2)'}}>
          {t.secteur}
        </span>
        {dl.label && dl.n >= 0 && dl.n <= 7 && (
          <span style={{display:'inline-flex',padding:'3px 9px',borderRadius:'99px',fontSize:'10px',fontWeight:700,background:'rgba(224,84,84,.08)',color:dl.color,border:`1px solid rgba(224,84,84,.2)`}}>
            {dl.label}
          </span>
        )}
        {t.region && (
          <span style={{display:'inline-flex',padding:'2px 8px',borderRadius:'4px',fontSize:'10px',background:'#11111c',color:'#4a4740',fontFamily:'"JetBrains Mono",monospace'}}>
            {t.region}
          </span>
        )}
      </div>

      {/* Title */}
      <div style={{fontSize:'14px',fontWeight:600,color:'#f0ede8',lineHeight:1.45,marginBottom:'8px',paddingLeft:'8px'}}>
        {t.objet.slice(0,110)}
      </div>

      {/* Meta */}
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-end',paddingLeft:'8px'}}>
        <div style={{fontSize:'12px',color:'#4a4740'}}>
          {t.acheteur && `🏢 ${t.acheteur.slice(0,50)}`}
        </div>
        <div style={{textAlign:'right'}}>
          {t.date_limite && (
            <div style={{fontFamily:'"JetBrains Mono",monospace',fontSize:'10px',color:dl.n<=3?'#e05454':dl.n<=7?'#d4a843':'#8a8680',fontWeight:600}}>
              ⏰ {t.date_limite}
            </div>
          )}
          {t.montant && (
            <div style={{fontFamily:'"JetBrains Mono",monospace',fontSize:'10px',color:'#d4a843',marginTop:'2px'}}>
              {t.montant.slice(0,30)}
            </div>
          )}
        </div>
      </div>
    </Link>
  )
}

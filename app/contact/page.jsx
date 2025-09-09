"use client";
import { useRouter } from "next/navigation";
export const metadata = { title: "Contact — Suncoast" };
export default function Contact(){
  const router = useRouter();
  function onSubmit(e){ e.preventDefault(); router.push('/thank-you'); }
  return (
    <main className="section">
      <div className="container">
        <h1 className="h1" style={{fontSize:"clamp(28px,5vw,40px)"}}>Contact Us</h1>
        <div className="grid grid-2" style={{marginTop:16}}>
          <form onSubmit={onSubmit} className="card" style={{padding:16}}>
            <div style={{fontWeight:800, fontSize:18, marginBottom:8}}>Send a message</div>
            <div className="grid" style={{gridTemplateColumns:'repeat(auto-fit, minmax(200px,1fr))', gap:12}}>
              <div><label>Name</label><input className="input" required/></div>
              <div><label>Email</label><input className="input" type="email" required/></div>
            </div>
            <div style={{marginTop:12}}><label>Message</label><textarea className="input" rows={5} placeholder="How can we help?" /></div>
            <button className="btn btn-primary" style={{marginTop:12}}>Send</button>
          </form>
          <div className="card" style={{padding:16}}>
            <div className="h2">Our office</div>
            <p>Suncoast Home Lists<br/>123 Seabreeze Ave, Suite 200<br/>Boca Raton, FL 33431</p>
            <p style={{color:'#9fb0c9'}}>Open Mon–Sat • (954) 770-2500</p>
            <img src={"https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?auto=format&fit=crop&w=1200&q=60"} alt="Office" style={{width:"100%", borderRadius:14, marginTop:8}}/>
          </div>
        </div>
      </div>
    </main>
  )
}
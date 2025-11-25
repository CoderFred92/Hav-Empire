import { Crown, MessageCircle, ArrowRight, ChevronLeft, ChevronRight, Star, X } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function App() {
  const wa = "+233558194893"; // ← Your real number
  const eventDate = "2025-12-25";

  // Countdown
  const calculateTimeLeft = () => {
    const diff = +new Date(eventDate) - +new Date();
    return diff > 0 ? {
      days: Math.floor(diff / (1000*60*60*24)),
      hours: Math.floor((diff / (1000*60*60)) % 24),
      minutes: Math.floor((diff / (1000*60)) % 60),
      seconds: Math.floor((diff / 1000) % 60)
    } : { days:0, hours:0, minutes:0, seconds:0 };
  };
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());
  useEffect(() => { const t = setInterval(() => setTimeLeft(calculateTimeLeft()), 1000); return () => clearInterval(t); }, []);

  // Carousel
  const testimonials = [
    { name: "Kwame Boateng", role: "CEO, Sark Events", photo: "/testimonials/1.jpg", text: "Havilah turned our vision into the biggest carnival Ghana has ever seen!" },
    { name: "Ama Serwaa", role: "Food Blogger", photo: "/testimonials/2.jpg", text: "BreakTime Food Festival was pure magic. Best production ever!" },
    { name: "DJ MicSmith", role: "Official DJ", photo: "/testimonials/3.jpg", text: "Professional team, crazy energy. Already booked for 2026!" },
    { name: "Nana Ama McBrown", role: "Brand Ambassador", photo: "/testimonials/4.jpg", text: "These guys don’t play. Pure fire every single time!" }
  ];
  const [slide, setSlide] = useState(0);
  const next = () => setSlide((s) => (s + 1) % testimonials.length);
  const prev = () => setSlide((s) => (s - 1 + testimonials.length) % testimonials.length);
  useEffect(() => { const auto = setInterval(next, 7000); return () => clearInterval(auto); }, []);

  // Lightbox
  const [lightbox, setLightbox] = useState(null);

  const galleries = [
    { title: "Tema Bike Fest", images: ["/gallery/bike1.jpg", "/gallery/bike2.jpg", "/gallery/bike3.jpg"] },
    { title: "BreakTime Food Festival", images: ["/gallery/food1.jpg", "/gallery/food2.jpg"] },
    { title: "Tema Masquerade Carnival", images: ["/gallery/masq1.jpg", "/gallery/masq2.jpg", "/gallery/masq3.jpg"] }
  ];

  return (
    <div style={{ minHeight: "100vh", background: "white", color: "#111", fontFamily: "system-ui, sans-serif" }}>
      {/* WhatsApp */}
      <a href={`https://wa.me/${wa.replace(/\+/g,"")}`} target="_blank" rel="noreferrer"
        style={{position:"fixed",bottom:"20px",right:"20px",zIndex:9999,background:"#25D366",color:"white",borderRadius:"50%",width:"60px",height:"60px",
          display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 8px 25px rgba(0,0,0,0.2)",animation:"bounce 2s infinite"}}>
        <MessageCircle size={32} />
      </a>

      {/* Navbar */}
      <div style={{position:"fixed",top:0,width:"100%",background:"white",boxShadow:"0 4px 20px rgba(0,0,0,0.08)",zIndex:998,borderBottom:"2px solid #D4AF37",padding:"16px 20px",display:"flex",alignItems:"center",gap:"12px"}}>
        <Crown size={40} color="#D4AF37" />
        <h1 style={{fontSize:"32px",fontWeight:"900",background:"linear-gradient(to right,#D4AF37,#9333EA)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>
          Havilah Empire
        </h1>
      </div>

      {/* Hero */}
      <div style={{paddingTop:"100px",minHeight:"100vh",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",textAlign:"center",padding:"20px"}}>
        <h1 style={{fontSize:"48px",fontWeight:"900",lineHeight:"1.1",marginBottom:"20px",color:"#111"}}>
          We Create <span style={{color:"#D4AF37"}}>Legendary</span> Moments
        </h1>
        <p style={{fontSize:"20px",color:"#444",marginBottom:"40px",maxWidth:"600px"}}>
          Tema Bike Fest • BreakTime Food Festival • Masquerade Carnival
        </p>
        <a href={`https://wa.me/${wa.replace(/\+/g,"")}`} style={{background:"green",color:"black",padding:"16px 48px",borderRadius:"50px",fontSize:"22px",fontWeight:"bold",textDecoration:"none"}}>
          Book Your Experience
        </a>
      </div>

      {/* Countdown */}
      <div style={{padding:"80px 20px",textAlign:"center",background:"#f9f9f9"}}>
        <h2 style={{fontSize:"36px",marginBottom:"40px",color:"#111"}}>Next Event In</h2>
        <div style={{display:"flex",justifyContent:"center",gap:"20px",flexWrap:"wrap"}}>
          {Object.entries(timeLeft).map(([u,v])=>(
            <div key={u} style={{background:"white",border:"3px solid #D4AF37",borderRadius:"16px",padding:"16px 24px",minWidth:"90px",boxShadow:"0 10px 30px rgba(212,175,55,0.15)"}}>
              <div style={{fontSize:"48px",fontWeight:"900",color:"#D4AF37"}}>{v}</div>
              <div style={{textTransform:"uppercase",fontSize:"12px",letterSpacing:"2px",color:"#666"}}>{u}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Testimonials Carousel */}
      <div style={{padding:"80px 20px",background:"white"}}>
        <h2 style={{textAlign:"center",fontSize:"42px",marginBottom:"60px",background:"linear-gradient(to right,#D4AF37,#9333EA)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>
          What Legends Say
        </h2>
        <div style={{maxWidth:"1000px",margin:"0 auto",position:"relative",overflow:"hidden"}}>
          <div style={{display:"flex",transition:"transform 0.6s ease",transform:`translateX(-${slide * 100}%)`}}>
            {testimonials.map((t,i)=>(
              <div key={i} style={{minWidth:"100%",padding:"0 10px",boxSizing:"border-box"}}>
                <div style={{background:"white",border:"2px solid #D4AF37",borderRadius:"24px",padding:"32px 24px",textAlign:"center",boxShadow:"0 15px 35px rgba(0,0,0,0.08)"}}>
                  <img src={t.photo} alt={t.name} style={{width:"100px",height:" bilgiler100px",borderRadius:"50%",objectFit:"cover",border:"4px solid #D4AF37",marginBottom:"20px"}} />
                  <div style={{display:"flex",justifyContent:"center",gap:"6px",marginBottom:"20px"}}>
                    {[...Array(5)].map((_,j)=><Star key={j} size={24} fill="#D4AF37" color="#D4AF37" />)}
                  </div>
                  <p style={{fontSize:"18px",fontStyle:"italic",marginBottom:"24px",lineHeight:"1.5",color:"#333"}}>"{t.text}"</p>
                  <h4 style={{color:"#D4AF37",fontSize:"22px",fontWeight:"900"}}>{t.name}</h4>
                  <p style={{color:"#666",fontSize:"16px"}}>{t.role}</p>
                </div>
              </div>
            ))}
          </div>
          <button onClick={prev} style={{position:"absolute",left:"8px",top:"50%",transform:"translateY(-50%)",background:"white",border:"2px solid #D4AF37",borderRadius:"50%",width:"50px",height:"50px",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",boxShadow:"0 4px 15px rgba(0,0,0,0.1)"}}><ChevronLeft size={32} color="#D4AF37" /></button>
          <button onClick={next} style={{position:"absolute",right:"8px",top:"50%",transform:"translateY(-50%)",background:"white",border:"2px solid #D4AF37",borderRadius:"50%",width:"50px",height:"50px",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",boxShadow:"0 4px 15px rgba(0,0,0,0.1)"}}><ChevronRight size={32} color="#D4AF37" /></button>
          <div style={{display:"flex",justifyContent:"center",gap:"10px",marginTop:"30px"}}>
            {testimonials.map((_,i)=><button key={i} onClick={()=>setSlide(i)} style={{width:"12px",height:"12px",borderRadius:"50%",background:i===slide?"#D4AF37":"#ccc",border:"none",cursor:"pointer"}} />)}
          </div>
        </div>
      </div>

      {/* Galleries */}
      <div style={{padding:"80px 20px",background:"white"}}>
        <h2 style={{textAlign:"center",fontSize:"42px",marginBottom:"60px",background:"linear-gradient(to right,#D4AF37,#9333EA)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>
          Our Signature Projects
        </h2>
        {galleries.map((proj, idx) => (
          <div key={idx} style={{marginBottom:"80px",background:"white",border:"3px solid #D4AF37",borderRadius:"24px",overflow:"hidden",boxShadow:"0 15px 40px rgba(212,175,55,0.1)"}}>
            <div style={{padding:"24px",textAlign:"center"}}>
              <h3 style={{fontSize:"28px",color:"#D4AF37",fontWeight:"900"}}>{proj.title}</h3>
            </div>
            <div style={{display:"flex",overflowX:"auto",padding:"16px",gap:"16px",scrollSnapType:"x mandatory"}}>
              {proj.images.map((img, i) => (
                <img key={i} src={img} alt="" onClick={() => setLightbox(img)} 
                  style={{height:"300px",width:"auto",borderRadius:"16px",objectFit:"cover",flexShrink:0,scrollSnapAlign:"center",boxShadow:"0 10px 25px rgba(0,0,0,0.1)",border:"3px solid #D4AF37",cursor:"zoom-in"}} />
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.95)",zIndex:9999,display:"flex",alignItems:"center",justifyContent:"center",padding:"20px"}} onClick={() => setLightbox(null)}>
          <img src={lightbox} style={{maxWidth:"100%",maxHeight:"100%",borderRadius:"16px",border:"6px solid #D4AF37"}} />
          <button style={{position:"absolute",top:"16px",right:"16px",background:"none",border:"none",color:"white",fontSize:"40px"}}><X size={44} /></button>
        </div>
      )}

      <style jsx>{`
        @keyframes bounce {0%,100%{transform:translateY(0)}50%{transform:translateY(-15px)}}
        @media (min-width: 768px) {
          h1 { font-size: 80px !important; }
          h2 { font-size: 52px !important; }
        }
      `}</style>
    </div>
  );
}
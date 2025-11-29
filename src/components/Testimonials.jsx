import React, { useState } from "react";

/**
 * Testimonials component
 * - shows grid of short cards (image, name, short quote)
 * - click "Read story" to open a modal with the full story
 */

const SAMPLE = [
  {
    id: "t1",
    name: "Emma R.",
    role: "Student, Arts College",
    avatar: "https://randomuser.me/api/portraits/women/68.jpg",
    short: "I felt alone during exam season — MindCare helped me find tools and a supportive group.",
    full: "Before MindCare I used to get panic attacks during exam weeks. The mood tracker helped me notice patterns and the forum connected me with others who shared coping techniques. After three months I manage stress much better and even joined a peer group that meets weekly."
  },
  {
    id: "t2",
    name: "Lucas P.",
    role: "Engineering Student",
    avatar: "https://randomuser.me/api/portraits/men/65.jpg",
    short: "Therapy booking was effortless — a caring counselor and flexible slots helped me recover.",
    full: "I booked a counselor through MindCare and the sessions were practical and focused. The counselor taught simple breathing techniques and cognitive exercises that I could use between classes. My sleep improved and I stopped skipping social activities because of anxiety."
  },
  {
    id: "t3",
    name: "Sophia K.",
    role: "First-year Student",
    avatar: "https://randomuser.me/api/portraits/women/72.jpg",
    short: "The community made me feel heard — I made close friends and real progress.",
    full: "Joining a support circle on MindCare changed everything. I found people dealing with similar issues and we supported each other. I learned self-compassion and now I volunteer to help new members too."
  }
];

export default function Testimonials(){
  const [open, setOpen] = useState(null);

  return (
    <section id="stories" style={{ paddingTop: 36, paddingBottom: 8 }}>
      <div style={{ maxWidth: 980, margin: "0 auto" }}>
        <h2 style={{ textAlign:"center" }}>Success Stories</h2>
        <p className="small-muted center" style={{ marginTop:8 }}>
          Real students. Real progress. Read how MindCare helped them.
        </p>

        <div className="grid" style={{ marginTop: 18 }}>
          {SAMPLE.map(t => (
            <article key={t.id} className="card" style={{ display:"flex", flexDirection:"column", gap:10 }}>
              <img src={t.avatar} alt={t.name} style={{ width: "100%", height:160, objectFit:"cover", borderRadius:10 }} />
              <div>
                <div style={{ fontWeight:700, color:"var(--brand-dark)" }}>{t.name}</div>
                <div style={{ fontSize:12, color:"var(--muted)", marginBottom:8 }}>{t.role}</div>
                <div style={{ color:"#374151" }}>{t.short}</div>
              </div>

              <div style={{ marginTop:8 }}>
                <button className="btn btn-secondary" onClick={()=>setOpen(t.id)} aria-expanded={open===t.id}>Read story</button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Modal */}
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          style={{
            position:"fixed", inset:0, display:"flex", alignItems:"center", justifyContent:"center",
            background:"rgba(3,7,18,0.6)", zIndex:120
          }}
          onClick={() => setOpen(null)}
        >
          <div
            className="card"
            style={{ width: "min(820px, 94%)", maxHeight: "86vh", overflowY:"auto", position:"relative" }}
            onClick={(e)=>e.stopPropagation()}
          >
            <button
              onClick={()=>setOpen(null)}
              style={{ position:"absolute", right:12, top:12, background:"transparent", border:"none", fontSize:18, cursor:"pointer" }}
              aria-label="Close"
            >✕</button>

            {SAMPLE.filter(s=>s.id===open).map(s => (
              <div key={s.id} style={{ display:"grid", gridTemplateColumns: "160px 1fr", gap:18, alignItems:"start" }}>
                <img src={s.avatar} alt={s.name} style={{ width:160, height:160, borderRadius:12, objectFit:"cover" }} />
                <div>
                  <h3 style={{ marginTop:2 }}>{s.name}</h3>
                  <div className="small-muted" style={{ marginBottom:12 }}>{s.role}</div>
                  <p style={{ color:"#111827", lineHeight:1.6 }}>{s.full}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

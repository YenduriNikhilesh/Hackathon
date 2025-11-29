import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { authApi } from "../utils/storageApi";

/**
 * Counselors component
 * - shows list of counselors
 * - book session (modal). If not logged in -> redirect to /login
 * - bookings saved to localStorage under "mindcare_bookings"
 */

const COUNSELORS = [
  {
    id: "c1",
    name: "Dr. Maya Rao",
    role: "Clinical Psychologist",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=500&q=60",
    bio: "Works with exam anxiety, stress management and sleep issues.",
    fee: "₹800 / session"
  },
  {
    id: "c2",
    name: "Mr. Arjun Singh",
    role: "Counselor (CBT)",
    avatar: "https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=500&q=60",
    bio: "Focus on cognitive strategies, study stress, and confidence building.",
    fee: "₹600 / session"
  },
  {
    id: "c3",
    name: "Ms. Priya Verma",
    role: "Therapist (Mindfulness)",
    avatar: "https://images.unsplash.com/photo-1545996124-1cfb28b6d4c6?auto=format&fit=crop&w=500&q=60",
    bio: "Mindfulness, grounding techniques and emotional regulation exercises.",
    fee: "₹700 / session"
  }
];

export default function Counselors() {
  const nav = useNavigate();
// const user = authApi.currentUser(); // removed because not used here

  const [open, setOpen] = useState(null);
  const [slot, setSlot] = useState("");
  const [note, setNote] = useState("");
  const [booked, setBooked] = useState(false);

  function openBooking(counselorId) {
    const userNow = authApi.currentUser();
    if (!userNow) {
      // redirect to login if not logged in
      nav("/login");
      return;
    }
    setOpen(counselorId);
    setSlot("");
    setNote("");
    setBooked(false);
  }

  function saveBooking(e) {
    e.preventDefault();
    if (!slot) {
      alert("Please pick a date & time slot.");
      return;
    }
    const bookings = JSON.parse(localStorage.getItem("mindcare_bookings") || "[]");
    const counselor = COUNSELORS.find(c => c.id === open);
    const newBooking = {
      id: Date.now().toString(),
      counselorId: open,
      counselorName: counselor.name,
      user: authApi.currentUser(),
      slot,
      note
    };
    bookings.unshift(newBooking);
    localStorage.setItem("mindcare_bookings", JSON.stringify(bookings));
    setBooked(true);
    // small success message
    setTimeout(()=> {
      setOpen(null);
      setBooked(false);
    }, 1000);
  }

  return (
    <section id="counselors" style={{ paddingTop: 36 }}>
      <div style={{ maxWidth: 980, margin: "0 auto" }}>
        <h2 style={{ textAlign: "center" }}>Our Counselors</h2>
        <p className="small-muted center" style={{ marginTop: 8 }}>
          Professional, compassionate, and student-friendly therapists — book confidential sessions easily.
        </p>

        <div className="grid" style={{ marginTop: 18 }}>
          {COUNSELORS.map(c => (
            <article key={c.id} className="card" style={{ textAlign: "left", display:"flex", flexDirection:"column", gap:12 }}>
              <img src={c.avatar} alt={c.name} style={{ width:"100%", height:160, objectFit:"cover", borderRadius:10 }} />
              <div>
                <div style={{ fontWeight:700, color:"var(--brand-dark)" }}>{c.name}</div>
                <div className="small-muted" style={{ marginBottom:8 }}>{c.role} • {c.fee}</div>
                <div style={{ color:"#374151" }}>{c.bio}</div>
              </div>

              <div style={{ marginTop:6, display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                <button className="btn btn-secondary" onClick={()=>{ setOpen(c.id); setSlot(""); setNote(""); setBooked(false); }}>
                  View
                </button>

                <button className="btn btn-primary" onClick={()=>openBooking(c.id)}>
                  Book Session
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Booking Modal */}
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
            style={{ width: "min(720px, 94%)", maxHeight: "86vh", overflowY:"auto", position:"relative" }}
            onClick={(e)=>e.stopPropagation()}
          >
            <button
              onClick={()=>setOpen(null)}
              style={{ position:"absolute", right:12, top:12, background:"transparent", border:"none", fontSize:18, cursor:"pointer" }}
              aria-label="Close"
            >✕</button>

            <div style={{ display:"grid", gridTemplateColumns: "200px 1fr", gap:18, alignItems:"start" }}>
              <img src={COUNSELORS.find(c=>c.id===open).avatar} alt="" style={{ width:200, height:200, borderRadius:12, objectFit:"cover" }} />
              <div>
                <h3 style={{ marginTop:2 }}>{COUNSELORS.find(c=>c.id===open).name}</h3>
                <div className="small-muted" style={{ marginBottom:10 }}>{COUNSELORS.find(c=>c.id===open).role}</div>
                <p style={{ color:"#111827", marginBottom:12 }}>{COUNSELORS.find(c=>c.id===open).bio}</p>

                <form onSubmit={saveBooking} style={{ display:"grid", gap:10 }}>
                  <label className="small-muted">Select date & time</label>
                  <input type="datetime-local" value={slot} onChange={e=>setSlot(e.target.value)} />
                  <label className="small-muted">Short note (what you want to focus on)</label>
                  <textarea value={note} onChange={e=>setNote(e.target.value)} rows={3} />
                  <div style={{ display:"flex", gap:10, marginTop:6 }}>
                    <button type="submit" className="btn btn-primary">{booked ? "Booked" : "Confirm Booking"}</button>
                    <button type="button" className="btn btn-secondary" onClick={()=>setOpen(null)}>Cancel</button>
                  </div>
                </form>
              </div>
            </div>

          </div>
        </div>
      )}
    </section>
  );
}

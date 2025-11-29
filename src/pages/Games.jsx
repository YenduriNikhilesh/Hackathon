import React from "react";

export default function Games(){
  return (
    <section style={{ paddingTop:36 }}>
      <div className="container">
        <h2>Relaxing Games</h2>
        <p className="small-muted">Two small, soothing interactions:</p>

        <div style={{ marginTop:12, display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
          <div className="card" style={{ textAlign:"center" }}>
            <h4>Deep Breaths</h4>
            <p>Follow a breathing exercise — 4s in, 4s hold, 6s out.</p>
            <button className="btn btn-primary" onClick={()=>alert("Breathing: In 4s — Hold 4s — Out 6s. Repeat 5 times.")}>Start</button>
          </div>

          <div className="card" style={{ textAlign:"center" }}>
            <h4>Grounding</h4>
            <p>5-4-3-2-1 grounding — name objects you see, hear, feel.</p>
            <button className="btn btn-primary" onClick={()=>alert("Grounding: 5 things you see, 4 you feel, 3 you hear, 2 you smell, 1 you can taste.")}>Start</button>
          </div>
        </div>
      </div>
    </section>
  );
}

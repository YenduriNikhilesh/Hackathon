// src/components/Header.jsx
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { authApi } from "../utils/storageApi";

export default function Header(){
  const user = authApi.currentUser();
  const nav = useNavigate();
  const [showProfile, setShowProfile] = useState(false);

  const logout = () => {
    authApi.logout();
    setShowProfile(false);
    nav("/login");
  };

  return (
    <header className="header">
      <div className="container header-inner">
        <div style={{display:"flex", alignItems:"center", gap:12}}>
          <a className="brand" href="/"> <span className="dot" style={{display:"inline-block"}}/> MindCare</a>
        </div>

        <div className="header-right">
          <nav className="header-nav">
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/resources" className="nav-link">Resources</Link>
            <Link to="/bookings" className="nav-link">Bookings</Link>
          </nav>

          <div style={{display:"flex", alignItems:"center", gap:10}}>
            {!user ? (
              <>
                <Link to="/login" className="nav-link" style={{ background: "transparent", padding:"8px 12px", borderRadius:8, color:"white", textDecoration:"none", border:"1px solid rgba(255,255,255,0.08)"}}>Login / Signup</Link>
              </>
            ) : (
              <>
                <button className="profile-btn" title={user.name} onClick={() => setShowProfile(s=>!s)}>
                  {user.name?.split(" ")[0].slice(0,1).toUpperCase() || "U"}
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Profile dropdown / modal */}
      {showProfile && user && (
        <div style={{ position:"absolute", right:20, top:68, zIndex:140 }}>
          <div style={{ width:320, background:"#fff", borderRadius:10, boxShadow:"0 12px 40px rgba(10,10,30,0.12)", padding:12 }}>
            <div style={{ fontWeight:700 }}>{user.name}</div>
            <div style={{ fontSize:13, color:"#666", marginBottom:8 }}>{user.email}</div>
            <div style={{ fontSize:13, color:"#444" }}>Phone: {user.phone || "—"}</div>
            <div style={{ fontSize:13, color:"#444" }}>Age: {user.age || "—"}</div>

            <div style={{ display:"flex", gap:8, marginTop:12 }}>
              <Link to="/profile" onClick={()=>setShowProfile(false)} style={{ textDecoration:"none" }}><button className="btn btn-secondary">Edit Profile</button></Link>
              <button className="btn btn-primary" onClick={logout}>Logout</button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

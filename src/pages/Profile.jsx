// src/pages/Profile.jsx
import React, { useState, useEffect } from "react";
import { authApi } from "../utils/storageApi";
import { useNavigate } from "react-router-dom";

export default function Profile(){
  const user = authApi.currentUser();
  const nav = useNavigate();

  // Initialize form state from the current user (avoid calling setState in useEffect)
  const [form, setForm] = useState(() => ({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    age: user?.age || "",
    dob: user?.dob || "",
    gender: user?.gender || "",
    hobbies: user?.hobbies || ""
  }));

  // useEffect only handles redirect when there is no user (no setState here)
  useEffect(() => {
    if (!user) {
      nav("/login");
    }
  }, [user, nav]);

  const save = (e) => {
    e.preventDefault();
    try {
      authApi.updateProfile(form); // updateProfile returns updated user
      alert("Profile saved");
      nav("/");
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div style={{ paddingTop:36 }}>
      <div className="container">
        <h2>Profile</h2>
        <p className="small-muted">Update your personal details. These will show in your bookings and profile popover.</p>

        <form onSubmit={save} style={{ maxWidth:720, marginTop:18, display:"grid", gap:8 }}>
          <input placeholder="Full name" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} />
          <input placeholder="Email" value={form.email} readOnly />
          <input placeholder="Phone" value={form.phone} onChange={e=>setForm({...form, phone:e.target.value})} />
          <input placeholder="Age" value={form.age} onChange={e=>setForm({...form, age:e.target.value})} />
          <input type="date" placeholder="Date of birth" value={form.dob} onChange={e=>setForm({...form, dob:e.target.value})} />
          <select value={form.gender} onChange={e=>setForm({...form, gender:e.target.value})}>
            <option value="">Gender</option>
            <option value="female">Female</option>
            <option value="male">Male</option>
            <option value="other">Other</option>
          </select>
          <input placeholder="Hobbies (comma separated)" value={form.hobbies} onChange={e=>setForm({...form, hobbies:e.target.value})} />
          <div style={{ display:"flex", gap:10, marginTop:10 }}>
            <button className="btn btn-primary" type="submit">Save</button>
            <button className="btn btn-secondary" type="button" onClick={()=>nav("/")}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}

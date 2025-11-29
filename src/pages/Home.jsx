import React from "react";
import { useNavigate } from "react-router-dom";
import Testimonials from "../components/Testimonials";
import Counselors from "../components/Counselors";
import { authApi } from "../utils/storageApi";
import { Link } from "react-router-dom";




export default function Home() {
  const nav = useNavigate();

  function handleBookClick() {
    const user = authApi.currentUser();
    if (!user) {
      // not logged in → send to login
      nav("/login");
    } else {
      // logged in → go to bookings (protected)
      nav("/bookings");
    }
  }

  return (
    <>
      <section className="hero" id="hero">
        <div style={{ maxWidth: 980, margin: "0 auto", padding: "8px 16px" }}>
          <h1>"Your Mental Health Matters"</h1>
          <p style={{ marginTop: 12 }}>
            MindCare is your trusted companion for peace, reflection, and growth.
            Together, let’s build a world where every mind feels valued and understood.
          </p>

          <div style={{ marginTop: 20, display: "flex", gap: 12 }}>
            <button
              onClick={handleBookClick}
              className="btn btn-primary"
              aria-label="Book Therapy"
            >
              Book Therapy
            </button>
          </div>
        </div>
      </section>

      <section id="about" style={{ textAlign: "center", paddingTop: 40 }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <h2>About MindCare</h2>
          <p style={{ color: "var(--muted)", marginTop: 12 }}>
            MindCare was born from a simple question — “How can we make mental wellbeing more accessible?”
            We built tools that empower students to understand emotions, connect with others, and take charge of their wellbeing.
          </p>
          <img
            src="https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=1200&q=80"
            alt="Roadmap"
            style={{ width: "80%", borderRadius: 12, marginTop: 18 }}
          />
        </div>
      </section>

      <section id="features" style={{ paddingTop: 36 }}>
        <h2 style={{ textAlign: "center" }}>Our Features</h2>
        <div className="grid" style={{ marginTop: 18 }}>
          <div className="card">
            <img src="https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=800&q=80" alt="Mood Tracker" />
            <h3>😊 Mood Tracker</h3>
            <p style={{ color: "var(--muted)" }}>Track your emotions daily and visualize your mental journey over time.</p>
          </div>

          <div className="card">
            <img src="https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=80" alt="Therapy" />
            <h3>📅 Therapy Booking</h3>
            <p style={{ color: "var(--muted)" }}>Book therapy or counseling sessions at your convenience with trusted experts.</p>
          </div>

          <div className="card">
            <img src="https://images.unsplash.com/photo-1496317556649-f930d733eea3?auto=format&fit=crop&w=800&q=80" alt="Relaxing Games" />
            <h3>🎮 Relaxing Games</h3>
            <p style={{ color: "var(--muted)" }}>Play short, soothing games to refresh your mind and elevate your mood.</p>
          </div>
        </div>
      </section>

      <section id="resources" style={{ paddingTop: 40 }}>
        <h2 style={{ textAlign: "center" }}>Resources Library</h2>
        <div className="grid" style={{ marginTop: 18 }}>
          <div className="card">
            <img src="https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=80" alt="Book 1" />
            <h3>"The Happiness Advantage"</h3>
            <p className="small-muted">Discover how positivity fuels success and well-being.</p>
          </div>

          <div className="card">
            <img src="https://images.unsplash.com/photo-1496317556649-f930d733eea3?auto=format&fit=crop&w=800&q=80" alt="Book 2" />
            <h3>"The Power of Now"</h3>
            <p className="small-muted">Learn mindfulness and find peace in the present moment.</p>
          </div>

          <div className="card">
            <img src="https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=800&q=80" alt="Book 3" />
            <h3>"Atomic Habits"</h3>
            <p className="small-muted">Build small habits that lead to meaningful mental growth.</p>
          </div>
        </div>
      </section>

      <Testimonials />

      <Counselors />

      <section id="contact" style={{ paddingTop: 40, paddingBottom: 60 }}>
        <h2 style={{ textAlign: "center" }}>Contact Us</h2>
        <p style={{ textAlign: "center", color: "var(--muted)" }}>We’d love to hear from you. Reach out for support, questions, or feedback.</p>
        <div style={{ textAlign: "center", marginTop: 10 }}>
          <p><strong>Email:</strong> support@mindcare.com</p>
          <p><strong>Phone:</strong> +1 (555) 234-6789</p>
          <p><strong>Address:</strong> 123 Serenity Ave, Harmony City</p>
        </div>
      </section>
    </>
  );
}

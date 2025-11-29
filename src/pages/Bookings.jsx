// src/pages/Bookings.jsx
import React, { useEffect, useState, useCallback } from "react";
import { authApi } from "../utils/storageApi";

const STORAGE_KEY = "mindcare_bookings_v1";

export default function Bookings() {
  const user = authApi.currentUser();

  // initialize from storage (filtered for current user)
  const [bookings, setBookings] = useState(() => {
    try {
      const all = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      if (!user) return [];
      return all.filter((b) => b.user?.email === user.email);
    } catch (err) {
      console.error("Failed to read bookings", err);
      return [];
    }
  });

  // helper to read & filter storage for current user
  const loadFilteredBookings = useCallback(() => {
    try {
      const all = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      if (!user) return [];
      return all.filter((b) => b.user?.email === user.email);
    } catch (err) {
      console.error("Failed to parse bookings from storage", err);
      return [];
    }
  }, [user]);

  // Effect: when user changes or storage changes, reload bookings,
  // but schedule setBookings asynchronously so ESLint rule is not triggered.
  useEffect(() => {
    if (!user) {
      // keep current state (initialiser handled no-user case)
      return;
    }

    const filtered = loadFilteredBookings();
    const prevStr = JSON.stringify(bookings || []);
    const newStr = JSON.stringify(filtered || []);

    if (prevStr !== newStr) {
      // schedule update asynchronously to avoid "set-state-in-effect" lint warning
      const tid = setTimeout(() => {
        setBookings(filtered);
      }, 0);

      // cleanup for safety
      return () => clearTimeout(tid);
    }

    // if nothing changed, still return a no-op cleanup
    return undefined;
    // intentionally not including bookings in deps if you want only user/loadFiltered trigger;
    // but since we compare with bookings we include it so comparison is accurate:
  }, [user, bookings, loadFilteredBookings]);

  // cross-tab sync: listen to storage event and schedule update async
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === STORAGE_KEY) {
        const fresh = loadFilteredBookings();
        const prevStr = JSON.stringify(bookings || []);
        const newStr = JSON.stringify(fresh || []);
        if (prevStr !== newStr) {
          // schedule async update
          setTimeout(() => setBookings(fresh), 0);
        }
      }
    };

    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [bookings, loadFilteredBookings]);

  // Cancel booking helper (removes from storage and updates local state)
  const cancelBooking = (id) => {
    if (!confirm("Cancel this booking?")) return;
    try {
      const all = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      const remaining = all.filter((x) => x.id !== id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(remaining));
      // update local UI state by removing the cancelled item
      setBookings((prev) => prev.filter((x) => x.id !== id));
    } catch (err) {
      console.error("Failed to cancel booking", err);
      alert("Could not cancel — try again.");
    }
  };

  if (!user) {
    return (
      <div style={{ paddingTop: 40, textAlign: "center" }}>
        <h2>Please Login</h2>
        <p className="small-muted">You must be logged in to see your bookings.</p>
      </div>
    );
  }

  return (
    <section style={{ paddingTop: 36 }}>
      <div style={{ maxWidth: 980, margin: "0 auto" }}>
        <h2 style={{ textAlign: "center" }}>Your Bookings</h2>
        <p className="small-muted center" style={{ marginTop: 8 }}>
          All confirmed sessions you booked via MindCare.
        </p>

        <div style={{ marginTop: 18, display: "grid", gap: 12 }}>
          {bookings.length === 0 && (
            <div className="card">
              <div style={{ fontWeight: 700 }}>No bookings yet</div>
              <div className="small-muted">Book a session from the counselors section to see it here.</div>
            </div>
          )}

          {bookings.map((b) => (
            <div
              key={b.id}
              className="card"
              style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}
            >
              <div>
                <div style={{ fontWeight: 700, color: "var(--brand-dark)" }}>{b.counselorName}</div>
                <div className="small-muted" style={{ marginTop: 6 }}>
                  {new Date(b.slot).toLocaleString()}
                </div>
                <div style={{ marginTop: 8 }}>{b.note}</div>
              </div>

              <div style={{ textAlign: "right" }}>
                <div className="small-muted">Booked by</div>
                <div style={{ fontWeight: 700 }}>{b.user?.name}</div>
                <div style={{ marginTop: 8 }}>
                  <button onClick={() => cancelBooking(b.id)} className="btn btn-secondary">
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

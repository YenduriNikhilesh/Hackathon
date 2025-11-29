// src/utils/storageApi.js
const KEY_USERS = "mindcare_users_v1";
const KEY_SESSION = "mindcare_session_v1";
const KEY_BOOKINGS = "mindcare_bookings_v1";

const read = (k) => JSON.parse(localStorage.getItem(k) || "[]");
const write = (k, v) => localStorage.setItem(k, JSON.stringify(v));

export const authApi = {
  register({ name, email, password, phone="" }) {
    const users = read(KEY_USERS);
    if (users.find(u => u.email === email)) {
      throw new Error("User already exists");
    }
    const user = {
      id: Date.now().toString(),
      name, email, password, phone,
      // profile fields
      age: "", dob: "", gender: "", hobbies: ""
    };
    users.push(user);
    write(KEY_USERS, users);
    localStorage.setItem(KEY_SESSION, JSON.stringify(user));
    return user;
  },

  login({ email, password }) {
    const users = read(KEY_USERS);
    const found = users.find(u => u.email === email && u.password === password);
    if (!found) throw new Error("Invalid credentials");
    localStorage.setItem(KEY_SESSION, JSON.stringify(found));
    return found;
  },

  logout() {
    localStorage.removeItem(KEY_SESSION);
  },

  currentUser() {
    return JSON.parse(localStorage.getItem(KEY_SESSION) || "null");
  },

  updateProfile(updates = {}) {
  const user = this.currentUser();
  if (!user) throw new Error("Not logged in");
  const users = read(KEY_USERS);
  const idx = users.findIndex(u => u.email === user.email);
  if (idx === -1) throw new Error("User not found");
  const updated = { ...users[idx], ...updates };
  users[idx] = updated;
  write(KEY_USERS, users);
  localStorage.setItem(KEY_SESSION, JSON.stringify(updated));
  return updated; // <-- make sure this return exists
},

  // bookings helpers
  listBookings() {
    return read(KEY_BOOKINGS);
  },
  saveBooking(b) {
    const arr = read(KEY_BOOKINGS);
    arr.unshift(b);
    write(KEY_BOOKINGS, arr);
  },
  removeBooking(id) {
    const arr = read(KEY_BOOKINGS).filter(x => x.id !== id);
    write(KEY_BOOKINGS, arr);
  }
};

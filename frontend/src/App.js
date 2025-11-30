// src/App.js
import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API_BASE = "http://localhost:5000/api";

function App() {
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    dob: "",
    skills: "",
    education: "",
  });

  // Load profile once
  useEffect(() => {
    axios
      .get(`${API_BASE}/profile`)
      .then((res) => {
        if (res.data.user) {
          const u = res.data.user;
          setForm({
            name: u.name || "",
            email: u.email || "",
            phone: u.phone || "",
            address: u.address || "",
            dob: u.dob ? u.dob.substring(0, 10) : "",
            skills: (u.skills || []).join(", "),
            education: (u.education || [])
              .map((e) => `${e.degree} - ${e.institute} (${e.year})`)
              .join("\n"),
          });
        }
      })
      .catch(console.error);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    const skillsArray = form.skills
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const educationArray = form.education
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => ({ degree: line }));

    try {
      await axios.post(`${API_BASE}/profile`, {
        name: form.name,
        email: form.email,
        phone: form.phone,
        address: form.address,
        dob: form.dob,
        skills: skillsArray,
        education: educationArray,
      });
      alert("Profile saved ✅");
    } catch (err) {
      console.error(err);
      alert("Error saving profile ❌");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="app">
      <div className="glass-card">
        <header className="card-header">
          <h1>My Personal Info</h1>
          <p>Store your profile details safely in one place.</p>
        </header>

        <form className="form-grid" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Mahendra Chaudhary"
            />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="mahendra@example.com"
            />
          </div>

          <div className="form-group">
            <label>Phone</label>
            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="98765 43210"
            />
          </div>

          <div className="form-group">
            <label>Date of Birth</label>
            <input
              type="date"
              name="dob"
              value={form.dob}
              onChange={handleChange}
            />
          </div>

          <div className="form-group full-width">
            <label>Address</label>
            <textarea
              name="address"
              rows={2}
              value={form.address}
              onChange={handleChange}
              placeholder="City, State, Country"
            />
          </div>

          <div className="form-group full-width">
            <label>Skills (comma separated)</label>
            <input
              name="skills"
              value={form.skills}
              onChange={handleChange}
              placeholder="React, Node.js, MongoDB, C++"
            />
          </div>

          <div className="form-group full-width">
            <label>Education (one per line)</label>
            <textarea
              name="education"
              rows={3}
              value={form.education}
              onChange={handleChange}
              placeholder={
                "B.E. Computer Engineering - LDCE (2026)\nDiploma - Govt. Polytechnic Palanpur (2023)"
              }
            />
          </div>

          <div className="actions">
            <button type="submit" disabled={saving}>
              {saving ? "Saving..." : "Save Profile"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default App;

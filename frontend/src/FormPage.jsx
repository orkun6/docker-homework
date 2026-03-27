import { useState } from "react";
import axios from "axios";

export default function FormPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!fullName.trim()) {
      setMessage("Full Name boş olamaz");
      return;
    }

    if (!email.trim()) {
      setMessage("Email boş olamaz");
      return;
    }

    if (!emailRegex.test(email)) {
      setMessage("Geçerli bir email gir");
      return;
    }

    try {
      await axios.post("http://localhost:5001/api/people", {
        full_name: fullName,
        email,
      });

      setMessage("Kayıt başarılı");
      setFullName("");
      setEmail("");
    } catch (error) {
      if (error.response?.status === 409) {
        setMessage("Bu email zaten kayıtlı");
      } else {
        setMessage("Bir hata oluştu");
      }
    }
  };

  return (
    <div>
      <h1>Person Registration</h1>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "10px" }}>
          <input
            type="text"
            placeholder="Full Name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            style={{ padding: "8px", width: "300px" }}
          />
        </div>
        <div style={{ marginBottom: "10px" }}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ padding: "8px", width: "300px" }}
          />
        </div>
        <button type="submit">Add Person</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
}
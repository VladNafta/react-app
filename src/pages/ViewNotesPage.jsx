import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const ViewNotesPage = () => {
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem("app-notes");
    setNotes(stored ? JSON.parse(stored) : []);
  }, []);

  const refresh = () => {
    const stored = localStorage.getItem("app-notes");
    setNotes(stored ? JSON.parse(stored) : []);
  };

  return (
    <div style={{ padding: "20px", maxWidth: "700px", margin: "0 auto" }}>
      <nav style={{ marginBottom: "20px" }}>
        <Link to="/" style={{ marginRight: "15px" }}>Створення</Link>
        <Link to="/view" style={{ fontWeight: "bold" }}>Перегляд</Link>
      </nav>

      <h1>Перегляд нотаток</h1>
      <p style={{ color: "#666", marginBottom: "10px" }}>
        Дані зчитуються з localStorage (передані з першої сторінки)
      </p>
      <button onClick={refresh} style={{ padding: "8px 20px", marginBottom: "20px" }}>
        🔄 Оновити
      </button>

      {notes.length === 0 && (
        <p>Нотаток немає. <Link to="/">Створіть першу!</Link></p>
      )}

      {notes.map((note) => (
        <div key={note.id} style={{ border: "1px solid #ccc", borderRadius: "8px", padding: "12px", marginTop: "10px" }}>
          <h3>{note.title}</h3>
          <p>{note.text}</p>
          <small>{new Date(note.createdAt).toLocaleString("uk-UA")}</small>
        </div>
      ))}
    </div>
  );
};

export default ViewNotesPage;

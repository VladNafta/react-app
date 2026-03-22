import { useState } from "react";
import { Link } from "react-router-dom";
import useLocalStorage from "../hooks/useLocalStorage";

const NotesPage = () => {
  const [notes, setNotes] = useLocalStorage("app-notes", []);
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");

  const addNote = () => {
    if (!title.trim() || !text.trim()) return;
    setNotes([...notes, { id: Date.now(), title, text, createdAt: new Date().toISOString() }]);
    setTitle("");
    setText("");
  };

  const deleteNote = (id) => {
    setNotes(notes.filter((n) => n.id !== id));
  };

  return (
    <div style={{ padding: "20px", maxWidth: "700px", margin: "0 auto" }}>
      <nav style={{ marginBottom: "20px" }}>
        <Link to="/" style={{ marginRight: "15px", fontWeight: "bold" }}>Створення</Link>
        <Link to="/view">Перегляд</Link>
      </nav>

      <h1>Створити нотатку</h1>

      <div style={{ marginTop: "15px" }}>
        <input
          placeholder="Заголовок"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ display: "block", width: "100%", padding: "8px", marginBottom: "10px" }}
        />
        <textarea
          placeholder="Текст"
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={3}
          style={{ display: "block", width: "100%", padding: "8px", marginBottom: "10px" }}
        />
        <button onClick={addNote} style={{ padding: "8px 20px" }}>Додати</button>
      </div>

      <h2 style={{ marginTop: "30px" }}>Мої нотатки ({notes.length})</h2>

      {notes.length === 0 && <p>Нотаток поки немає.</p>}

      {notes.map((note) => (
        <div key={note.id} style={{ border: "1px solid #ccc", borderRadius: "8px", padding: "12px", marginTop: "10px" }}>
          <h3>{note.title}</h3>
          <p>{note.text}</p>
          <small>{new Date(note.createdAt).toLocaleString("uk-UA")}</small>
          <br />
          <button onClick={() => deleteNote(note.id)} style={{ marginTop: "5px", color: "red" }}>
            Видалити
          </button>
        </div>
      ))}
    </div>
  );
};

export default NotesPage;

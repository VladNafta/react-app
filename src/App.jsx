import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import NotesPage from "./pages/NotesPage";
import ViewNotesPage from "./pages/ViewNotesPage";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<NotesPage />} />
        <Route path="/view" element={<ViewNotesPage />} />
      </Routes>
    </Router>
  );
};

export default App;

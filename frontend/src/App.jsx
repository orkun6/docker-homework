import { Routes, Route, Link } from "react-router-dom";
import FormPage from "./FormPage";
import PeoplePage from "./PeoplePage";

export default function App() {
  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <nav style={{ marginBottom: "20px" }}>
        <Link to="/" style={{ marginRight: "15px" }}>Form</Link>
        <Link to="/people">People List</Link>
      </nav>

      <Routes>
        <Route path="/" element={<FormPage />} />
        <Route path="/people" element={<PeoplePage />} />
      </Routes>
    </div>
  );
}
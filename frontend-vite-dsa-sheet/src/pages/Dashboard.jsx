import { useEffect, useState } from "react";
import api from "../api/api";
import ChapterList from "../components/ChapterList";

export default function Dashboard() {
  const [chapters, setChapters] = useState([]);
  const [completedProblems, setCompletedProblems] = useState([]);

  useEffect(() => {
    api.get("/chapters").then((res) => setChapters(res.data));
    api.get("/progress").then((res) => setCompletedProblems(res.data));
  }, []);

  const handleToggleProgress = (updatedProgress) => {
    setCompletedProblems(updatedProgress);
  };

  return (
    <div className="container">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "30px", borderBottom: "1px solid #ddd", paddingBottom: "20px" }}>
        <h1 style={{ color: "#ff5100", margin: 0 }}>ApnaCollege DSA Sheet</h1>
        <button className="btn" onClick={() => { localStorage.clear(); window.location.href = "/"; }}>Logout</button>
      </div>

      <ChapterList
        chapters={chapters}
        completedProblems={completedProblems}
        onToggle={handleToggleProgress}
      />
    </div>
  );
}

import api from "../api/api";

import toast from "react-hot-toast";

export default function ProblemCard({ problem, isCompleted, onToggle }) {
  const markComplete = async () => {
    try {
      const res = await api.post("/progress", { problemId: problem._id });
      onToggle(res.data);
      if (!isCompleted) toast.success("Problem Completed!");
    } catch (error) {
      console.error("Error updating progress:", error);
      toast.error("Failed to update progress");
    }
  };

  return (
    <div className={`problem-item ${isCompleted ? "completed" : ""}`} style={{ opacity: isCompleted ? 0.6 : 1 }}>
      <div className="problem-info">
        <input
          type="checkbox"
          checked={isCompleted}
          onChange={markComplete}
          style={{ width: "18px", height: "18px", cursor: "pointer" }}
        />
        <span style={{ fontWeight: 600, fontSize: "16px", textDecoration: isCompleted ? "line-through" : "none" }}>{problem.title}</span>
        <span className={`badge badge-${problem.difficulty.toLowerCase()}`}>
          {problem.difficulty}
        </span>
      </div>

      <div className="links">
        {problem.youtubeLink && (
          <a href={problem.youtubeLink} target="_blank" rel="noreferrer" title="Watch Solution">
            YouTube
          </a>
        )}
        {problem.practiceLink && (
          <a href={problem.practiceLink} target="_blank" rel="noreferrer" title="Solve Problem">
            Practice
          </a>
        )}
        {problem.articleLink && (
          <a href={problem.articleLink} target="_blank" rel="noreferrer" title="Read Article">
            Article
          </a>
        )}
      </div>
    </div>
  );
}

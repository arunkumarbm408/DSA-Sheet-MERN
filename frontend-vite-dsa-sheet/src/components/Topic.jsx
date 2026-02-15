import ProblemCard from "./ProblemCard";

export default function Topic({ topic, completedProblems, onToggle }) {
  return (
    <div className="topic-container">
      <h3 className="topic-title" style={{ borderLeft: "4px solid #ff5100", paddingLeft: "10px" }}>
        {topic.title}
      </h3>
      <div className="problem-list">
        {topic.problems.map((problem) => (
          <ProblemCard
            key={problem._id}
            problem={problem}
            isCompleted={completedProblems.includes(problem._id)}
            onToggle={onToggle}
          />
        ))}
      </div>
    </div>
  );
}

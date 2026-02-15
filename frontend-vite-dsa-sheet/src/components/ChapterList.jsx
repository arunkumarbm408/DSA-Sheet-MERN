import Topic from "./Topic";

export default function ChapterList({
  chapters,
  completedProblems,
  onToggle,
}) {
  return (
    <>
      {chapters.map((chapter) => (
        <div key={chapter._id} className="chapter-container">
          <h2 className="chapter-title">
            {chapter.title}
          </h2>
          {chapter.topics.map((topic) => (
            <Topic
              key={topic._id}
              topic={topic}
              completedProblems={completedProblems}
              onToggle={onToggle}
            />
          ))}
        </div>
      ))}
    </>
  );
}

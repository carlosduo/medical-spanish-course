import type { Course, Progress } from "../types/course";
import { isLessonCompleted, isLessonUnlocked, lessonKey } from "../utils/storage";

interface HomePathProps {
  course: Course;
  progress: Progress;
  onStartLesson: (unitId: string, lessonIndex: number) => void;
}

export function HomePath({ course, progress, onStartLesson }: HomePathProps) {
  return (
    <div className="home" role="main" aria-label="Course home">
      <h1 className="home__title">{course.title}</h1>
      <p className="home__subtitle">{course.subtitle}</p>

      {course.units.map((unit) => (
        <section
          key={unit.id}
          className="unit-section"
          aria-labelledby={`unit-${unit.id}`}
        >
          <div
            className="unit-section__header"
            style={{ background: unit.color }}
            id={`unit-${unit.id}`}
          >
            <h2 className="unit-section__title">
              {unit.unit} / {unit.unitEs}
            </h2>
            <p className="unit-section__subtitle">
              {unit.lessons.length} lessons
            </p>
          </div>

          <div className="lesson-path" role="list" aria-label={`${unit.unit} lessons`}>
            {unit.lessons.map((lesson, idx) => {
              const key = lessonKey(unit.id, idx);
              const completed = isLessonCompleted(unit.id, idx, progress.completedLessons);
              const unlocked = isLessonUnlocked(
                unit.id,
                idx,
                course.units,
                progress.completedLessons
              );
              const prevDone =
                idx === 0 ||
                isLessonCompleted(unit.id, idx - 1, progress.completedLessons);
              const isNext = unlocked && !completed && prevDone;

              let nodeClass = "lesson-node";
              if (completed) nodeClass += " lesson-node--completed";
              else if (!unlocked) nodeClass += " lesson-node--locked";
              else if (isNext) nodeClass += " lesson-node--active";

              return (
                <div key={key} role="listitem" style={{ display: "contents" }}>
                  {idx > 0 && (
                    <div className="lesson-path__connector" aria-hidden="true" />
                  )}
                  <button
                    type="button"
                    className={nodeClass}
                    disabled={!unlocked}
                    onClick={() => onStartLesson(unit.id, idx)}
                    aria-label={`${lesson.title}${completed ? ", completed" : unlocked ? ", start lesson" : ", locked"}`}
                    style={
                      unlocked && !completed
                        ? { borderColor: unit.color, boxShadow: `0 4px 0 ${unit.color}` }
                        : undefined
                    }
                  >
                    {completed ? "✓" : unlocked ? "★" : "🔒"}
                    <span className="lesson-node__label">{lesson.title}</span>
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}

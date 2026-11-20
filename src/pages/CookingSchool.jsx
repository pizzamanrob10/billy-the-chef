
import { useState } from "react";
import { Link } from "react-router-dom";
import { unlockAchievement } from "../achievements";
import "../App.css";

// ======================================
// BILLY'S COOKING SCHOOL LESSONS
// ======================================

const lessons = [
  {
    id: "safety",
    title: "Kitchen Safety",
    emoji: "🧼",
    color: "blue",
    description: "Learn how to stay safe in the kitchen!",
    tips: [
      "Always wash your hands before cooking.",
      "Ask an adult before using knives, ovens, or stoves.",
      "Keep your cooking area clean and tidy.",
      "Use oven mitts when an adult handles hot trays.",
      "Never touch electrical appliances with wet hands."
    ],
    questions: [
      {
        question: "What should you do before cooking?",
        answers: [
          "Wash your hands",
          "Run around the kitchen",
          "Touch all the ingredients"
        ],
        correct: 0
      },
      {
        question: "Who should help you use the oven?",
        answers: [
          "Nobody",
          "A responsible adult",
          "Your pet"
        ],
        correct: 1
      }
    ]
  },
  {
    id: "measuring",
    title: "Measuring Ingredients",
    emoji: "🥄",
    color: "green",
    description: "Discover how chefs measure ingredients!",
    tips: [
      "Use measuring cups for larger amounts.",
      "Use measuring spoons for smaller amounts.",
      "Read the recipe before you begin.",
      "Measure ingredients carefully.",
      "For dry ingredients, level the top of the measuring cup when the recipe calls for it."
    ],
    questions: [
      {
        question: "What can you use to measure flour?",
        answers: [
          "A measuring cup",
          "A shoe",
          "A toy car"
        ],
        correct: 0
      },
      {
        question: "What should you do before measuring?",
        answers: [
          "Guess every amount",
          "Read the recipe",
          "Throw away the instructions"
        ],
        correct: 1
      }
    ]
  },
  {
    id: "mixing",
    title: "Mixing Skills",
    emoji: "🥣",
    color: "orange",
    description: "Learn to stir, fold, and mix like a chef!",
    tips: [
      "Choose a bowl large enough for your ingredients.",
      "Stir slowly to avoid spills.",
      "Use a spoon or spatula to mix ingredients.",
      "Fold gently when you need to keep a mixture light and fluffy.",
      "Clean up spills so nobody slips."
    ],
    questions: [
      {
        question: "What is a good way to avoid spills?",
        answers: [
          "Mix as fast as possible",
          "Stir carefully",
          "Throw the ingredients"
        ],
        correct: 1
      },
      {
        question: "Which tool is useful for mixing?",
        answers: [
          "A spatula",
          "A toothbrush",
          "A pencil"
        ],
        correct: 0
      }
    ]
  },
  {
    id: "first-recipe",
    title: "Your First Recipe",
    emoji: "🍓",
    color: "purple",
    description: "Make a delicious no-cook yogurt parfait!",
    tips: [
      "Wash your hands and clean your work surface.",
      "Gather yogurt, washed berries, and granola.",
      "Ask an adult to cut fruit if needed.",
      "Spoon some yogurt into a bowl or cup.",
      "Add a layer of prepared fruit.",
      "Repeat the layers and sprinkle granola on top.",
      "Check for food allergies before eating."
    ],
    questions: [
      {
        question: "What should you do before preparing fruit?",
        answers: [
          "Wash your hands and the fruit",
          "Put fruit on the floor",
          "Skip cleaning"
        ],
        correct: 0
      },
      {
        question: "When should you add granola?",
        answers: [
          "Before washing your hands",
          "On top of the parfait",
          "Inside the refrigerator drawer"
        ],
        correct: 1
      }
    ]
  }
];

// ======================================
// SAVED LESSON PROGRESS
// ======================================

const STORAGE_KEY = "billy-cooking-school-progress";

function loadCompletedLessons() {
  try {
    const saved = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || "[]"
    );

    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

// ======================================
// MAIN COMPONENT
// ======================================

export default function CookingSchool() {
  const [completed, setCompleted] = useState(
    loadCompletedLessons
  );

  const [selectedLessonId, setSelectedLessonId] = useState(
    lessons[0].id
  );

  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [celebrating, setCelebrating] = useState(false);

  const lesson = lessons.find(
    (item) => item.id === selectedLessonId
  );

  const question = lesson.questions[questionIndex];

  const isCorrect =
    selectedAnswer === question.correct;

  const completedCount = lessons.filter(
    (item) => completed.includes(item.id)
  ).length;

  const progressPercent =
    (completedCount / lessons.length) * 100;

  // ======================================
  // SELECT A LESSON
  // ======================================

  function selectLesson(id) {
    setSelectedLessonId(id);
    setQuestionIndex(0);
    setSelectedAnswer(null);
    setShowFeedback(false);
    setCelebrating(false);
  }

  // ======================================
  // ANSWER A QUESTION
  // ======================================

  function answerQuestion(index) {
    if (showFeedback) {
      return;
    }

    setSelectedAnswer(index);
    setShowFeedback(true);
  }

  // ======================================
  // COMPLETE A LESSON
  // ======================================

  function completeLesson() {
    const updatedCompleted = [
      ...new Set([...completed, lesson.id])
    ];

    setCompleted(updatedCompleted);

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(updatedCompleted)
    );

    // FIRST LESSON BADGE
    unlockAchievement("first-steps");

    // KITCHEN SAFETY BADGE
    if (lesson.id === "safety") {
      unlockAchievement("safety-star");
    }

    // MEASURING BADGE
    if (lesson.id === "measuring") {
      unlockAchievement("measuring-pro");
    }

    // SUPER CHEF BADGE
    if (
      lessons.every((item) =>
        updatedCompleted.includes(item.id)
      )
    ) {
      unlockAchievement("super-chef");
    }

    setCelebrating(true);
  }

  // ======================================
  // NEXT QUESTION
  // ======================================

  function nextQuestion() {
    if (!isCorrect) {
      setSelectedAnswer(null);
      setShowFeedback(false);
      return;
    }

    const isLastQuestion =
      questionIndex === lesson.questions.length - 1;

    if (isLastQuestion) {
      completeLesson();
    } else {
      setQuestionIndex((previous) => previous + 1);
      setSelectedAnswer(null);
      setShowFeedback(false);
    }
  }

  // ======================================
  // PAGE
  // ======================================

  return (
    <div className="school-page">

      {/* HEADER */}

      <header className="school-header">
        <Link to="/" className="school-logo">
          👨‍🍳 Billy the Chef
        </Link>

        <Link
          to="/dashboard"
          className="school-back"
        >
          ← Dashboard
        </Link>
      </header>

      <main className="school-main">

        {/* WELCOME */}

        <section className="school-welcome">
          <div className="school-welcome-emoji">
            👨‍🍳
          </div>

          <h1>Billy's Cooking School</h1>

          <p>
            Little skills. Big adventures!
            Learn to cook one lesson at a time.
          </p>
        </section>

        {/* PROGRESS */}

        <section className="school-progress-card">
          <div className="school-progress-top">
            <h2>🏆 Your Cooking Journey</h2>

            <strong>
              {completedCount} / {lessons.length} lessons
            </strong>
          </div>

          <div className="school-progress-track">
            <div
              className="school-progress-fill"
              style={{
                width: `${progressPercent}%`
              }}
            />
          </div>

          <p>
            {completedCount === lessons.length
              ? "Amazing! You've completed Cooking School!"
              : "Keep learning to become a Super Chef!"}
          </p>
        </section>

        {/* LESSON CARDS */}

        <h2 className="school-section-heading">
          📚 Choose a Lesson
        </h2>

        <section className="school-lesson-grid">
          {lessons.map((item) => {
            const done = completed.includes(item.id);
            const active = selectedLessonId === item.id;

            return (
              <button
                key={item.id}
                type="button"
                className={
                  `school-lesson-card ${item.color} ` +
                  (active ? "active" : "")
                }
                onClick={() => selectLesson(item.id)}
              >
                <div className="school-card-emoji">
                  {item.emoji}
                </div>

                <strong>{item.title}</strong>

                <p>{item.description}</p>

                <span className="school-lesson-status">
                  {done ? "✅ Completed" : "▶ Start Lesson"}
                </span>
              </button>
            );
          })}
        </section>

        {/* SELECTED LESSON */}

        <section className="school-detail">

          <div className="school-detail-heading">
            <h2>
              {lesson.emoji} {lesson.title}
            </h2>

            <p>{lesson.description}</p>
          </div>

          <h3>📖 What You'll Learn</h3>

          <ul className="school-tips">
            {lesson.tips.map((tip, index) => (
              <li key={index}>{tip}</li>
            ))}
          </ul>

          {/* CELEBRATION */}

          {celebrating ? (
            <div className="school-celebration">
              <div className="school-party">
                🎉🏆🎉
              </div>

              <h2>Fantastic Cooking, Chef!</h2>

              <p>
                You've completed {lesson.title}
                and earned your progress!
              </p>

              <Link
                to="/achievements"
                className="school-start-link"
              >
                🏆 See My Badges
              </Link>

              <button
                type="button"
                className="school-primary-button"
                onClick={() => {
                  const nextLesson = lessons.find(
                    (item) => !completed.includes(item.id)
                  );

                  if (nextLesson) {
                    selectLesson(nextLesson.id);
                  } else {
                    selectLesson(lessons[0].id);
                  }
                }}
              >
                🎓 Continue Learning
              </button>
            </div>
          ) : (

            /* QUIZ */

            <div className="school-quiz">
              <h3>🧠 Billy's Cooking Quiz</h3>

              <p>
                Question {questionIndex + 1} of{" "}
                {lesson.questions.length}
              </p>

              <h4>{question.question}</h4>

              <div className="school-answers">
                {question.answers.map((answer, index) => {
                  let answerClass = "";

                  if (
                    showFeedback &&
                    index === question.correct
                  ) {
                    answerClass = "correct";
                  } else if (
                    showFeedback &&
                    index === selectedAnswer
                  ) {
                    answerClass = "incorrect";
                  } else if (
                    index === selectedAnswer
                  ) {
                    answerClass = "selected";
                  }

                  return (
                    <button
                      key={index}
                      type="button"
                      className={
                        `school-answer ${answerClass}`
                      }
                      onClick={() => answerQuestion(index)}
                      disabled={showFeedback}
                    >
                      {answer}
                    </button>
                  );
                })}
              </div>

              {showFeedback && (
                <div className="school-feedback">
                  <p>
                    {isCorrect
                      ? "🎉 Correct! Great job, Chef!"
                      : "💡 Not quite! Try again."}
                  </p>

                  <button
                    type="button"
                    className="school-primary-button"
                    onClick={nextQuestion}
                  >
                    {isCorrect
                      ? questionIndex ===
                        lesson.questions.length - 1
                        ? "🏆 Finish Lesson"
                        : "Next Question →"
                      : "🔄 Try Again"}
                  </button>
                </div>
              )}
            </div>
          )}
        </section>

        {/* ALL LESSONS COMPLETE */}

        {completedCount === lessons.length && (
          <section className="school-all-done">
            <h2>🏆 You're a Super Chef!</h2>

            <p>
              You completed every Cooking School lesson!
              Visit your Trophy Room to see your badges.
            </p>

            <Link
              to="/achievements"
              className="school-start-link"
            >
              🏆 View Achievements
            </Link>
          </section>
        )}

      </main>
    </div>
  );
}

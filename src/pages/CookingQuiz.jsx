
import { useState } from "react";
import { Link } from "react-router-dom";
import "../CookingQuiz.css";

const questions = [
  {
    question: "What should you do before preparing food?",
    answers: [
      "Wash your hands",
      "Watch television",
      "Put on sunglasses",
      "Go outside"
    ],
    correct: 0
  },
  {
    question: "Which of these is a fruit?",
    answers: [
      "Bread",
      "Strawberry",
      "Rice",
      "Cheese"
    ],
    correct: 1
  },
  {
    question: "What do we use to measure ingredients?",
    answers: [
      "A pillow",
      "A pencil",
      "Measuring cups",
      "A clock"
    ],
    correct: 2
  },
  {
    question: "Who should help you with hot kitchen appliances?",
    answers: [
      "Nobody",
      "Your pet",
      "A toy",
      "A trusted grown-up"
    ],
    correct: 3
  },
  {
    question: "Which ingredient is commonly used in pancakes?",
    answers: [
      "Flour",
      "Lettuce",
      "Pasta",
      "Rice"
    ],
    correct: 0
  },
  {
    question: "Which country is famous for pizza?",
    answers: [
      "Japan",
      "Italy",
      "Canada",
      "India"
    ],
    correct: 1
  },
  {
    question: "Where should most fresh milk be stored?",
    answers: [
      "Under your bed",
      "On the windowsill",
      "In the refrigerator",
      "In a backpack"
    ],
    correct: 2
  },
  {
    question: "Which ingredient is used to make guacamole?",
    answers: [
      "Chocolate",
      "Blueberries",
      "Bread",
      "Avocado"
    ],
    correct: 3
  },
  {
    question: "What should you do if you have a food allergy?",
    answers: [
      "Check ingredients with a grown-up",
      "Ignore the ingredients",
      "Guess what is inside",
      "Eat it without checking"
    ],
    correct: 0
  },
  {
    question: "Which food is commonly eaten for breakfast?",
    answers: [
      "Popcorn",
      "Oatmeal",
      "French fries",
      "Garlic bread"
    ],
    correct: 1
  },
  {
    question: "What is the main ingredient in a banana smoothie?",
    answers: [
      "Potatoes",
      "Rice",
      "Bananas",
      "Onions"
    ],
    correct: 2
  },
  {
    question: "Which tool helps you mix ingredients?",
    answers: [
      "A ruler",
      "A toothbrush",
      "A pencil",
      "A mixing spoon"
    ],
    correct: 3
  },
  {
    question: "What should you do before starting a new recipe?",
    answers: [
      "Read the whole recipe",
      "Skip the instructions",
      "Hide the ingredients",
      "Throw away the recipe"
    ],
    correct: 0
  },
  {
    question: "Which of these is a vegetable?",
    answers: [
      "Chocolate",
      "Broccoli",
      "Yogurt",
      "Bread"
    ],
    correct: 1
  },
  {
    question: "What should you do after preparing food?",
    answers: [
      "Leave everything on the floor",
      "Hide the dishes",
      "Clean your workspace",
      "Forget about the kitchen"
    ],
    correct: 2
  }
];

const HIGH_SCORE_KEY = "billy-quiz-high-score";

function readHighScore() {
  try {
    return Number(
      localStorage.getItem(HIGH_SCORE_KEY)
    ) || 0;
  } catch {
    return 0;
  }
}

export default function CookingQuiz() {

  const [questionIndex, setQuestionIndex] =
    useState(0);

  const [selected, setSelected] =
    useState(null);

  const [score, setScore] =
    useState(0);

  const [finished, setFinished] =
    useState(false);

  const [highScore, setHighScore] =
    useState(readHighScore);

  const currentQuestion = questions[questionIndex];

  const maxScore = questions.length * 10;

  function chooseAnswer(index) {

    if (selected !== null || finished) return;

    setSelected(index);

    if (index === currentQuestion.correct) {
      setScore(previous => previous + 10);
    }
  }

  function nextQuestion() {

    if (selected === null) return;

    if (questionIndex === questions.length - 1) {

      setFinished(true);

      if (score > highScore) {

        setHighScore(score);

        try {
          localStorage.setItem(
            HIGH_SCORE_KEY,
            String(score)
          );
        } catch {
          // The score remains available for this session.
        }

      }

    } else {

      setQuestionIndex(previous => previous + 1);
      setSelected(null);

    }
  }

  function restartQuiz() {
    setQuestionIndex(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  }

  function getRank() {

    const percentage = score / maxScore;

    if (percentage === 1) {
      return "🏆 Master Chef";
    }

    if (percentage >= 0.8) {
      return "🌟 Super Chef";
    }

    if (percentage >= 0.5) {
      return "👨‍🍳 Junior Chef";
    }

    return "🥣 Learning Chef";
  }

  return (
    <div className="quiz-page">

      <header className="quiz-header">

        <Link to="/" className="quiz-brand">
          👨‍🍳 Billy the Chef
        </Link>

        <Link to="/dashboard">
          🏠 Dashboard
        </Link>

      </header>

      <main className="quiz-main">

        <span className="quiz-new">
          🚀 NEW IN UPDATE 3.0
        </span>

        <h1>🎮 Billy's Cooking Quiz</h1>

        <p>
          Test your cooking knowledge and
          become a kitchen superstar!
        </p>

        <div className="quiz-stats">

          <div>
            <span>⭐ Your Score</span>
            <strong>{score}</strong>
          </div>

          <div>
            <span>🏆 High Score</span>
            <strong>{highScore}</strong>
          </div>

          <div>
            <span>❓ Questions</span>
            <strong>{questions.length}</strong>
          </div>

        </div>

        {!finished ? (

          <section className="quiz-card">

            <div className="quiz-progress-label">
              Question {questionIndex + 1} of{" "}
              {questions.length}
            </div>

            <div className="quiz-progress">

              <div
                className="quiz-progress-fill"
                style={{
                  width: `${
                    ((questionIndex + 1) /
                      questions.length) * 100
                  }%`
                }}
              />

            </div>

            <h2>{currentQuestion.question}</h2>

            <div className="quiz-answers">

              {currentQuestion.answers.map(
                (answer, index) => {

                  let answerClass = "quiz-answer";

                  if (selected !== null) {

                    if (
                      index === currentQuestion.correct
                    ) {
                      answerClass += " correct";
                    } else if (index === selected) {
                      answerClass += " incorrect";
                    }

                  }

                  return (

                    <button
                      key={index}
                      className={answerClass}
                      disabled={selected !== null}
                      onClick={() => chooseAnswer(index)}
                    >

                      <span>
                        {String.fromCharCode(65 + index)}.
                      </span>

                      {answer}

                    </button>

                  );

                }
              )}

            </div>

            {selected !== null && (

              <div
                className={
                  selected === currentQuestion.correct
                    ? "quiz-feedback good"
                    : "quiz-feedback try-again"
                }
                role="status"
              >

                {selected === currentQuestion.correct
                  ? "🎉 Correct! You earned 10 points!"
                  : `Good try! The correct answer is: ${
                      currentQuestion.answers[
                        currentQuestion.correct
                      ]
                    }`}

              </div>

            )}

            <button
              className="quiz-next"
              disabled={selected === null}
              onClick={nextQuestion}
            >

              {questionIndex === questions.length - 1
                ? "🏆 See My Results"
                : "Next Question →"}

            </button>

          </section>

        ) : (

          <section className="quiz-card quiz-results">

            <div className="quiz-trophy">
              🏆
            </div>

            <h2>Quiz Complete!</h2>

            <h3>{getRank()}</h3>

            <div className="quiz-final-score">
              {score} / {maxScore}
            </div>

            <p>
              You answered {score / 10} out of{" "}
              {questions.length} questions correctly!
            </p>

            <p>
              ⭐ Your accuracy:{" "}
              {Math.round((score / maxScore) * 100)}%
            </p>

            <p>
              Keep learning and practicing
              with Billy the Chef!
            </p>

            <button
              className="quiz-next"
              onClick={restartQuiz}
            >
              🔄 Play Again
            </button>

            <Link
              to="/dashboard"
              className="quiz-back"
            >
              🏠 Back to Dashboard
            </Link>

          </section>

        )}

        <p className="quiz-note">
          🛡️ Remember to ask a grown-up for help
          when cooking. Keep learning and have fun!
        </p>

      </main>

    </div>
  );
}

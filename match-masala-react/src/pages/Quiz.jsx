import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import ThemeToggle from "../components/ThemeToggle.jsx";
import useTheme from "../hooks/useTheme.js";
import usePageSetup from "../hooks/usePageSetup.js";
import quizQuestions, { quizResults } from "../data/quizQuestions.js";

const TOTAL_QUESTIONS = 15;

// VIBE CHECK QUIZ PAGE (was quiz.html)
export default function Quiz() {
  usePageSetup("Vibe Check 💘 | Match Masala");
  const { theme, toggleTheme } = useTheme(true);

  // answers maps each question name to the INDEX of the option the user picked.
  // Example: { q1: 2, q2: 0 }. We store the index (not the value) because the
  // playful questions all use the value "fun", so the value alone can't tell options apart.
  const [answers, setAnswers] = useState({});

  // result is null until the quiz is submitted, then holds { icon, title, description }
  const [result, setResult] = useState(null);
  const resultRef = useRef(null);

  // Progress: one answer per question, so the number of answers = number of answered questions
  const answeredCount = Object.keys(answers).length;
  const progressPercent = (answeredCount / TOTAL_QUESTIONS) * 100;

  // After a result appears, scroll it into view (smooth and centred, same as the original)
  useEffect(() => {
    if (result && resultRef.current) {
      resultRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [result]);

  function handleAnswerChange(questionName, optionIndex) {
    setAnswers((previous) => ({ ...previous, [questionName]: optionIndex }));
  }

  // Runs only after the browser has checked that every question is answered (the "required" attribute)
  function handleSubmit(event) {
    event.preventDefault();

    // Add up the values of the 9 "serious" questions (each answer is 0, 1 or 2)
    let score = 0;
    quizQuestions.forEach((question) => {
      if (!question.scored) return;
      const chosenIndex = answers[question.name];
      if (chosenIndex !== undefined) {
        score += Number(question.options[chosenIndex].value);
      }
    });

    // The average decides which result to show
    const average = score / quizQuestions.filter((question) => question.scored).length;

    let chosenResult;
    if (average > 1.6) chosenResult = quizResults.forever;
    else if (average > 0.8) chosenResult = quizResults.builder;
    else chosenResult = quizResults.explorer;

    // Copy the object so React sees a new value even if the same result is shown twice
    setResult({ ...chosenResult });
  }

  return (
    <>
      <Navbar
        links={[
          { to: "/#vibes", label: "Vibes" },
          { to: "/explore", label: "Explore" },
          { to: "/quiz#quiz", label: "Vibe Check" },
          { to: "/#stories", label: "Stories" },
          { to: "/#how", label: "How It Works" },
        ]}
        mobileHeart={{ to: "/" }}
      >
        <ThemeToggle theme={theme} onToggle={toggleTheme} />
        <Link to="/" className="login-link">← Back</Link>
        <Link to="/#all-profiles" className="btn btn-small">Find Jodi 💘</Link>
      </Navbar>

      <main>
        <section className="quiz-page" id="quiz">
          {/* Decorative floating emojis */}
          <span className="quiz-floating quiz-emoji-one">💚</span>
          <span className="quiz-floating quiz-emoji-two">✨</span>
          <span className="quiz-floating quiz-emoji-three">🌶️</span>
          <span className="quiz-floating quiz-emoji-four">💘</span>

          <div className="quiz-container">
            {/* INTRO */}
            <div className="quiz-intro">
              <span className="quiz-kicker">VIBE CHECK • LET'S GET TO KNOW YOU</span>

              <h1>
                What's your <span>relationship vibe?</span> 💘
              </h1>

              <p>
                A few questions. No awkward interviews.
                Just enough to understand your vibe, values
                and what you're actually looking for.
              </p>

              <div className="quiz-meta">
                <span>✨ Takes about 2 minutes</span>
                <span>💭 15 questions</span>
                <span>💚 No wrong answers</span>
              </div>
            </div>

            {/* STICKY PROGRESS BAR */}
            <div className="quiz-progress-card">
              <div className="quiz-progress-top">
                <span>Vibe Check</span>
                <strong>{answeredCount}/{TOTAL_QUESTIONS} Answered</strong>
              </div>
              <div className="quiz-progress-track">
                <span style={{ width: `${progressPercent}%` }}></span>
              </div>
            </div>

            {/* FORM: one fieldset per question, built from quizQuestions.js */}
            <form id="vibeQuizForm" onSubmit={handleSubmit}>
              {quizQuestions.map((question) => (
                <fieldset
                  key={question.name}
                  className={`question-card${question.fun ? " fun-question" : ""}`}
                >
                  <div className="question-number">{question.number}</div>
                  <div className="question-category">{question.category}</div>
                  <legend>{question.title}</legend>

                  <div className={question.layout ? `answer-grid ${question.layout}-options` : "answer-grid"}>
                    {question.options.map((option, optionIndex) => (
                      <label className="answer-card" key={option.text}>
                        <input
                          type="radio"
                          name={question.name}
                          value={option.value}
                          checked={answers[question.name] === optionIndex}
                          onChange={() => handleAnswerChange(question.name, optionIndex)}
                          required={optionIndex === 0}
                        />
                        <span className="answer-text">{option.text}</span>
                        {option.icon && <span className="answer-icon">{option.icon}</span>}
                      </label>
                    ))}
                  </div>
                </fieldset>
              ))}

              {/* SUBMIT CARD */}
              <div className="quiz-submit-card">
                <div className="submit-heart">💘</div>
                <span className="quiz-kicker">THAT'S A WRAP</span>
                <h2>Ready to see your vibe?</h2>
                <p>
                  You've answered everything.
                  Let's see what your choices say about your relationship vibe.
                </p>
                <button type="submit" className="btn btn-primary quiz-submit">
                  Check My Vibe 💚
                </button>
                <small>No judgement. Just vibes. ✨</small>
              </div>
            </form>

            {/* RESULT (hidden until the quiz is submitted) */}
            <section
              className={`quiz-result${result ? " show" : ""}`}
              id="quizResult"
              ref={resultRef}
            >
              <span className="quiz-kicker">YOUR VIBE CHECK RESULT</span>

              <div className="result-icon" id="resultIcon">
                {result ? result.icon : "🌱"}
              </div>

              <h2 id="resultTitle">{result ? result.title : "Explorer"}</h2>

              <p id="resultDescription">
                {result ? result.description : "You're here to meet interesting people without rushing."}
              </p>

              <div className="result-path">
                <div><span>🌱</span> Explorer</div>
                <div><span>💜</span> Builder</div>
                <div><span>💍</span> Forever</div>
              </div>

              <Link to="/#all-profiles" className="btn btn-primary">
                Find My Jodi 💘
              </Link>
            </section>
          </div>
        </section>
      </main>
    </>
  );
}

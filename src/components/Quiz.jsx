import { useMemo, useState } from "react";
import { ArrowRight, Check, RotateCcw, X } from "lucide-react";

export default function Quiz({ questions, sectionName = "section", onFinish }) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [checked, setChecked] = useState(false);
  const [answers, setAnswers] = useState([]);
  const [finished, setFinished] = useState(false);

  const total = questions.length;
  const question = questions[index];
  const currentRecord = answers[index];
  const isCorrect = checked && selected === question.answer;
  const score = useMemo(
    () => answers.reduce((sum, a) => sum + (a?.correct ? 1 : 0), 0),
    [answers]
  );

  if (!total) return null;

  const choose = (optionIndex) => {
    if (checked) return;
    setSelected(optionIndex);
  };

  const check = () => {
    if (selected === null || checked) return;
    const correct = selected === question.answer;
    setChecked(true);
    setAnswers((prev) => {
      const next = [...prev];
      next[index] = { selected, correct };
      return next;
    });
  };

  const next = () => {
    if (index + 1 >= total) {
      setFinished(true);
      onFinish?.(score, total);
      return;
    }
    setIndex((i) => i + 1);
    const upcoming = answers[index + 1];
    setSelected(upcoming ? upcoming.selected : null);
    setChecked(Boolean(upcoming));
    // answers array is updated on check; read from state after advancing.
    if (upcoming) {
      setSelected(upcoming.selected);
      setChecked(true);
    } else {
      setSelected(null);
      setChecked(false);
    }
  };

  const retry = () => {
    setIndex(0);
    setSelected(null);
    setChecked(false);
    setAnswers([]);
    setFinished(false);
  };

  if (finished) {
    const pct = Math.round((score / total) * 100);
    const message =
      pct >= 85
        ? "Dialled in. Keep this standard on test day."
        : pct >= 60
          ? "Solid base. Re-read the explanations you missed."
          : "Worth a second pass. Read the playbook section, then retry.";
    return (
      <div className="quiz-result">
        <div
          className="quiz-result__ring"
          style={{ "--pct": `${pct * 3.6}deg` }}
          aria-hidden="true"
        >
          <div>
            <strong>
              {score}
              <span>/{total}</span>
            </strong>
            <small>{pct}%</small>
          </div>
        </div>
        <div className="quiz-result__copy">
          <p className="eyebrow">Quiz complete · {sectionName}</p>
          <h3>{message}</h3>
          <p>
            {pct >= 85
              ? "You know the rules. Now make them automatic under the clock."
              : pct >= 60
                ? "Turn each missed question into a one-line rule in your error log."
                : "Do not move on yet: the rules you missed are worth easy marks."}
          </p>
          <div className="quiz-result__actions">
            <button type="button" className="btn btn--ink" onClick={retry}>
              <RotateCcw size={16} /> Retry quiz
            </button>
          </div>
        </div>
      </div>
    );
  }

  const progress = ((index + (checked ? 1 : 0)) / total) * 100;

  return (
    <div className="quiz">
      <div className="quiz__top">
        <span className="mono">
          Question {String(index + 1).padStart(2, "0")} /{" "}
          {String(total).padStart(2, "0")}
        </span>
        <div className="quiz__progress" aria-hidden="true">
          <span style={{ width: `${progress}%` }} />
        </div>
        <span className="mono quiz__score">
          Score {score}/{answers.filter(Boolean).length || 0}
        </span>
      </div>

      <h3 className="quiz__question">{question.q}</h3>
      <div
        className="quiz__options"
        role="group"
        aria-label={`Question ${index + 1} options`}
      >
        {question.options.map((option, i) => {
          const isPicked = selected === i;
          const isAnswer = question.answer === i;
          const showRight = checked && isAnswer;
          const showWrong = checked && isPicked && !isAnswer;
          return (
            <button
              key={option}
              type="button"
              className={`quiz-option${isPicked ? " is-picked" : ""}${
                showRight ? " is-right" : ""
              }${showWrong ? " is-wrong" : ""}`}
              onClick={() => choose(i)}
              disabled={checked}
              aria-pressed={isPicked}
            >
              <span className="quiz-option__letter mono">
                {String.fromCharCode(65 + i)}
              </span>
              <span className="quiz-option__text">{option}</span>
              {showRight && (
                <span className="quiz-option__mark" aria-label="Correct answer">
                  <Check size={17} />
                </span>
              )}
              {showWrong && (
                <span className="quiz-option__mark" aria-label="Your answer, incorrect">
                  <X size={17} />
                </span>
              )}
            </button>
          );
        })}
      </div>

      {checked && (
        <div
          className={`quiz__feedback ${isCorrect ? "is-correct" : "is-wrong"}`}
          role="status"
        >
          <div className="quiz__feedback-head">
            <span className="quiz__verdict">
              {isCorrect ? (
                <>
                  <Check size={16} /> Correct
                </>
              ) : (
                <>
                  <X size={16} /> Not quite
                </>
              )}
            </span>
            {!isCorrect && (
              <span className="quiz__answer">
                Answer: {String.fromCharCode(65 + question.answer)}
              </span>
            )}
          </div>
          <p>{question.explain}</p>
        </div>
      )}

      <div className="quiz__actions">
        {!checked ? (
          <button
            type="button"
            className="btn btn--ink"
            onClick={check}
            disabled={selected === null}
          >
            Check answer <Check size={16} />
          </button>
        ) : (
          <button type="button" className="btn btn--ink" onClick={next}>
            {index + 1 >= total ? "See my score" : "Next question"}{" "}
            <ArrowRight size={16} />
          </button>
        )}
        <span className="quiz__hint mono">
          {checked
            ? "Read the why, then move on."
            : "Pick the single best answer."}
        </span>
      </div>
    </div>
  );
}

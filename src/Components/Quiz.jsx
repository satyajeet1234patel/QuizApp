import React, { useState, useRef, useEffect } from "react";
import "./Quiz.css";
import { data } from "../assets/data";

const Quiz = () => {
  const [index, setIndex] = useState(0);
  const [lock, setLock] = useState(false);
  const [score, setScore] = useState(0);
  const [result, setResult] = useState(false);

  // Create refs for the 4 option elements
  const optionRefs = [useRef(null), useRef(null), useRef(null), useRef(null)];

  // Derive the current question from data and index
  const question = data[index];

  useEffect(() => {
    // When index changes, clear classes on options (safety)
    optionRefs.forEach((r) => {
      if (r.current) {
        r.current.classList.remove("correct");
        r.current.classList.remove("wrong");
      }
    });
    // Reset lock when moving to a new question
    setLock(false);
  }, [index]); // runs whenever index changes

  const checkAns = (e, chosen) => {
    if (lock) return;
    if (!question) return;

    const correct = question.ans; // assuming ans is 1..4
    // safety: ensure the ref exists before adding classes
    if (chosen === correct) {
      if (e && e.currentTarget) {
        // e.currentTarget may not exist when calling from ref - we prefer using the ref
      }
      const ref = optionRefs[chosen - 1];
      if (ref && ref.current) ref.current.classList.add("correct");
      setScore((prev) => prev + 1);
    } else {
      const wrongRef = optionRefs[chosen - 1];
      if (wrongRef && wrongRef.current) wrongRef.current.classList.add("wrong");
      const correctRef = optionRefs[correct - 1];
      if (correctRef && correctRef.current) correctRef.current.classList.add("correct");
    }
    setLock(true);
  };

  const next = () => {
    if (!lock) return; // prevent skipping without answering
    if (index === data.length - 1) {
      setResult(true);
      return;
    }
    setIndex((prev) => prev + 1);
  };

  const reset = () => {
    setIndex(0);
    setScore(0);
    setLock(false);
    setResult(false);
    // clear classes
    optionRefs.forEach((r) => {
      if (r.current) {
        r.current.classList.remove("wrong");
        r.current.classList.remove("correct");
      }
    });
  };

  if (!question) return <div>Loading...</div>;

  return (
    <div className="container">
      <h1>Quiz App</h1>
      <hr />
      {!result ? (
        <>
          <h2>
            {index + 1}. {question.question}
          </h2>

          <ul>
            <li
              ref={optionRefs[0]}
              onClick={(e) => {
                checkAns(e, 1);
              }}
            >
              {question.option1}
            </li>
            <li
              ref={optionRefs[1]}
              onClick={(e) => {
                checkAns(e, 2);
              }}
            >
              {question.option2}
            </li>
            <li
              ref={optionRefs[2]}
              onClick={(e) => {
                checkAns(e, 3);
              }}
            >
              {question.option3}
            </li>
            <li
              ref={optionRefs[3]}
              onClick={(e) => {
                checkAns(e, 4);
              }}
            >
              {question.option4}
            </li>
          </ul>

          <button onClick={next}>Next</button>
          <div className="index">
            {index + 1} of {data.length} questions
          </div>
        </>
      ) : (
        <>
          <h2>
            You scored {score} out of {data.length}
          </h2>
          <button onClick={reset}>Reset</button>
        </>
      )}
    </div>
  );
};

export default Quiz;
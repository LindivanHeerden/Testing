"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { QUESTIONS, calcResult, type Answer, type TypeCode } from "@/lib/quiz-content";
import { QuizTopBar } from "./QuizTopBar";
import { WebQuestion } from "./WebQuestion";
import { WebCapture, type LeadData } from "./WebCapture";
import { WebCalculating } from "./WebCalculating";
import { WebResult } from "./WebResult";

type Stage = "question" | "capture" | "calculating" | "result";

export function QuizFlow() {
  const router = useRouter();
  const [stage, setStage] = useState<Stage>("question");
  const [qIndex, setQIndex] = useState(0);
  const [answers, setAnswers] = useState<(Answer | null)[]>(
    Array(QUESTIONS.length).fill(null),
  );
  const [lead, setLead] = useState<LeadData>({ name: "", email: "", phone: "", country: "" });
  const [result, setResult] = useState<TypeCode | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [stage, qIndex]);

  function exitToHome() {
    router.push("/");
  }

  function handleAnswer(answer: Answer) {
    const next = [...answers];
    next[qIndex] = answer;
    setAnswers(next);
    setTimeout(() => {
      if (qIndex < QUESTIONS.length - 1) setQIndex(qIndex + 1);
      else setStage("capture");
    }, 180);
  }

  function goBack() {
    if (stage === "question") {
      if (qIndex > 0) setQIndex(qIndex - 1);
      else exitToHome();
    } else if (stage === "capture") {
      setStage("question");
      setQIndex(QUESTIONS.length - 1);
    }
  }

  const progress =
    stage === "question"
      ? (qIndex + 1) / QUESTIONS.length
      : stage === "capture"
      ? 1
      : null;

  return (
    <div style={{ minHeight: "100vh" }}>
      {(stage === "question" || stage === "capture") && (
        <QuizTopBar onExit={exitToHome} progress={progress} />
      )}

      {stage === "question" && (
        <WebQuestion
          index={qIndex}
          total={QUESTIONS.length}
          question={QUESTIONS[qIndex]}
          selectedType={answers[qIndex]?.type}
          onAnswer={handleAnswer}
          onBack={goBack}
        />
      )}

      {stage === "capture" && (
        <WebCapture
          onSubmit={(data) => {
            setLead(data);
            setStage("calculating");
          }}
          onBack={goBack}
        />
      )}

      {stage === "calculating" && (
        <WebCalculating
          onDone={() => {
            setResult(calcResult(answers));
            setStage("result");
          }}
        />
      )}

      {stage === "result" && result && (
        <WebResult type={result} name={lead.name} email={lead.email} onRestart={exitToHome} />
      )}
    </div>
  );
}

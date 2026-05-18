"use client";

import { useState, useEffect, useCallback } from "react";
import { phrases } from "@/data/phrases";
import Link from "next/link";

type Question = {
  phrase: (typeof phrases)[0];
  choices: string[];
  correct: string;
};

const QUIZ_KEY = "thai_quiz_date";
const SCORE_KEY = "thai_quiz_score";
const QUIZ_COUNT = 10;

function getTodayStr() {
  return new Date().toISOString().slice(0, 10);
}

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}

function buildQuestions(pool: typeof phrases): Question[] {
  const selected = shuffle(pool).slice(0, QUIZ_COUNT);
  return selected.map((phrase) => {
    // 同カテゴリから優先的に選ぶ → ひっかけになる
    const sameCategory = phrases.filter(
      (p) => p.japanese !== phrase.japanese && p.category === phrase.category
    );
    const otherCategory = phrases.filter(
      (p) => p.japanese !== phrase.japanese && p.category !== phrase.category
    );
    const distractorPool = shuffle([...sameCategory, ...otherCategory]);
    const distractors = distractorPool.slice(0, 3).map((p) => p.japanese);
    const choices = shuffle([phrase.japanese, ...distractors]);
    return { phrase, choices, correct: phrase.japanese };
  });
}

function speak(thai: string) {
  if (typeof window === "undefined" || !window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(thai.split(" / ")[0]);
  utter.lang = "th-TH";
  utter.rate = 0.85;
  window.speechSynthesis.speak(utter);
}

type Phase = "start" | "quiz" | "retry" | "complete";

export default function QuizPage() {
  const [phase, setPhase] = useState<Phase>("start");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [current, setCurrent] = useState(0);
  const [wrong, setWrong] = useState<Question[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [correct, setCorrect] = useState(0);
  const [total, setTotal] = useState(0);
  const [todayDone, setTodayDone] = useState(false);
  const [todayScore, setTodayScore] = useState<{ correct: number; total: number } | null>(null);
  const [showExitConfirm, setShowExitConfirm] = useState(false);

  useEffect(() => {
    const lastDate = localStorage.getItem(QUIZ_KEY);
    const score = localStorage.getItem(SCORE_KEY);
    if (lastDate === getTodayStr() && score) {
      setTodayDone(true);
      setTodayScore(JSON.parse(score));
    }
  }, []);

  const startQuiz = useCallback((pool: typeof phrases, isRetry = false) => {
    const qs = buildQuestions(pool.length >= QUIZ_COUNT ? pool : phrases);
    setQuestions(qs);
    setCurrent(0);
    setWrong([]);
    setSelected(null);
    setShowExitConfirm(false);
    if (!isRetry) {
      setCorrect(0);
      setTotal(0);
    }
    setPhase("quiz");
  }, []);

  const handleChoice = (choice: string) => {
    if (selected !== null) return;
    setSelected(choice);
    const q = questions[current];
    const isCorrect = choice === q.correct;
    if (!isCorrect) {
      setWrong((prev) => [...prev, q]);
    } else {
      setCorrect((c) => c + 1);
    }
    setTotal((t) => t + 1);
  };

  const handleNext = () => {
    setSelected(null);
    if (current + 1 < questions.length) {
      setCurrent((c) => c + 1);
    } else {
      if (wrong.length === 0) {
        const score = { correct, total };
        localStorage.setItem(QUIZ_KEY, getTodayStr());
        localStorage.setItem(SCORE_KEY, JSON.stringify(score));
        setTodayDone(true);
        setTodayScore(score);
        setPhase("complete");
      } else {
        setPhase("retry");
      }
    }
  };

  const q = questions[current];

  // Start screen
  if (phase === "start") {
    return (
      <main className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-sm border border-gray-100 p-8 text-center">
          <p className="text-5xl mb-4">🧠</p>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">デイリークイズ</h1>
          <p className="text-gray-500 text-sm mb-6">
            今日の10問 — 間違えたものは全問正解するまで繰り返します
          </p>
          {todayDone && todayScore ? (
            <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 rounded-2xl">
              <p className="text-emerald-700 font-semibold">今日は完了しました！</p>
              <p className="text-emerald-600 text-sm">正答率: {todayScore.correct}/{todayScore.total}</p>
              <button
                onClick={() => { setTodayDone(false); startQuiz(phrases); }}
                className="mt-3 text-sm text-emerald-600 underline"
              >
                もう一度やる
              </button>
            </div>
          ) : (
            <button
              onClick={() => startQuiz(phrases)}
              className="w-full py-3 bg-indigo-600 text-white font-bold rounded-2xl hover:bg-indigo-700 transition text-lg"
            >
              スタート
            </button>
          )}
          <Link href="/learn" className="block mt-4 text-sm text-gray-400 hover:text-gray-600">
            ← フレーズ一覧に戻る
          </Link>
        </div>
      </main>
    );
  }

  // Retry screen
  if (phase === "retry") {
    return (
      <main className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-sm border border-gray-100 p-8 text-center">
          <p className="text-5xl mb-4">🔥</p>
          <h2 className="text-xl font-bold text-gray-800 mb-2">間違えた問題があります</h2>
          <p className="text-gray-500 text-sm mb-4">{wrong.length}問 — 全部正解するまで繰り返します！</p>
          <div className="flex flex-col gap-2 mb-6 text-left">
            {wrong.map((wq) => (
              <div key={wq.phrase.id} className="px-4 py-2 bg-red-50 border border-red-100 rounded-xl text-sm flex items-center justify-between">
                <div>
                  <span className="font-medium text-gray-700">{wq.phrase.thai}</span>
                  <span className="text-gray-400 ml-2 text-xs">{wq.phrase.romanization}</span>
                </div>
                <button
                  onClick={() => speak(wq.phrase.thai)}
                  className="text-indigo-400 hover:text-indigo-600 text-lg ml-2"
                  title="発音を聴く"
                >
                  🔊
                </button>
              </div>
            ))}
          </div>
          <button
            onClick={() => startQuiz(wrong.map((q) => q.phrase), true)}
            className="w-full py-3 bg-red-500 text-white font-bold rounded-2xl hover:bg-red-600 transition mb-3"
          >
            もう一度！
          </button>
          <Link href="/learn" className="block text-sm text-gray-400 hover:text-gray-600">
            やめて戻る
          </Link>
        </div>
      </main>
    );
  }

  // Complete screen
  if (phase === "complete") {
    const pct = Math.round((correct / total) * 100);
    return (
      <main className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-sm border border-gray-100 p-8 text-center">
          <p className="text-6xl mb-4">{pct === 100 ? "🎉" : pct >= 70 ? "💪" : "📚"}</p>
          <h2 className="text-2xl font-bold text-gray-800 mb-1">今日のクイズ完了！</h2>
          <p className="text-gray-500 text-sm mb-6">また明日チャレンジしよう</p>
          <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-5 mb-6">
            <p className="text-4xl font-bold text-indigo-600">{pct}%</p>
            <p className="text-gray-500 text-sm mt-1">正答率 {correct}/{total}</p>
          </div>
          <Link href="/learn" className="block w-full py-3 bg-indigo-600 text-white font-bold rounded-2xl hover:bg-indigo-700 transition">
            フレーズ練習に戻る
          </Link>
        </div>
      </main>
    );
  }

  // Quiz screen
  return (
    <main className="min-h-screen bg-gray-50 flex flex-col items-center px-4 pt-8">
      <div className="max-w-md w-full">
        {/* Top bar */}
        <div className="flex items-center justify-between mb-3">
          <button
            onClick={() => setShowExitConfirm(true)}
            className="text-sm text-gray-400 hover:text-gray-600 transition"
          >
            ✕ やめる
          </button>
          <span className="text-sm text-gray-500">{current + 1} / {questions.length}</span>
          <span className="text-sm text-gray-500">✅ {correct}</span>
        </div>

        {/* Progress bar */}
        <div className="h-2 bg-gray-200 rounded-full mb-6 overflow-hidden">
          <div
            className="h-full bg-indigo-400 rounded-full transition-all"
            style={{ width: `${((current) / questions.length) * 100}%` }}
          />
        </div>

        {/* Exit confirm modal */}
        {showExitConfirm && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 px-4">
            <div className="bg-white rounded-3xl p-8 max-w-sm w-full text-center shadow-xl">
              <p className="text-2xl mb-3">🚪</p>
              <p className="font-bold text-gray-800 mb-2">クイズを中断しますか？</p>
              <p className="text-sm text-gray-500 mb-6">今回の進捗は保存されません</p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowExitConfirm(false)}
                  className="flex-1 py-3 bg-gray-100 text-gray-700 font-bold rounded-2xl hover:bg-gray-200 transition"
                >
                  続ける
                </button>
                <Link
                  href="/learn"
                  className="flex-1 py-3 bg-red-500 text-white font-bold rounded-2xl hover:bg-red-600 transition text-center"
                >
                  やめる
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Question card */}
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8 mb-4 text-center">
          <p className="text-4xl font-bold text-gray-800 mb-3">{q.phrase.thai}</p>
          <p className="text-sm text-gray-400 mb-4">{q.phrase.romanization}</p>
          <button
            onClick={() => speak(q.phrase.thai)}
            className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-600 rounded-full text-sm font-medium hover:bg-indigo-100 transition"
          >
            🔊 発音を聴く
          </button>
          <p className="text-xs text-gray-300 mt-4">日本語の意味は？</p>
        </div>

        {/* Choices */}
        <div className="grid grid-cols-1 gap-3 mb-4">
          {q.choices.map((choice) => {
            let style = "bg-white border-gray-200 text-gray-700 hover:border-indigo-300 hover:bg-indigo-50";
            if (selected !== null) {
              if (choice === q.correct) {
                style = "bg-emerald-50 border-emerald-400 text-emerald-700 font-semibold";
              } else if (choice === selected && choice !== q.correct) {
                style = "bg-red-50 border-red-400 text-red-700";
              } else {
                style = "bg-white border-gray-200 text-gray-400";
              }
            }
            return (
              <button
                key={choice}
                onClick={() => handleChoice(choice)}
                className={`w-full px-5 py-4 rounded-2xl border-2 text-left transition font-medium ${style}`}
              >
                {choice}
              </button>
            );
          })}
        </div>

        {/* Feedback + Next */}
        {selected !== null && (
          <div className="text-center">
            {selected === q.correct ? (
              <p className="text-emerald-600 font-semibold mb-3">✅ 正解！</p>
            ) : (
              <div className="mb-3">
                <p className="text-red-500 font-semibold">❌ 不正解 — 正解: {q.correct}</p>
                {q.phrase.nuance && (
                  <p className="text-xs text-gray-500 mt-2 bg-yellow-50 border border-yellow-200 rounded-xl px-3 py-2">
                    💡 {q.phrase.nuance}
                  </p>
                )}
              </div>
            )}
            <button
              onClick={handleNext}
              className="w-full py-3 bg-indigo-600 text-white font-bold rounded-2xl hover:bg-indigo-700 transition"
            >
              {current + 1 < questions.length ? "次の問題 →" : "結果を見る"}
            </button>
          </div>
        )}
      </div>
    </main>
  );
}

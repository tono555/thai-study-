"use client";

import { useState, useCallback } from "react";
import type { Phrase } from "@/data/phrases";

type Props = {
  phrase: Phrase;
  learned: boolean;
  onToggleLearned: (id: string) => void;
};

export default function PhraseCard({ phrase, learned, onToggleLearned }: Props) {
  const [flipped, setFlipped] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [score, setScore] = useState<number | null>(null);
  const [transcript, setTranscript] = useState<string | null>(null);

  const speak = useCallback(() => {
    if (typeof window === "undefined" || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(phrase.thai.split(" / ")[0]);
    utter.lang = "th-TH";
    utter.rate = 0.85;
    utter.onstart = () => setSpeaking(true);
    utter.onend = () => setSpeaking(false);
    window.speechSynthesis.speak(utter);
  }, [phrase.thai]);

  const startRecording = useCallback(() => {
    if (typeof window === "undefined") return;
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("このブラウザは音声認識に対応していません。Chromeを使ってください。");
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = "th-TH";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    setIsRecording(true);
    setScore(null);
    setTranscript(null);

    recognition.onresult = (event: any) => {
      const result = event.results[0][0].transcript;
      setTranscript(result);
      const s = calcScore(phrase.thai.split(" / ")[0], result);
      setScore(s);
    };
    recognition.onerror = () => setIsRecording(false);
    recognition.onend = () => setIsRecording(false);
    recognition.start();
  }, [phrase.thai]);

  return (
    <div
      className={`relative rounded-2xl border-2 transition-all duration-200 cursor-pointer select-none
        ${learned ? "border-emerald-400 bg-emerald-50" : "border-gray-200 bg-white"}
        shadow-sm hover:shadow-md`}
      onClick={() => setFlipped((f) => !f)}
    >
      <div className="p-5">
        {/* Thai text */}
        <div className="text-center">
          <p className="text-3xl font-bold text-gray-800 mb-1">{phrase.thai}</p>
          <p className="text-sm text-gray-400">{phrase.romanization}</p>
        </div>

        {/* Flipped content */}
        {flipped && (
          <div className="mt-4 border-t border-gray-100 pt-4 space-y-2">
            <p className="text-xl font-semibold text-center text-indigo-700">{phrase.japanese}</p>
            {phrase.nuance && (
              <p className="text-xs text-gray-500 bg-yellow-50 border border-yellow-200 rounded-lg px-3 py-2">
                💡 {phrase.nuance}
              </p>
            )}
          </div>
        )}

        {/* Action buttons */}
        <div
          className="flex items-center justify-between mt-4 gap-2"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Speak button */}
          <button
            onClick={speak}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition
              ${speaking
                ? "bg-indigo-600 text-white"
                : "bg-indigo-50 text-indigo-600 hover:bg-indigo-100"
              }`}
          >
            {speaking ? "🔊 再生中..." : "🔊 聞く"}
          </button>

          {/* Record button */}
          <button
            onClick={startRecording}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition
              ${isRecording
                ? "bg-red-500 text-white animate-pulse"
                : "bg-red-50 text-red-500 hover:bg-red-100"
              }`}
          >
            {isRecording ? "🎤 録音中..." : "🎤 発音練習"}
          </button>

          {/* Learned toggle */}
          <button
            onClick={() => onToggleLearned(phrase.id)}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-sm font-medium transition
              ${learned
                ? "bg-emerald-500 text-white"
                : "bg-gray-100 text-gray-500 hover:bg-gray-200"
              }`}
          >
            {learned ? "✅ 覚えた" : "覚えた"}
          </button>
        </div>

        {/* Score result */}
        {score !== null && transcript !== null && (
          <div
            className="mt-3 p-3 rounded-xl text-sm bg-gray-50 border border-gray-200"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-gray-500">あなたの発音: <span className="text-gray-800 font-medium">{transcript}</span></p>
            <div className="flex items-center gap-2 mt-1">
              <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${
                    score >= 80 ? "bg-emerald-400" : score >= 50 ? "bg-yellow-400" : "bg-red-400"
                  }`}
                  style={{ width: `${score}%` }}
                />
              </div>
              <span className={`font-bold text-base ${
                score >= 80 ? "text-emerald-600" : score >= 50 ? "text-yellow-600" : "text-red-500"
              }`}>{score}点</span>
            </div>
            <p className="text-xs text-gray-400 mt-1">
              {score >= 80 ? "完璧！ネイティブに近い発音です 🎉" : score >= 50 ? "惜しい！もう一度挑戦してみよう 💪" : "難しいけど練習あるのみ！🔥"}
            </p>
          </div>
        )}

        {!flipped && (
          <p className="text-center text-xs text-gray-300 mt-3">タップして日本語を見る</p>
        )}
      </div>
    </div>
  );
}

function calcScore(target: string, spoken: string): number {
  const clean = (s: string) => s.replace(/[^ก-๙a-zA-Z]/g, "").toLowerCase();
  const t = clean(target);
  const s = clean(spoken);
  if (t === s) return 100;
  if (t.length === 0) return 0;
  const longer = Math.max(t.length, s.length);
  const dist = levenshtein(t, s);
  return Math.max(0, Math.round(((longer - dist) / longer) * 100));
}

function levenshtein(a: string, b: string): number {
  const m = a.length, n = b.length;
  const dp: number[][] = Array.from({ length: m + 1 }, (_, i) =>
    Array.from({ length: n + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0))
  );
  for (let i = 1; i <= m; i++)
    for (let j = 1; j <= n; j++)
      dp[i][j] = a[i - 1] === b[j - 1]
        ? dp[i - 1][j - 1]
        : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
  return dp[m][n];
}

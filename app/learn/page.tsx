"use client";

import { useState, useEffect, useMemo } from "react";
import { phrases, categories, type Category } from "@/data/phrases";
import PhraseCard from "@/components/PhraseCard";
import Link from "next/link";

const STORAGE_KEY = "thai_learned_ids";

export default function LearnPage() {
  const [activeCategory, setActiveCategory] = useState<Category | "全部">("全部");
  const [learned, setLearned] = useState<Set<string>>(new Set());
  const [showOnlyUnlearned, setShowOnlyUnlearned] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setLearned(new Set(JSON.parse(stored)));
    } catch {}
  }, []);

  const toggleLearned = (id: string) => {
    setLearned((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...next]));
      return next;
    });
  };

  const filtered = useMemo(() => {
    return phrases.filter((p) => {
      const matchCat = activeCategory === "全部" || p.category === activeCategory;
      const matchLearned = !showOnlyUnlearned || !learned.has(p.id);
      return matchCat && matchLearned;
    });
  }, [activeCategory, showOnlyUnlearned, learned]);

  const totalCount = phrases.length;
  const learnedCount = learned.size;
  const progress = Math.round((learnedCount / totalCount) * 100);

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h1 className="text-xl font-bold text-gray-800">🇹🇭 タイ語フレーズ練習</h1>
              <p className="text-xs text-gray-400">タイ人がよく使う日常会話</p>
            </div>
            <Link
              href="/quiz"
              className="shrink-0 px-4 py-2 bg-indigo-600 text-white text-sm font-bold rounded-full hover:bg-indigo-700 transition"
            >
              🧠 クイズ
            </Link>
            <div className="text-right">
              <p className="text-2xl font-bold text-indigo-600">{progress}%</p>
              <p className="text-xs text-gray-400">{learnedCount}/{totalCount} 覚えた</p>
            </div>
          </div>

          {/* Progress bar */}
          <div className="h-2 bg-gray-100 rounded-full overflow-hidden mb-3">
            <div
              className="h-full bg-gradient-to-r from-indigo-400 to-emerald-400 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Category tabs */}
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {(["全部", ...categories] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat as Category | "全部")}
                className={`shrink-0 px-3 py-1.5 rounded-full text-sm font-medium transition
                  ${activeCategory === cat
                    ? "bg-indigo-600 text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-2xl mx-auto px-4 py-4">
        {/* Filter toggle */}
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm text-gray-500">{filtered.length}件のフレーズ</p>
          <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
            <input
              type="checkbox"
              checked={showOnlyUnlearned}
              onChange={(e) => setShowOnlyUnlearned(e.target.checked)}
              className="rounded"
            />
            未習得のみ表示
          </label>
        </div>

        {/* Phrase cards */}
        <div className="space-y-3">
          {filtered.length === 0 ? (
            <div className="text-center py-16 text-gray-400">
              <p className="text-4xl mb-2">🎉</p>
              <p className="font-semibold">このカテゴリは全部覚えました！</p>
            </div>
          ) : (
            filtered.map((phrase) => (
              <PhraseCard
                key={phrase.id}
                phrase={phrase}
                learned={learned.has(phrase.id)}
                onToggleLearned={toggleLearned}
              />
            ))
          )}
        </div>

        {/* Usage hint */}
        <div className="mt-8 p-4 bg-indigo-50 rounded-xl text-sm text-indigo-700 border border-indigo-100">
          <p className="font-semibold mb-1">使い方</p>
          <ul className="space-y-1 text-xs text-indigo-600 list-disc list-inside">
            <li>カードをタップ → 日本語訳・ニュアンスを確認</li>
            <li>🔊 聞く → ネイティブ発音を聴く</li>
            <li>🎤 発音練習 → マイクで話してスコア確認（Chrome推奨）</li>
            <li>「覚えた」ボタン → 進捗を記録</li>
          </ul>
        </div>
      </div>
    </main>
  );
}

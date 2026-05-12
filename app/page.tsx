"use client";
import { useState } from "react";
import { LessonCard } from "../components/LessonCard";
import { VocabularyCard } from "../components/VocabularyCard";
import { ProgressStats } from "../components/ProgressStats";
import { BottomNav } from "../components/BottomNav";
import { Menu, Bell } from "lucide-react";

export default function App() {
  const [selectedTab, setSelectedTab] = useState("learn");

  const lessons = [
    {
      title: "Basic Greetings",
      description: "Learn how to say hello, goodbye, and introduce yourself",
      progress: 100,
      icon: "👋",
    },
    {
      title: "Numbers & Counting",
      description: "Master Swedish numbers from 1 to 100",
      progress: 75,
      icon: "🔢",
    },
    {
      title: "Food & Drinks",
      description: "Essential vocabulary for restaurants and grocery shopping",
      progress: 45,
      icon: "🍽️",
    },
    {
      title: "Family & Friends",
      description: "Talk about your relationships and loved ones",
      progress: 0,
      icon: "👨‍👩‍👧‍👦",
      isLocked: true,
    },
  ];

  const vocabulary = [
    {
      swedish: "Hej",
      english: "Hello",
      pronunciation: "hey",
      example: "Hej! Hur mår du? - Hello! How are you?",
    },
    {
      swedish: "Tack",
      english: "Thank you",
      pronunciation: "tahk",
      example: "Tack så mycket! - Thank you very much!",
    },
    {
      swedish: "Vatten",
      english: "Water",
      pronunciation: "vah-ten",
      example: "Kan jag få vatten? - Can I have water?",
    },
  ];

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-8">
      {/* Header */}
      <header className="sticky top-0 bg-background/95 backdrop-blur-sm border-b border-border z-40">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <button className="p-2 hover:bg-accent rounded-lg transition-colors md:hidden">
            <Menu className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2">
            <span className="text-2xl">🇸🇪</span>
            <h1 className="text-xl">Svenska</h1>
          </div>
          <button className="p-2 hover:bg-accent rounded-lg transition-colors relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-blue-500 rounded-full"></span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-6 space-y-8">
        {/* Welcome Section */}
        <section className="bg-linear-to-r from-blue-500 to-blue-600 rounded-2xl p-6 text-white shadow-lg">
          <h2 className="text-2xl mb-2">Welcome back! 👋</h2>
          <p className="text-blue-100 mb-4">
            Ready to continue your Swedish journey?
          </p>
          <button className="bg-white text-blue-600 px-6 py-2.5 rounded-lg hover:bg-blue-50 transition-colors">
            Continue Learning
          </button>
        </section>

        {/* Stats */}
        <section>
          <h2 className="mb-4">Your Progress</h2>
          <ProgressStats />
        </section>

        {/* Tabs */}
        <div className="border-b border-border">
          <div className="flex gap-6">
            <button
              onClick={() => setSelectedTab("learn")}
              className={`pb-3 px-2 border-b-2 transition-colors ${
                selectedTab === "learn"
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              Lessons
            </button>
            <button
              onClick={() => setSelectedTab("practice")}
              className={`pb-3 px-2 border-b-2 transition-colors ${
                selectedTab === "practice"
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              Flashcards
            </button>
          </div>
        </div>

        {/* Lessons Section */}
        {selectedTab === "learn" && (
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2>Your Lessons</h2>
              <span className="text-sm text-muted-foreground">
                {lessons.filter((l) => !l.isLocked).length} active
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {lessons.map((lesson, index) => (
                <LessonCard key={index} {...lesson} />
              ))}
            </div>
          </section>
        )}

        {/* Vocabulary Section */}
        {selectedTab === "practice" && (
          <section className="space-y-4">
            <div>
              <h2 className="mb-2">Flashcards</h2>
              <p className="text-sm text-muted-foreground">
                Tap to flip and reveal the translation
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {vocabulary.map((word, index) => (
                <VocabularyCard key={index} {...word} />
              ))}
            </div>
          </section>
        )}

        {/* Daily Goal */}
        <section className="bg-card rounded-lg p-6 border border-border">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3>Daily Goal</h3>
              <p className="text-sm text-muted-foreground">
                15 minutes of practice
              </p>
            </div>
            <span className="text-2xl">🎯</span>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">
                Today&apos;s Progress
              </span>
              <span>12 / 15 min</span>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <div className="h-full bg-linear-to-r from-green-500 to-green-600 w-[80%] transition-all duration-500"></div>
            </div>
          </div>
        </section>
      </main>

      {/* Bottom Navigation */}
      <BottomNav />
    </div>
  );
}

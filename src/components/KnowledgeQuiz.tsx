import { useState, useCallback } from "react";
import useScrollReveal from "@/hooks/useScrollReveal";
import { CheckCircle2, XCircle, ChevronRight, Trophy, BookOpen, RotateCcw, Brain, Sparkles, Star } from "lucide-react";

interface QuizQuestion {
  question: string;
  options: string[];
  correct: number;
  explanation: string;
  learnMore: { title: string; link: string };
  difficulty: "Easy" | "Medium" | "Hard";
}

const quizQuestions: QuizQuestion[] = [
  {
    question: "How many offspring can a single pair of mice produce in one year?",
    options: ["10–15", "20–30", "40–60+", "100+"],
    correct: 2,
    difficulty: "Medium",
    explanation: "A single pair can produce 5–10 litters per year with 6–8 pups each, totaling 40–60+ offspring. This is why early action is critical.",
    learnMore: { title: "How to Get Rid of Mice", link: "https://micegoneguide.com/how-to-get-rid-of-mice/" },
  },
  {
    question: "What is the most reliable sign of an active mouse infestation?",
    options: ["Seeing a mouse", "Fresh droppings", "Hearing scratching", "Finding nests"],
    correct: 1,
    difficulty: "Easy",
    explanation: "Fresh droppings (dark, moist, and soft) are the most reliable indicator because mice produce 50–75 droppings per day, making them easier to find than the mice themselves.",
    learnMore: { title: "Signs of Mice Infestation", link: "https://micegoneguide.com/signs-of-mice-infestation/" },
  },
  {
    question: "What is the smallest gap a mouse can squeeze through?",
    options: ["1 inch", "½ inch", "¼ inch (6mm)", "⅛ inch"],
    correct: 2,
    difficulty: "Hard",
    explanation: "Mice can squeeze through gaps as small as ¼ inch (6mm) — roughly the diameter of a pencil. This is why thorough sealing with steel wool and caulk is essential.",
    learnMore: { title: "How to Keep Mice Away", link: "https://micegoneguide.com/how-to-keep-mice-away-from-your-home/" },
  },
  {
    question: "Which natural repellent has the most evidence supporting its effectiveness?",
    options: ["Peppermint oil", "Ultrasonic devices", "Mothballs", "None are fully effective alone"],
    correct: 3,
    difficulty: "Medium",
    explanation: "No single natural repellent is reliably effective on its own. Research shows peppermint oil has limited, short-term effects. The best approach combines exclusion + traps + sanitation.",
    learnMore: { title: "Natural Mouse Repellents", link: "https://micegoneguide.com/natural-mouse-repellents/" },
  },
  {
    question: "What disease can you contract from improperly cleaning mouse droppings?",
    options: ["Tetanus", "Hantavirus", "Malaria", "Lyme disease"],
    correct: 1,
    difficulty: "Easy",
    explanation: "Hantavirus Pulmonary Syndrome (HPS) can be contracted by inhaling dust from dried mouse droppings or urine. Always wet droppings with bleach solution before cleaning — never sweep or vacuum dry droppings.",
    learnMore: { title: "Safe Droppings Cleanup", link: "https://micegoneguide.com/how-to-remove-mice-droppings-safely/" },
  },
  {
    question: "Where should you place mouse traps for maximum effectiveness?",
    options: ["In the center of rooms", "Along walls and baseboards", "Near windows", "In the attic only"],
    correct: 1,
    difficulty: "Medium",
    explanation: "Mice are thigmotactic — they prefer to travel along walls and edges. Place traps perpendicular to walls with the trigger end touching the baseboard for best results.",
    learnMore: { title: "How to Get Rid of Mice", link: "https://micegoneguide.com/how-to-get-rid-of-mice/" },
  },
  {
    question: "What time of year do mice most commonly enter homes?",
    options: ["Spring", "Summer", "Fall / early winter", "They enter equally year-round"],
    correct: 2,
    difficulty: "Easy",
    explanation: "Mice seek indoor shelter when outdoor temperatures drop in fall and early winter. This is the peak season for home invasions — prevention efforts should begin in late summer.",
    learnMore: { title: "How to Keep Mice Away", link: "https://micegoneguide.com/how-to-keep-mice-away-from-your-home/" },
  },
];

const getGrade = (score: number, total: number) => {
  const pct = (score / total) * 100;
  if (pct >= 86) return { label: "Mouse Control Expert", emoji: "🏆", color: "text-primary", bg: "bg-primary/10" };
  if (pct >= 57) return { label: "Solid Knowledge", emoji: "📚", color: "text-accent", bg: "bg-accent/10" };
  return { label: "Time to Learn More", emoji: "🔍", color: "text-muted-foreground", bg: "bg-muted" };
};

const difficultyColor: Record<string, string> = {
  Easy: "bg-primary/10 text-primary",
  Medium: "bg-accent/10 text-accent",
  Hard: "bg-destructive/10 text-destructive",
};

const KnowledgeQuiz = () => {
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [started, setStarted] = useState(false);
  const sectionRef = useScrollReveal(0);

  const question = quizQuestions[currentQ];
  const total = quizQuestions.length;

  const handleAnswer = useCallback((index: number) => {
    if (showExplanation) return;
    setSelected(index);
    setShowExplanation(true);
    if (index === question.correct) setScore((s) => s + 1);
  }, [showExplanation, question]);

  const handleNext = () => {
    if (currentQ < total - 1) {
      setCurrentQ((q) => q + 1);
      setSelected(null);
      setShowExplanation(false);
    } else {
      setFinished(true);
    }
  };

  const restart = () => {
    setCurrentQ(0);
    setSelected(null);
    setShowExplanation(false);
    setScore(0);
    setFinished(false);
    setStarted(false);
  };

  const grade = getGrade(score, total);

  return (
    <section ref={sectionRef} className="relative py-14 sm:py-24 md:py-32 overflow-hidden">
      {/* Rich decorative background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_100%,hsl(var(--accent)/0.08),transparent)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_20%_0%,hsl(var(--primary)/0.06),transparent)]" />
      <div className="absolute top-40 right-0 w-80 h-80 rounded-full bg-accent/[0.04] blur-3xl pointer-events-none" />

      <div className="relative mx-auto max-w-3xl px-4 sm:px-6">
        {!started ? (
          <div className="text-center">
            {/* Animated icon cluster */}
            <div className="mx-auto mb-8 relative w-24 h-24">
              <div className="absolute inset-0 rounded-3xl bg-accent/10 rotate-6" />
              <div className="absolute inset-0 rounded-3xl bg-accent/15 -rotate-3" />
              <div className="relative flex h-full w-full items-center justify-center rounded-3xl bg-accent/20 shadow-2xl shadow-accent/10">
                <Brain className="h-10 w-10 text-accent" strokeWidth={1.5} />
              </div>
            </div>

            <div className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-5 py-2 mb-6">
              <Sparkles className="h-3.5 w-3.5 text-accent" />
              <span className="text-xs font-bold uppercase tracking-widest text-accent font-body">
                Knowledge Challenge
              </span>
            </div>

            <h2 className="font-display text-3xl font-700 text-foreground sm:text-4xl md:text-5xl lg:text-6xl text-balance" style={{ lineHeight: '1.05' }}>
              How much do you know<br />
              <span className="text-accent">about mice?</span>
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground font-body text-pretty leading-relaxed">
              7 questions. Learn critical facts about mouse behavior, health risks, and effective control — with links to our <strong className="text-foreground">in-depth guides</strong>.
            </p>

            <button
              onClick={() => setStarted(true)}
              className="group mt-8 sm:mt-10 relative inline-flex items-center gap-2 sm:gap-3 rounded-xl bg-accent px-8 py-4 sm:px-12 sm:py-5 text-base sm:text-lg font-bold text-accent-foreground shadow-2xl shadow-accent/25 transition-all duration-300 hover:shadow-3xl hover:shadow-accent/35 hover:-translate-y-1 active:scale-[0.97] font-body overflow-hidden"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-700" />
              <BookOpen className="h-5 w-5" />
              Start the Quiz
              <ChevronRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </button>

            <div className="mt-6 sm:mt-8 flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-xs sm:text-sm text-muted-foreground font-body">
              <span className="flex items-center gap-1.5 sm:gap-2">
                <span className="flex h-5 w-5 sm:h-6 sm:w-6 items-center justify-center rounded-full bg-accent/10">
                  <Trophy className="h-2.5 w-2.5 sm:h-3 sm:w-3 text-accent" />
                </span>
                Earn your grade
              </span>
              <span className="flex items-center gap-1.5 sm:gap-2">
                <span className="flex h-5 w-5 sm:h-6 sm:w-6 items-center justify-center rounded-full bg-accent/10">
                  <BookOpen className="h-2.5 w-2.5 sm:h-3 sm:w-3 text-accent" />
                </span>
                Learn as you go
              </span>
              <span className="flex items-center gap-1.5 sm:gap-2">
                <span className="flex h-5 w-5 sm:h-6 sm:w-6 items-center justify-center rounded-full bg-accent/10">
                  <Star className="h-2.5 w-2.5 sm:h-3 sm:w-3 text-accent" />
                </span>
                3 difficulty levels
              </span>
            </div>
          </div>
        ) : finished ? (
          <div className="text-center">
            <div className={`mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-3xl ${grade.bg} shadow-xl`}>
              <Trophy className={`h-10 w-10 ${grade.color}`} strokeWidth={1.5} />
            </div>
            <p className="text-5xl mb-2">{grade.emoji}</p>
            <h3 className={`font-display text-4xl font-700 ${grade.color}`} style={{ lineHeight: '1.1' }}>
              {score} / {total} Correct
            </h3>
            <p className="mt-2 text-xl font-bold text-foreground font-body">{grade.label}</p>
            <p className="mx-auto mt-4 max-w-md text-base text-muted-foreground font-body text-pretty leading-relaxed">
              {score >= 6
                ? "Impressive! You clearly understand mouse control. Explore our guides for advanced strategies."
                : score >= 4
                ? "Good foundation! Read through our guides to fill in the gaps and protect your home."
                : "No worries — our guides cover everything you need. Start with the links below."}
            </p>

            <div className="mx-auto mt-10 max-w-md space-y-3 text-left">
              <p className="text-sm font-bold text-foreground font-body flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-accent" />
                Recommended reading:
              </p>
              {[
                { title: "How to Get Rid of Mice", link: "https://micegoneguide.com/how-to-get-rid-of-mice/" },
                { title: "Signs of Mice Infestation", link: "https://micegoneguide.com/signs-of-mice-infestation/" },
                { title: "Safe Droppings Cleanup", link: "https://micegoneguide.com/how-to-remove-mice-droppings-safely/" },
              ].map((g) => (
                <a
                  key={g.title}
                  href={g.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 rounded-xl border-2 border-border bg-card p-5 transition-all duration-200 hover:shadow-md hover:border-primary/30 hover:-translate-y-0.5 active:scale-[0.98]"
                >
                  <span className="text-sm font-bold text-foreground group-hover:text-primary transition-colors font-body">{g.title}</span>
                  <ChevronRight className="ml-auto h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                </a>
              ))}
            </div>

            <button
              onClick={restart}
              className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-accent hover:underline font-body"
            >
              <RotateCcw className="h-4 w-4" /> Take it again
            </button>
          </div>
        ) : (
          <div>
            {/* Progress with step dots */}
            <div className="mb-10">
              <div className="flex items-center justify-between text-sm font-semibold text-muted-foreground font-body mb-3">
                <span className="flex items-center gap-2">
                  Question {currentQ + 1} of {total}
                  <span className={`inline-flex items-center rounded-md px-2 py-0.5 text-[10px] font-bold ${difficultyColor[question.difficulty]}`}>
                    {question.difficulty}
                  </span>
                </span>
                <span className="text-accent">{score} correct so far</span>
              </div>
              <div className="h-2 w-full rounded-full bg-border overflow-hidden shadow-inner">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-accent to-accent/80 transition-all duration-700 ease-out"
                  style={{ width: `${((currentQ) / total) * 100}%` }}
                />
              </div>
              <div className="flex justify-between mt-3 px-1">
                {quizQuestions.map((_, i) => (
                  <div
                    key={i}
                    className={`flex h-5 w-5 sm:h-7 sm:w-7 items-center justify-center rounded-full text-[9px] sm:text-xs font-bold font-body transition-all duration-300 ${
                      i < currentQ
                        ? "bg-accent text-accent-foreground shadow-md shadow-accent/20"
                        : i === currentQ
                        ? "bg-accent/20 text-accent ring-2 ring-accent/40"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {i < currentQ ? "✓" : i + 1}
                  </div>
                ))}
              </div>
            </div>

            <h3 className="font-display text-xl sm:text-2xl font-700 text-foreground text-balance md:text-3xl" style={{ lineHeight: '1.2' }}>
              {question.question}
            </h3>

            <div className="mt-8 space-y-3">
              {question.options.map((opt, i) => {
                const isCorrect = i === question.correct;
                const isSelected = i === selected;
                let cardClass = "border-border bg-card hover:border-accent/40 hover:shadow-md hover:bg-accent/[0.02]";
                if (showExplanation) {
                  if (isCorrect) cardClass = "border-primary bg-primary/8 shadow-lg shadow-primary/10";
                  else if (isSelected) cardClass = "border-destructive bg-destructive/5 shadow-lg shadow-destructive/10";
                  else cardClass = "border-border bg-card opacity-40";
                }
                return (
                  <button
                    key={i}
                    onClick={() => handleAnswer(i)}
                    disabled={showExplanation}
                    className={`w-full text-left rounded-xl border-2 p-5 transition-all duration-200 active:scale-[0.98] ${cardClass} ${showExplanation ? "cursor-default" : "cursor-pointer"}`}
                  >
                    <div className="flex items-center gap-4">
                      {showExplanation ? (
                        isCorrect ? (
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-md">
                            <CheckCircle2 className="h-4 w-4" />
                          </span>
                        ) : isSelected ? (
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-destructive text-destructive-foreground shadow-md">
                            <XCircle className="h-4 w-4" />
                          </span>
                        ) : (
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                            {String.fromCharCode(65 + i)}
                          </span>
                        )
                      ) : (
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground text-sm font-bold font-body group-hover:bg-accent/15">
                          {String.fromCharCode(65 + i)}
                        </span>
                      )}
                      <span className="font-bold text-foreground font-body text-base">{opt}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            {showExplanation && (
              <div className="mt-8 rounded-xl border-2 border-primary/20 bg-primary/5 p-6 shadow-lg shadow-primary/5">
                <p className="text-base leading-relaxed text-foreground font-body">
                  <strong className="text-primary">{selected === question.correct ? "✓ Correct!" : "✗ Not quite."}</strong>{" "}
                  {question.explanation}
                </p>
                <a
                  href={question.learnMore.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline font-body"
                >
                  Read: {question.learnMore.title} <ChevronRight className="h-3.5 w-3.5" />
                </a>
              </div>
            )}

            {showExplanation && (
              <button
                onClick={handleNext}
                className="group mt-8 inline-flex items-center gap-2 rounded-xl bg-accent px-8 py-4 text-base font-bold text-accent-foreground shadow-lg shadow-accent/20 transition-all hover:shadow-xl hover:-translate-y-0.5 active:scale-[0.97] font-body"
              >
                {currentQ < total - 1 ? "Next Question" : "See Results"}
                <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default KnowledgeQuiz;

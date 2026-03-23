import { useState, useCallback } from "react";
import useScrollReveal from "@/hooks/useScrollReveal";
import { CheckCircle2, XCircle, ChevronRight, Trophy, BookOpen, RotateCcw } from "lucide-react";

interface QuizQuestion {
  question: string;
  options: string[];
  correct: number;
  explanation: string;
  learnMore: { title: string; link: string };
}

const quizQuestions: QuizQuestion[] = [
  {
    question: "How many offspring can a single pair of mice produce in one year?",
    options: ["10–15", "20–30", "40–60+", "100+"],
    correct: 2,
    explanation: "A single pair can produce 5–10 litters per year with 6–8 pups each, totaling 40–60+ offspring. This is why early action is critical.",
    learnMore: { title: "How to Get Rid of Mice", link: "https://micegoneguide.com/how-to-get-rid-of-mice/" },
  },
  {
    question: "What is the most reliable sign of an active mouse infestation?",
    options: ["Seeing a mouse", "Fresh droppings", "Hearing scratching", "Finding nests"],
    correct: 1,
    explanation: "Fresh droppings (dark, moist, and soft) are the most reliable indicator because mice produce 50–75 droppings per day, making them easier to find than the mice themselves.",
    learnMore: { title: "Signs of Mice Infestation", link: "https://micegoneguide.com/signs-of-mice-infestation/" },
  },
  {
    question: "What is the smallest gap a mouse can squeeze through?",
    options: ["1 inch", "½ inch", "¼ inch (6mm)", "⅛ inch"],
    correct: 2,
    explanation: "Mice can squeeze through gaps as small as ¼ inch (6mm) — roughly the diameter of a pencil. This is why thorough sealing with steel wool and caulk is essential.",
    learnMore: { title: "How to Keep Mice Away", link: "https://micegoneguide.com/how-to-keep-mice-away-from-your-home/" },
  },
  {
    question: "Which natural repellent has the most evidence supporting its effectiveness?",
    options: ["Peppermint oil", "Ultrasonic devices", "Mothballs", "None are fully effective alone"],
    correct: 3,
    explanation: "No single natural repellent is reliably effective on its own. Research shows peppermint oil has limited, short-term effects. The best approach combines exclusion + traps + sanitation.",
    learnMore: { title: "Natural Mouse Repellents", link: "https://micegoneguide.com/natural-mouse-repellents/" },
  },
  {
    question: "What disease can you contract from improperly cleaning mouse droppings?",
    options: ["Tetanus", "Hantavirus", "Malaria", "Lyme disease"],
    correct: 1,
    explanation: "Hantavirus Pulmonary Syndrome (HPS) can be contracted by inhaling dust from dried mouse droppings or urine. Always wet droppings with bleach solution before cleaning — never sweep or vacuum dry droppings.",
    learnMore: { title: "Safe Droppings Cleanup", link: "https://micegoneguide.com/how-to-remove-mice-droppings-safely/" },
  },
  {
    question: "Where should you place mouse traps for maximum effectiveness?",
    options: ["In the center of rooms", "Along walls and baseboards", "Near windows", "In the attic only"],
    correct: 1,
    explanation: "Mice are thigmotactic — they prefer to travel along walls and edges. Place traps perpendicular to walls with the trigger end touching the baseboard for best results.",
    learnMore: { title: "How to Get Rid of Mice", link: "https://micegoneguide.com/how-to-get-rid-of-mice/" },
  },
  {
    question: "What time of year do mice most commonly enter homes?",
    options: ["Spring", "Summer", "Fall / early winter", "They enter equally year-round"],
    correct: 2,
    explanation: "Mice seek indoor shelter when outdoor temperatures drop in fall and early winter. This is the peak season for home invasions — prevention efforts should begin in late summer.",
    learnMore: { title: "How to Keep Mice Away", link: "https://micegoneguide.com/how-to-keep-mice-away-from-your-home/" },
  },
];

const getGrade = (score: number, total: number) => {
  const pct = (score / total) * 100;
  if (pct >= 86) return { label: "Mouse Control Expert", emoji: "🏆", color: "text-primary" };
  if (pct >= 57) return { label: "Solid Knowledge", emoji: "📚", color: "text-accent" };
  return { label: "Time to Learn More", emoji: "🔍", color: "text-muted-foreground" };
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
  };

  const grade = getGrade(score, total);

  return (
    <section ref={sectionRef} className="relative py-20 md:py-28 overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 bg-gradient-to-tl from-accent/[0.04] via-transparent to-primary/[0.03]" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] rounded-full bg-accent/[0.04] blur-3xl pointer-events-none" />

      <div className="relative mx-auto max-w-3xl px-6">
        {!started ? (
          <div className="text-center">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/15 shadow-lg shadow-accent/10">
              <BookOpen className="h-8 w-8 text-accent" strokeWidth={1.5} />
            </div>
            <span className="inline-block rounded-full bg-accent/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-accent font-body">
              Knowledge Quiz
            </span>
            <h2 className="mt-4 font-display text-3xl font-600 text-foreground md:text-4xl lg:text-5xl text-balance leading-[1.1]">
              How much do you know about mice?
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-lg text-muted-foreground font-body text-pretty">
              7 questions. Learn critical facts about mouse behavior, health risks, and effective control — with links to our in-depth guides.
            </p>
            <button
              onClick={() => setStarted(true)}
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-accent px-10 py-4 text-base font-semibold text-accent-foreground shadow-lg shadow-accent/20 transition-all hover:shadow-xl hover:shadow-accent/30 hover:-translate-y-0.5 active:scale-[0.97] font-body"
            >
              <BookOpen className="h-5 w-5" /> Start the Quiz
            </button>
            <div className="mt-6 flex items-center justify-center gap-6 text-xs text-muted-foreground font-body">
              <span className="flex items-center gap-1.5"><Trophy className="h-3.5 w-3.5 text-accent" /> Earn your grade</span>
              <span className="flex items-center gap-1.5"><BookOpen className="h-3.5 w-3.5 text-accent" /> Learn as you go</span>
            </div>
          </div>
        ) : finished ? (
          <div className="text-center">
            <Trophy className={`mx-auto h-16 w-16 ${grade.color}`} strokeWidth={1.2} />
            <p className="mt-3 text-4xl">{grade.emoji}</p>
            <h3 className={`mt-2 font-display text-3xl font-600 ${grade.color}`}>
              {score} / {total} Correct
            </h3>
            <p className="mt-1 text-lg font-semibold text-foreground font-body">{grade.label}</p>
            <p className="mx-auto mt-3 max-w-md text-base text-muted-foreground font-body text-pretty">
              {score >= 6
                ? "Impressive! You clearly understand mouse control. Explore our guides for advanced strategies."
                : score >= 4
                ? "Good foundation! Read through our guides to fill in the gaps and protect your home."
                : "No worries — our guides cover everything you need. Start with the links below."}
            </p>

            <div className="mx-auto mt-8 max-w-md space-y-2 text-left">
              <p className="text-sm font-semibold text-foreground font-body">Recommended reading:</p>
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
                  className="group flex items-center gap-3 rounded-lg border border-border bg-card p-4 transition-all hover:shadow-sm hover:border-primary/30 active:scale-[0.98]"
                >
                  <span className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors font-body">{g.title}</span>
                  <ChevronRight className="ml-auto h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </a>
              ))}
            </div>

            <button
              onClick={restart}
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline font-body"
            >
              <RotateCcw className="h-4 w-4" /> Take it again
            </button>
          </div>
        ) : (
          <div>
            {/* Progress */}
            <div className="mb-6 flex items-center justify-between text-xs text-muted-foreground font-body">
              <span>Question {currentQ + 1} of {total}</span>
              <span>{score} correct so far</span>
            </div>
            <div className="mb-8 h-1.5 w-full rounded-full bg-border overflow-hidden">
              <div
                className="h-full rounded-full bg-accent transition-all duration-500 ease-out"
                style={{ width: `${((currentQ) / total) * 100}%` }}
              />
            </div>

            <h3 className="font-display text-2xl font-600 text-foreground text-balance leading-[1.2] md:text-3xl">
              {question.question}
            </h3>

            <div className="mt-6 space-y-3">
              {question.options.map((opt, i) => {
                const isCorrect = i === question.correct;
                const isSelected = i === selected;
                let borderClass = "border-border bg-card hover:border-primary/40";
                if (showExplanation) {
                  if (isCorrect) borderClass = "border-primary bg-primary/5";
                  else if (isSelected) borderClass = "border-destructive bg-destructive/5";
                  else borderClass = "border-border bg-card opacity-50";
                }
                return (
                  <button
                    key={i}
                    onClick={() => handleAnswer(i)}
                    disabled={showExplanation}
                    className={`w-full text-left rounded-lg border-2 p-4 transition-all duration-200 active:scale-[0.98] ${borderClass} ${showExplanation ? "cursor-default" : "cursor-pointer hover:shadow-sm"}`}
                  >
                    <div className="flex items-center gap-3">
                      {showExplanation ? (
                        isCorrect ? (
                          <CheckCircle2 className="h-5 w-5 shrink-0 text-primary" />
                        ) : isSelected ? (
                          <XCircle className="h-5 w-5 shrink-0 text-destructive" />
                        ) : (
                          <span className="h-5 w-5 shrink-0 rounded-full border-2 border-muted-foreground/30" />
                        )
                      ) : (
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 border-muted-foreground/40 text-xs font-bold text-muted-foreground font-body">
                          {String.fromCharCode(65 + i)}
                        </span>
                      )}
                      <span className="font-semibold text-foreground font-body">{opt}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            {showExplanation && (
              <div className="mt-6 rounded-lg border border-primary/20 bg-primary/5 p-5">
                <p className="text-sm leading-relaxed text-foreground font-body">
                  <strong>{selected === question.correct ? "Correct!" : "Not quite."}</strong>{" "}
                  {question.explanation}
                </p>
                <a
                  href={question.learnMore.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline font-body"
                >
                  Read: {question.learnMore.title} <ChevronRight className="h-3.5 w-3.5" />
                </a>
              </div>
            )}

            {showExplanation && (
              <button
                onClick={handleNext}
                className="mt-6 inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-shadow hover:shadow-lg active:scale-[0.97] font-body"
              >
                {currentQ < total - 1 ? "Next Question" : "See Results"} <ChevronRight className="h-4 w-4" />
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default KnowledgeQuiz;

import { useState, useCallback } from "react";
import useScrollReveal from "@/hooks/useScrollReveal";
import { ChevronRight, ChevronLeft, AlertTriangle, CheckCircle2, Info, Shield, Zap, Target, MousePointer2 } from "lucide-react";

interface Question {
  id: number;
  question: string;
  icon: string;
  options: { label: string; points: number; detail: string }[];
}

const questions: Question[] = [
  {
    id: 1,
    question: "Have you heard scratching, scurrying, or squeaking — especially at night?",
    icon: "🔊",
    options: [
      { label: "Yes, frequently", points: 3, detail: "Frequent nighttime noise is a strong indicator of active mice." },
      { label: "Once or twice", points: 2, detail: "Occasional sounds could mean early-stage activity." },
      { label: "Not sure / maybe", points: 1, detail: "Some sounds are subtle — keep monitoring." },
      { label: "No", points: 0, detail: "No auditory signs so far." },
    ],
  },
  {
    id: 2,
    question: "Have you found small, dark, rice-shaped droppings anywhere in your home?",
    icon: "🔍",
    options: [
      { label: "Yes, in multiple areas", points: 3, detail: "Widespread droppings = established infestation." },
      { label: "Yes, in one spot", points: 2, detail: "Localized droppings suggest a travel route." },
      { label: "I'm not sure what they look like", points: 1, detail: "Check our signs guide to identify droppings." },
      { label: "No droppings found", points: 0, detail: "No dropping evidence at this time." },
    ],
  },
  {
    id: 3,
    question: "Have you noticed gnaw marks, chewed wires, shredded paper, or damaged food packaging?",
    icon: "⚠️",
    options: [
      { label: "Yes, significant damage", points: 3, detail: "Gnaw damage indicates active and bold mice." },
      { label: "Minor signs", points: 2, detail: "Small marks can escalate quickly." },
      { label: "Not sure", points: 1, detail: "Check behind appliances and in pantries." },
      { label: "Nothing noticed", points: 0, detail: "No visible gnaw evidence." },
    ],
  },
  {
    id: 4,
    question: "Have you seen a live or dead mouse in your home?",
    icon: "🐭",
    options: [
      { label: "Yes, multiple times", points: 3, detail: "Seeing mice in daylight means a large population." },
      { label: "Once", points: 2, detail: "Even one sighting usually means more are hiding." },
      { label: "Only outside near the house", points: 1, detail: "Outdoor mice may seek entry when weather changes." },
      { label: "Never", points: 0, detail: "No visual confirmation." },
    ],
  },
  {
    id: 5,
    question: "Do you notice a musky, ammonia-like smell in enclosed areas (cabinets, closets, attic)?",
    icon: "👃",
    options: [
      { label: "Yes, strong odor", points: 3, detail: "Strong urine smell = long-term nesting." },
      { label: "Faint or occasional", points: 2, detail: "Subtle smells can indicate nearby nesting." },
      { label: "Not sure", points: 1, detail: "Mouse urine has a distinct stale smell." },
      { label: "No unusual smells", points: 0, detail: "No olfactory evidence." },
    ],
  },
];

interface Result {
  level: "none" | "low" | "moderate" | "high";
  title: string;
  description: string;
  icon: typeof CheckCircle2;
  color: string;
  bgColor: string;
  borderColor: string;
  guides: { title: string; link: string; why: string }[];
}

const getResult = (score: number): Result => {
  if (score <= 3) {
    return {
      level: "none",
      title: "Low Risk — No Clear Signs",
      description: "You're in good shape, but prevention is key. Mice are opportunistic — seal entry points and secure food sources before fall.",
      icon: CheckCircle2,
      color: "text-primary",
      bgColor: "bg-primary/10",
      borderColor: "border-primary/30",
      guides: [
        { title: "How to Keep Mice Away", link: "https://micegoneguide.com/how-to-keep-mice-away-from-your-home/", why: "Proactive prevention before problems start" },
        { title: "Signs of Mice Infestation", link: "https://micegoneguide.com/signs-of-mice-infestation/", why: "Know what to watch for" },
      ],
    };
  }
  if (score <= 7) {
    return {
      level: "low",
      title: "Early Warning Signs Detected",
      description: "You're seeing early indicators. Act now before a small problem becomes a full infestation — mice reproduce every 3 weeks.",
      icon: Info,
      color: "text-accent",
      bgColor: "bg-accent/10",
      borderColor: "border-accent/30",
      guides: [
        { title: "Signs of Mice Infestation", link: "https://micegoneguide.com/signs-of-mice-infestation/", why: "Confirm what you're seeing" },
        { title: "How to Get Rid of Mice", link: "https://micegoneguide.com/how-to-get-rid-of-mice/", why: "Start removal early for fastest results" },
        { title: "Natural Mouse Repellents", link: "https://micegoneguide.com/natural-mouse-repellents/", why: "Try deterrents alongside traps" },
      ],
    };
  }
  if (score <= 11) {
    return {
      level: "moderate",
      title: "Active Infestation Likely",
      description: "Multiple signs point to mice actively living in your home. Immediate action with traps and exclusion is critical.",
      icon: AlertTriangle,
      color: "text-accent",
      bgColor: "bg-accent/15",
      borderColor: "border-accent/40",
      guides: [
        { title: "How to Get Rid of Mice", link: "https://micegoneguide.com/how-to-get-rid-of-mice/", why: "Your primary action plan" },
        { title: "Safe Droppings Cleanup", link: "https://micegoneguide.com/how-to-remove-mice-droppings-safely/", why: "Clean up safely — droppings carry disease" },
        { title: "How to Keep Mice Away", link: "https://micegoneguide.com/how-to-keep-mice-away-from-your-home/", why: "Seal entry points to stop re-entry" },
      ],
    };
  }
  return {
    level: "high",
    title: "Severe Infestation — Act Immediately",
    description: "Strong evidence of a well-established mouse population. You need a comprehensive removal plan right now. Consider professional help if DIY doesn't resolve within 2 weeks.",
    icon: AlertTriangle,
    color: "text-destructive",
    bgColor: "bg-destructive/10",
    borderColor: "border-destructive/30",
    guides: [
      { title: "How to Get Rid of Mice", link: "https://micegoneguide.com/how-to-get-rid-of-mice/", why: "Complete removal protocol — start today" },
      { title: "Safe Droppings Cleanup", link: "https://micegoneguide.com/how-to-remove-mice-droppings-safely/", why: "Critical for health safety" },
      { title: "Signs of Mice Infestation", link: "https://micegoneguide.com/signs-of-mice-infestation/", why: "Map all activity zones in your home" },
      { title: "How to Keep Mice Away", link: "https://micegoneguide.com/how-to-keep-mice-away-from-your-home/", why: "Prevent recurrence after removal" },
    ],
  };
};

const DiagnosticQuiz = () => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const sectionRef = useScrollReveal(0);

  const totalQuestions = questions.length;
  const currentQ = step >= 1 && step <= totalQuestions ? questions[step - 1] : null;
  const progress = step === 0 ? 0 : step > totalQuestions ? 100 : ((step - 1) / totalQuestions) * 100;

  const handleSelect = useCallback((points: number, optionIndex: number) => {
    setSelectedOption(optionIndex);
    setTimeout(() => {
      setAnswers((prev) => ({ ...prev, [step]: points }));
      setStep((s) => s + 1);
      setSelectedOption(null);
    }, 400);
  }, [step]);

  const totalScore = Object.values(answers).reduce((a, b) => a + b, 0);
  const result = getResult(totalScore);

  const restart = () => {
    setStep(0);
    setAnswers({});
    setSelectedOption(null);
  };

  return (
    <section ref={sectionRef} className="relative py-14 sm:py-24 md:py-32 overflow-hidden">
      {/* Rich decorative background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,hsl(var(--primary)/0.08),transparent)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_80%_100%,hsl(var(--accent)/0.06),transparent)]" />
      <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-primary/[0.04] blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-accent/[0.04] blur-3xl pointer-events-none" />

      <div className="relative mx-auto max-w-3xl px-4 sm:px-6">
        {/* Intro */}
        {step === 0 && (
          <div className="text-center">
            {/* Animated icon cluster */}
            <div className="mx-auto mb-8 relative w-24 h-24">
              <div className="absolute inset-0 rounded-3xl bg-primary/10 rotate-6 transition-transform" />
              <div className="absolute inset-0 rounded-3xl bg-primary/15 -rotate-3 transition-transform" />
              <div className="relative flex h-full w-full items-center justify-center rounded-3xl bg-primary/20 shadow-2xl shadow-primary/10">
                <Target className="h-10 w-10 text-primary" strokeWidth={1.5} />
              </div>
            </div>

            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-5 py-2 mb-6">
              <Zap className="h-3.5 w-3.5 text-primary" />
              <span className="text-xs font-bold uppercase tracking-widest text-primary font-body">
                Interactive Assessment Tool
              </span>
            </div>

            <h2 className="font-display text-3xl font-700 text-foreground sm:text-4xl md:text-5xl lg:text-6xl text-balance" style={{ lineHeight: '1.05' }}>
              Do you have a<br />
              <span className="text-primary">mouse problem?</span>
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground font-body text-pretty leading-relaxed">
              Answer 5 quick questions and we'll diagnose your risk level — then point you to the <strong className="text-foreground">exact guide</strong> you need.
            </p>

            <button
              onClick={() => setStep(1)}
              className="group mt-8 sm:mt-10 relative inline-flex items-center gap-2 sm:gap-3 rounded-xl bg-primary px-8 py-4 sm:px-12 sm:py-5 text-base sm:text-lg font-bold text-primary-foreground shadow-2xl shadow-primary/25 transition-all duration-300 hover:shadow-3xl hover:shadow-primary/35 hover:-translate-y-1 active:scale-[0.97] font-body overflow-hidden"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-700" />
              <MousePointer2 className="h-5 w-5" />
              Start Free Assessment
              <ChevronRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </button>

            <p className="mt-4 text-xs text-muted-foreground font-body">Takes less than 60 seconds · No signup required</p>

            <div className="mt-6 sm:mt-8 flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-xs sm:text-sm text-muted-foreground font-body">
              <span className="flex items-center gap-1.5 sm:gap-2">
                <span className="flex h-5 w-5 sm:h-6 sm:w-6 items-center justify-center rounded-full bg-primary/10">
                  <Shield className="h-2.5 w-2.5 sm:h-3 sm:w-3 text-primary" />
                </span>
                Evidence-based
              </span>
              <span className="flex items-center gap-1.5 sm:gap-2">
                <span className="flex h-5 w-5 sm:h-6 sm:w-6 items-center justify-center rounded-full bg-primary/10">
                  <Target className="h-2.5 w-2.5 sm:h-3 sm:w-3 text-primary" />
                </span>
                Personalized
              </span>
              <span className="flex items-center gap-1.5 sm:gap-2">
                <span className="flex h-5 w-5 sm:h-6 sm:w-6 items-center justify-center rounded-full bg-primary/10">
                  <CheckCircle2 className="h-2.5 w-2.5 sm:h-3 sm:w-3 text-primary" />
                </span>
                Free forever
              </span>
            </div>
          </div>
        )}

        {/* Questions */}
        {currentQ && (
          <div>
            {/* Progress bar with step indicators */}
            <div className="mb-10">
              <div className="flex items-center justify-between text-sm font-semibold font-body text-muted-foreground mb-3">
                <span className="flex items-center gap-2">
                  <span className="text-lg">{currentQ.icon}</span>
                  Question {step} of {totalQuestions}
                </span>
                <span className="text-primary">{Math.round(progress)}% complete</span>
              </div>
              <div className="h-2 w-full rounded-full bg-border overflow-hidden shadow-inner">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-primary to-primary/80 transition-all duration-700 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
              {/* Step dots */}
              <div className="flex justify-between mt-3 px-1">
                {questions.map((_, i) => (
                  <div
                    key={i}
                    className={`flex h-6 w-6 sm:h-7 sm:w-7 items-center justify-center rounded-full text-[10px] sm:text-xs font-bold font-body transition-all duration-300 ${
                      i < step - 1
                        ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                        : i === step - 1
                        ? "bg-primary/20 text-primary ring-2 ring-primary/40"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {i < step - 1 ? "✓" : i + 1}
                  </div>
                ))}
              </div>
            </div>

            <h3 className="font-display text-xl sm:text-2xl font-700 text-foreground text-balance md:text-3xl" style={{ lineHeight: '1.2' }}>
              {currentQ.question}
            </h3>

            <div className="mt-8 space-y-3">
              {currentQ.options.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => handleSelect(opt.points, i)}
                  className={`group w-full text-left rounded-xl border-2 p-5 transition-all duration-200 active:scale-[0.98] ${
                    selectedOption === i
                      ? "border-primary bg-primary/8 shadow-lg shadow-primary/10"
                      : "border-border bg-card hover:border-primary/40 hover:shadow-md hover:bg-primary/[0.02]"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <span className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-sm font-bold font-body transition-all ${
                      selectedOption === i
                        ? "bg-primary text-primary-foreground shadow-md"
                        : "bg-muted text-muted-foreground group-hover:bg-primary/15 group-hover:text-primary"
                    }`}>
                      {String.fromCharCode(65 + i)}
                    </span>
                    <div>
                      <p className="font-bold text-foreground font-body text-base">{opt.label}</p>
                      <p className="mt-1 text-sm text-muted-foreground font-body leading-relaxed">{opt.detail}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {step > 1 && (
              <button
                onClick={() => { setStep((s) => s - 1); setSelectedOption(null); }}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors font-body"
              >
                <ChevronLeft className="h-4 w-4" /> Previous question
              </button>
            )}
          </div>
        )}

        {/* Result */}
        {step > totalQuestions && (
          <div>
            <div className={`rounded-2xl border-2 ${result.borderColor} ${result.bgColor} p-8 md:p-12 shadow-xl`}>
              <div className="flex flex-col items-center text-center md:flex-row md:items-start md:text-left gap-6">
                <div className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl ${result.bgColor} shadow-lg`}>
                  <result.icon className={`h-8 w-8 ${result.color}`} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground font-body mb-2">
                    Your Result · Score {totalScore}/{totalQuestions * 3}
                  </p>
                  <h3 className={`font-display text-3xl font-700 ${result.color} md:text-4xl`} style={{ lineHeight: '1.1' }}>
                    {result.title}
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-foreground/80 font-body text-pretty">
                    {result.description}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-10">
              <h4 className="font-display text-xl font-700 text-foreground flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                  <Target className="h-4 w-4 text-primary" />
                </span>
                Your personalized action plan:
              </h4>
              <div className="mt-5 space-y-3">
                {result.guides.map((g, i) => (
                  <a
                    key={i}
                    href={g.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start gap-4 rounded-xl border-2 border-border bg-card p-6 transition-all duration-200 hover:shadow-lg hover:border-primary/30 hover:-translate-y-0.5 active:scale-[0.98]"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-sm font-bold text-primary font-body shadow-sm">
                      {i + 1}
                    </span>
                    <div className="min-w-0">
                      <p className="font-bold text-foreground group-hover:text-primary transition-colors font-body text-base">
                        {g.title}
                      </p>
                      <p className="mt-1 text-sm text-muted-foreground font-body">{g.why}</p>
                    </div>
                    <ChevronRight className="ml-auto mt-1 h-5 w-5 shrink-0 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                  </a>
                ))}
              </div>
            </div>

            <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4">
              <button
                onClick={restart}
                className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-border px-6 py-3 text-sm font-bold text-foreground transition-all hover:bg-muted hover:shadow-sm active:scale-[0.97] font-body"
              >
                Retake Assessment
              </button>
              <a
                href="https://micegoneguide.com/how-to-get-rid-of-mice/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-8 py-3 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:shadow-xl hover:-translate-y-0.5 active:scale-[0.97] font-body"
              >
                Go to Removal Guide <ChevronRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default DiagnosticQuiz;

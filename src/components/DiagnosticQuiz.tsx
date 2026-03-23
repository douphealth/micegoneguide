import { useState, useCallback } from "react";
import useScrollReveal from "@/hooks/useScrollReveal";
import { ChevronRight, ChevronLeft, AlertTriangle, CheckCircle2, Info } from "lucide-react";

interface Question {
  id: number;
  question: string;
  options: { label: string; points: number; detail: string }[];
}

const questions: Question[] = [
  {
    id: 1,
    question: "Have you heard scratching, scurrying, or squeaking — especially at night?",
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
    guides: [
      { title: "How to Get Rid of Mice", link: "https://micegoneguide.com/how-to-get-rid-of-mice/", why: "Complete removal protocol — start today" },
      { title: "Safe Droppings Cleanup", link: "https://micegoneguide.com/how-to-remove-mice-droppings-safely/", why: "Critical for health safety" },
      { title: "Signs of Mice Infestation", link: "https://micegoneguide.com/signs-of-mice-infestation/", why: "Map all activity zones in your home" },
      { title: "How to Keep Mice Away", link: "https://micegoneguide.com/how-to-keep-mice-away-from-your-home/", why: "Prevent recurrence after removal" },
    ],
  };
};

const DiagnosticQuiz = () => {
  const [step, setStep] = useState(0); // 0 = intro, 1-5 = questions, 6 = result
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
    <section ref={sectionRef} className="relative py-20 md:py-28 overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.04] via-transparent to-accent/[0.04]" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-primary/[0.03] blur-3xl pointer-events-none" />

      <div className="relative mx-auto max-w-3xl px-6">
        {/* Intro */}
        {step === 0 && (
          <div className="text-center">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 shadow-lg shadow-primary/5">
              <AlertTriangle className="h-8 w-8 text-primary" strokeWidth={1.5} />
            </div>
            <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary font-body">
              Interactive Assessment Tool
            </span>
            <h2 className="mt-4 font-display text-3xl font-600 text-foreground md:text-4xl lg:text-5xl text-balance leading-[1.1]">
              Do you have a mouse problem?
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-lg text-muted-foreground font-body text-pretty">
              Answer 5 quick questions and we'll diagnose your risk level — then point you to the exact guide you need.
            </p>
            <button
              onClick={() => setStep(1)}
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-primary px-10 py-4 text-base font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5 active:scale-[0.97] font-body"
            >
              Start the Assessment <ChevronRight className="h-5 w-5" />
            </button>
            <p className="mt-3 text-xs text-muted-foreground font-body">Takes less than 60 seconds · No signup required</p>
            <div className="mt-6 flex items-center justify-center gap-6 text-xs text-muted-foreground font-body">
              <span className="flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-primary" /> Evidence-based</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-primary" /> Personalized results</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-primary" /> Free forever</span>
            </div>
          </div>
        )}

        {/* Questions */}
        {currentQ && (
          <div>
            {/* Progress */}
            <div className="mb-8">
              <div className="flex items-center justify-between text-xs font-body text-muted-foreground mb-2">
                <span>Question {step} of {totalQuestions}</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-border overflow-hidden">
                <div
                  className="h-full rounded-full bg-primary transition-all duration-500 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <h3 className="font-display text-2xl font-600 text-foreground text-balance leading-[1.2] md:text-3xl">
              {currentQ.question}
            </h3>

            <div className="mt-6 space-y-3">
              {currentQ.options.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => handleSelect(opt.points, i)}
                  className={`group w-full text-left rounded-lg border-2 p-4 transition-all duration-200 active:scale-[0.98] ${
                    selectedOption === i
                      ? "border-primary bg-primary/5 shadow-md"
                      : "border-border bg-card hover:border-primary/40 hover:shadow-sm"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 text-xs font-bold font-body transition-colors ${
                      selectedOption === i ? "border-primary bg-primary text-primary-foreground" : "border-muted-foreground/40 text-muted-foreground"
                    }`}>
                      {String.fromCharCode(65 + i)}
                    </span>
                    <div>
                      <p className="font-semibold text-foreground font-body">{opt.label}</p>
                      <p className="mt-0.5 text-sm text-muted-foreground font-body">{opt.detail}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {step > 1 && (
              <button
                onClick={() => { setStep((s) => s - 1); setSelectedOption(null); }}
                className="mt-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors font-body"
              >
                <ChevronLeft className="h-4 w-4" /> Previous question
              </button>
            )}
          </div>
        )}

        {/* Result */}
        {step > totalQuestions && (
          <div>
            <div className={`rounded-xl ${result.bgColor} p-8 md:p-10`}>
              <div className="flex items-start gap-4">
                <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${result.bgColor}`}>
                  <result.icon className={`h-6 w-6 ${result.color}`} />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground font-body">
                    Your Result · Score {totalScore}/{totalQuestions * 3}
                  </p>
                  <h3 className={`mt-1 font-display text-2xl font-600 ${result.color} md:text-3xl`}>
                    {result.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-foreground/80 font-body text-pretty">
                    {result.description}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <h4 className="font-display text-lg font-600 text-foreground">
                Recommended guides for you:
              </h4>
              <div className="mt-4 space-y-3">
                {result.guides.map((g, i) => (
                  <a
                    key={i}
                    href={g.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start gap-4 rounded-lg border border-border bg-card p-5 transition-all duration-200 hover:shadow-md hover:border-primary/30 active:scale-[0.98]"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary font-body">
                      {i + 1}
                    </span>
                    <div className="min-w-0">
                      <p className="font-semibold text-foreground group-hover:text-primary transition-colors font-body">
                        {g.title}
                      </p>
                      <p className="mt-0.5 text-sm text-muted-foreground font-body">{g.why}</p>
                    </div>
                    <ChevronRight className="ml-auto mt-1 h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary transition-colors" />
                  </a>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                onClick={restart}
                className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-muted active:scale-[0.97] font-body"
              >
                Retake Assessment
              </button>
              <a
                href="https://micegoneguide.com/how-to-get-rid-of-mice/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-shadow hover:shadow-lg active:scale-[0.97] font-body"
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

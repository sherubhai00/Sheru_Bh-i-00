"use client";
import { useEffect, useState } from "react";
import { Mic, ScanFace, BarChart3, Star, GraduationCap, Code2, Users, FileText, BookOpen, History, Gauge, Layers, MessageCircle, Briefcase, Building2, Languages, Trophy, Timer, Shield, Moon, Sun, Menu, X, ArrowRight, LucideIcon } from "lucide-react";

type Item = [LucideIcon, string, string];
const nav = [["Features", "features"], ["How it works", "how"], ["Practice modes", "modes"], ["Advanced", "advanced"], ["For colleges", "colleges"], ["FAQ", "faq"]];
const highlights: Item[] = [
  [Mic, "Voice analysis", "Pace, pauses, filler words and clarity."],
  [ScanFace, "Body language", "Face visibility, posture and eye contact."],
  [BarChart3, "Answer evaluation", "Correctness, completeness and relevance."],
  [Star, "Personal feedback", "A better answer and what to study next."]];
const features: Item[] = [
  [GraduationCap, "Viva practice", "DBMS, OS, CN, DSA, OOP and ML questions."],
  [Code2, "Technical interview", "Python, Java, SQL, React and more."],
  [Users, "HR interview", "Behavioural questions with a STAR checker."],
  [Gauge, "Readiness score", "One 0–100 score with a trend graph."],
  [FileText, "Resume analyzer", "Skills, ATS score and questions from your resume."],
  [BookOpen, "Learning center", "Notes, model answers, flashcards and quizzes."],
  [History, "Practice history", "Filter, compare and track past sessions."],
  [BarChart3, "PDF reports", "Question-by-question review you can download."]];
const advanced: Item[] = [
  [Layers, "Adaptive difficulty", "The next question follows how you did on the last one."],
  [MessageCircle, "Follow-up questions", "Weak answers get probed, as a real examiner would."],
  [Briefcase, "Job description match", "Paste a JD for a match percentage and tailored questions."],
  [Building2, "Company mode", "TCS, Infosys, Wipro, Accenture and product companies."],
  [Languages, "Three languages", "Practise in English, Hindi or Marathi."],
  [BookOpen, "Spaced repetition", "Flashcards built from your own mistakes."],
  [Trophy, "XP and badges", "Streaks, daily challenge and an optional leaderboard."],
  [Timer, "Pressure mode", "Timed answers and quick 5-minute rounds."]];
const modes = {
  Viva: { topics: ["DBMS", "Operating Systems", "Computer Networks", "DSA"], q: "What is normalization, and why is it used?" },
  Technical: { topics: ["Python", "Java", "SQL", "React"], q: "What is the difference between a list and a tuple in Python?" },
  HR: { topics: ["About yourself", "Teamwork", "Conflict", "Strengths"], q: "Describe a time you handled a conflict in a team." } };
type Mode = keyof typeof modes;
const options = { Difficulty: ["Easy", "Medium", "Hard", "Adaptive"], Questions: ["5", "10", "15"], Language: ["English", "Hindi", "Marathi"], "Answer by": ["Voice", "Text", "Both"] };
const faqs = [
  ["Do I need a camera?", "No. Webcam analysis is optional and you can practise with text only."],
  ["Is my video uploaded?", "No. Video is processed in your browser and only numeric metrics are sent."],
  ["Can I answer by typing?", "Yes. Choose voice, text or both before you start."],
  ["Are the AI scores final?", "No. Treat them as practice guidance, not as a grade."]];

function Head({ title, sub }: { title: string; sub: string }) {
  return <div className="mx-auto mb-10 max-w-2xl text-center"><h2 className="h text-3xl md:text-4xl">{title}</h2><p className="mt-3">{sub}</p></div>;
}
function Cards({ items }: { items: Item[] }) {
  return <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{items.map(([I, t, d]) =>
    <article key={t} className="glass p-6 transition hover:-translate-y-1"><span className="ico"><I /></span><h3 className="h mt-4 !font-bold">{t}</h3><p className="mt-1 text-sm">{d}</p></article>)}</div>;
}

export default function Home() {
  const [dark, setDark] = useState(false);
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<Mode>("Technical");
  const [topic, setTopic] = useState("Python");
  const [cfg, setCfg] = useState<Record<string, string>>({ Difficulty: "Adaptive", Questions: "10", Language: "English", "Answer by": "Both" });
  const [cam, setCam] = useState(false);
  useEffect(() => { try { setDark(localStorage.getItem("theme") === "dark"); } catch {} }, []);
  useEffect(() => { document.documentElement.classList.toggle("dark", dark); }, [dark]);
  const toggle = () => { setDark(!dark); try { localStorage.setItem("theme", dark ? "light" : "dark"); } catch {} };
  const links = nav.map(([l, id]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="hover:text-royal-600">{l}</a>);

  return (<>
    <header className="sticky top-0 z-50 bg-ivory/80 backdrop-blur-lg dark:bg-[#120d1f]/80">
      <nav className="wrap flex items-center justify-between py-4">
        <a href="#" className="h flex items-center gap-2 text-xl"><img src="/logo.svg" alt="" className="h-9 w-11" />VYRA AI</a>
        <div className="hidden gap-7 text-sm font-medium lg:flex">{links}</div>
        <div className="flex items-center gap-4">
          <button onClick={toggle} aria-label="Toggle dark mode">{dark ? <Sun /> : <Moon />}</button>
          <a href="/login" className="btn-primary !px-5 !py-2">Login</a>
          <button className="lg:hidden" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>{open ? <X /> : <Menu />}</button>
        </div>
      </nav>
      {open && <div className="wrap flex flex-col gap-4 pb-5 font-medium lg:hidden">{links}</div>}
    </header>

    <main className="overflow-hidden">
      <section className="relative">
        <svg className="pointer-events-none absolute inset-0 -z-10 h-full w-full" viewBox="0 0 1600 900" preserveAspectRatio="none" aria-hidden>
          <path d="M800 640C1150 560 1350 300 1600 80V420C1400 600 1100 720 800 640Z" fill="#7C3AED" opacity=".25" />
          <path d="M850 690C1200 650 1420 440 1600 300V520C1380 680 1100 760 850 690Z" fill="#F5B971" opacity=".3" />
        </svg>
        <div className="wrap grid items-center gap-10 py-16 lg:grid-cols-2">
          <div>
            <span className="rounded-full bg-violet-100 px-4 py-1.5 text-sm text-royal-700">AI-powered interview and viva simulator</span>
            <h1 className="h mt-6 text-5xl leading-[1.05] md:text-7xl">Practice. Analyze.<br /><span className="text-royal-600 dark:text-violet-300">Improve.</span></h1>
            <p className="mt-6 max-w-lg text-lg">Your personal AI interviewer. Answer by voice or text, see what you missed and walk into the real interview prepared.</p>
            <div className="mt-8 flex flex-wrap gap-4"><a href="#modes" className="btn-primary">Start your practice <ArrowRight size={18} /></a><a href="#room" className="chip !px-6 !py-3.5">See the practice room</a></div>
          </div>
          <div className="mx-auto grid aspect-square w-full max-w-sm place-items-center rounded-full border border-violet-300/40 bg-white/30 dark:bg-white/5"><img src="/logo.svg" alt="VYRA AI logo" className="w-3/4" /></div>
        </div>
        <div className="wrap"><Cards items={highlights} /></div>
      </section>

      <section id="how" className="wrap py-20">
        <Head title="Three steps to a better answer" sub="From picking a topic to reading your report." />
        <ol className="grid gap-4 md:grid-cols-3">{[["Choose a mode", "Pick viva, technical or HR, then your topic and settings."], ["Answer the AI", "Hear the question and reply by voice or text."], ["Read your report", "Get scores, mistakes, a model answer and a plan."]].map(([t, d], i) =>
          <li key={t} className="glass flex gap-4 p-6"><span className="ico font-bold">{i + 1}</span><div><h3 className="h !font-bold">{t}</h3><p className="text-sm">{d}</p></div></li>)}</ol>
      </section>

      <section id="modes" className="wrap py-10">
        <Head title="Set up your session" sub="Choose a mode and every option before you begin." />
        <div className="glass grid gap-8 p-6 md:p-10 lg:grid-cols-[3fr_2fr]">
          <div className="space-y-6">
            {[["Mode", Object.keys(modes), mode, (v: string) => { setMode(v as Mode); setTopic(modes[v as Mode].topics[0]); }] as const,
              ["Topic", modes[mode].topics, topic, setTopic] as const,
              ...Object.entries(options).map(([k, v]) => [k, v, cfg[k], (x: string) => setCfg({ ...cfg, [k]: x })] as const)
            ].map(([label, list, value, set]) =>
              <fieldset key={label}><legend className="h mb-2 text-sm !font-bold">{label}</legend><div className="flex flex-wrap gap-2">{list.map(o =>
                <button key={o} aria-pressed={o === value} onClick={() => set(o)} className={`chip ${o === value ? "chip-on" : ""}`}>{o}</button>)}</div></fieldset>)}
            <label className="flex items-center gap-3 text-sm"><input type="checkbox" checked={cam} onChange={e => setCam(e.target.checked)} className="h-4 w-4 accent-purple-700" />Turn on webcam analysis (optional)</label>
          </div>
          <aside className="self-start rounded-3xl bg-gradient-to-br from-royal-700 to-royal-600 p-7 text-white">
            <p className="text-sm text-violet-200">Sample question</p><p className="mt-2 text-2xl font-bold">{modes[mode].q}</p>
            <p className="mt-6 text-sm text-violet-100">{mode} practice on {topic}: {cfg.Questions} questions, {cfg.Difficulty.toLowerCase()} difficulty, {cfg.Language}, answers by {cfg["Answer by"].toLowerCase()}, webcam {cam ? "on" : "off"}.</p>
            <a href="/signup" className="mt-6 inline-block rounded-full bg-gold px-6 py-3 font-bold text-ink">Sign up to start</a>
          </aside>
        </div>
      </section>

      <section id="room" className="wrap py-20">
        <Head title="Inside the practice room" sub="A video-call style interview with feedback after every answer. Sample data shown." />
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-3xl bg-ink p-8 text-center text-white">
            <div className="mx-auto h-28 w-28 animate-pulse rounded-full bg-gradient-to-br from-violet-400 to-royal-700 shadow-[0_0_60px_#7C3AED]" />
            <div className="mt-6 flex h-10 items-center justify-center gap-1" aria-hidden>{[3, 6, 9, 5, 10, 7, 4, 8, 6, 3].map((n, i) => <span key={i} className="w-1.5 animate-pulse rounded-full bg-gold" style={{ height: n * 4, animationDelay: `${i * 120}ms` }} />)}</div>
            <p className="mt-6 text-xl font-bold">{modes.Technical.q}</p>
            <p className="mt-4 text-sm text-violet-200">Transcript: “A list is mutable, but a tuple, um, cannot be changed.”</p>
          </div>
          <div className="glass p-8">
            <h3 className="h text-2xl">Instant feedback: 7/10</h3>
            {([["Correctness", 9], ["Completeness", 5], ["Relevance", 9], ["Clarity", 7]] as const).map(([k, v]) =>
              <div key={k} className="mt-4"><div className="flex justify-between text-sm"><span>{k}</span><span>{v}/10</span></div><div className="mt-1 h-2 rounded-full bg-violet-100 dark:bg-white/10"><div className="h-2 rounded-full bg-royal-600" style={{ width: `${v * 10}%` }} /></div></div>)}
            <p className="mt-6 text-sm"><b>Missing:</b> tuples can be used as dictionary keys when their items are hashable.</p>
            <p className="mt-2 text-sm"><b>Follow-up:</b> Why can a list not be a dictionary key?</p>
          </div>
        </div>
      </section>

      <section id="features" className="wrap py-10"><Head title="Everything you need to prepare" sub="Practice, review and improve in one place." /><Cards items={features} /></section>
      <section id="advanced" className="wrap py-20"><Head title="Advanced tools" sub="For when basic question practice is not enough." /><Cards items={advanced} /></section>

      <section id="colleges" className="wrap grid gap-4 md:grid-cols-3">
        {([[Users, "Teachers and placement officers", "Create classes, assign viva topics and view student progress."], [Gauge, "Administrators", "Manage users and question banks, and monitor API usage."], [Shield, "Your privacy", "Camera and mic need your consent. Delete your data any time."]] as Item[]).map(([I, t, d]) =>
          <div key={t} className="glass p-8"><span className="ico"><I /></span><h3 className="h mt-4 text-xl">{t}</h3><p className="mt-2">{d}</p></div>)}
      </section>

      <section id="faq" className="mx-auto max-w-3xl px-6 py-20"><Head title="Questions students ask" sub="Short answers before you start." />
        {faqs.map(([q, a]) => <details key={q} className="glass mb-3 p-5"><summary className="h cursor-pointer !font-bold">{q}</summary><p className="mt-3">{a}</p></details>)}
      </section>

      <section className="wrap pb-20"><div className="rounded-[2rem] bg-gradient-to-r from-royal-700 to-royal-600 px-6 py-14 text-center text-white">
        <h2 className="text-3xl font-extrabold md:text-4xl">Interview tomorrow? Practise today.</h2>
        <a href="/signup" className="mt-7 inline-block rounded-full bg-gold px-8 py-3.5 font-bold text-ink">Create your account</a>
      </div></section>
    </main>

    <footer className="bg-ink text-violet-200">
      <div className="wrap grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div><p className="flex items-center gap-2 text-xl font-extrabold text-white"><img src="/logo.svg" alt="" className="h-9 w-11" />VYRA AI</p><p className="mt-3 text-sm">Practice. Analyze. Improve.</p></div>
        {([["Explore", nav.slice(0, 3)], ["More", nav.slice(3)], ["Account", [["Login", "/login"], ["Sign up", "/signup"], ["Forgot password", "/forgot-password"]]]] as [string, string[][]][]).map(([t, l]) =>
          <div key={t}><h3 className="font-bold text-white">{t}</h3><ul className="mt-3 space-y-2 text-sm">{l.map(([n, h]) => <li key={n}><a className="hover:text-gold" href={h.startsWith("/") ? h : `#${h}`}>{n}</a></li>)}</ul></div>)}
      </div>
      <p className="border-t border-white/10 py-5 text-center text-sm">© 2026 VYRA AI. Final-year capstone project.</p>
    </footer>
  </>);
}

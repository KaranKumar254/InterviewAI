import { motion } from 'framer-motion';
import { ArrowRight, Bot, BrainCircuit, BriefcaseBusiness, ChartColumnBig, Check, CirclePlay, MessageSquareQuote, Mic, ShieldCheck, Sparkles, Stars, Zap } from 'lucide-react';
import { Footer, Navbar } from '../components/layout';
import { Badge, Button, Card, FloatingOrbs, SectionHeading, StatCard } from '../components/core';
import { Link } from 'react-router-dom';

const features = [
  { icon: BrainCircuit, title: 'Adaptive AI interviews', text: 'Run HR, technical, coding, and behavioral loops with smart follow-ups tailored to your role, level, and weak spots.' },
  { icon: Mic, title: 'Voice-native practice', text: 'Use the Web Speech API for realistic spoken responses, live transcription, and communication analysis.' },
  { icon: ChartColumnBig, title: 'Elite performance analytics', text: 'Track progress across confidence, grammar, problem solving, and recruiter-facing communication quality.' },
  { icon: BriefcaseBusiness, title: 'Company-specific sets', text: 'Practice with calibrated question packs inspired by Google, Amazon, Microsoft, Meta, Netflix, and Apple.' },
  { icon: ShieldCheck, title: 'Recruiter-grade reports', text: 'Generate polished improvement roadmaps, strengths, weaknesses, and downloadable summary reports.' },
  { icon: Zap, title: 'Premium UX system', text: 'Fast transitions, glass panels, motion feedback, and a dark-mode-first workspace that feels investor-demo ready.' },
];

const testimonials = [
  { name: 'Amara Patel', role: 'Senior Frontend Engineer', quote: 'InterviewAI gave me the clarity and pressure simulation I was missing. My answers became tighter and noticeably more executive.' },
  { name: 'David Kim', role: 'Data Platform Lead', quote: 'The follow-up logic feels closer to a real interviewer than most practice tools. The analytics helped me target actual weaknesses.' },
  { name: 'Sofia Martinez', role: 'Product Manager', quote: 'The report quality and premium UX made this feel like a serious coaching product, not a toy practice app.' },
];

const pricing = [
  { name: 'Starter', price: '$0', perk: 'Perfect for first-time candidates', items: ['3 interview sessions / week', 'Resume score snapshot', 'Basic AI report', 'Community leaderboard'] },
  { name: 'Pro', price: '$24', perk: 'For focused job seekers', items: ['Unlimited sessions', 'Voice analysis', 'Company-specific sets', 'Advanced PDF reports'], highlighted: true },
  { name: 'Teams', price: '$99', perk: 'For bootcamps and career teams', items: ['Admin dashboard', 'Candidate analytics', 'Custom question banks', 'Shared progress insights'] },
];

const faq = [
  ['Can InterviewAI simulate multiple interview styles?', 'Yes. Users can practice HR, technical, behavioral, coding, and managerial interview tracks with tailored prompts and difficulty.'],
  ['Does it support voice interviews?', 'Yes. The interview room includes voice capture via the Web Speech API, transcript assistance, and communication scoring.'],
  ['Can I upload my resume?', 'Yes. The Resume Studio supports upload, parsing, scoring, and targeted recommendations that influence interview preparation.'],
  ['Is there an admin panel?', 'Yes. InterviewAI includes a management console for users, question banks, analytics, reports, roles, and platform settings.'],
];

export default function LandingPage() {
  return (
    <div className="relative overflow-hidden bg-background text-white">
      <FloatingOrbs />
      <Navbar />
      <main>
        <section className="relative">
          <div className="hero-grid absolute inset-0 opacity-20" />
          <div className="mx-auto grid min-h-[88vh] max-w-7xl items-center gap-16 px-6 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
            <div className="relative z-10 space-y-8">
              <Badge className="bg-primary/10 text-primary">Premium AI interview operating system</Badge>
              <div className="space-y-6">
                <h1 className="max-w-4xl text-5xl font-semibold tracking-tight md:text-7xl">
                  Master Every Interview with <span className="text-gradient">AI.</span>
                </h1>
                <p className="max-w-2xl text-lg leading-8 text-slate-300 md:text-xl">
                  Practice interviews, receive instant AI feedback, and land your dream job.
                </p>
              </div>
              <div className="flex flex-col gap-4 sm:flex-row">
                <Link to="/auth/register"><Button className="px-7 py-4 text-base">Start Free <ArrowRight className="h-4 w-4" /></Button></Link>
                <a href="#how-it-works"><Button variant="secondary" className="px-7 py-4 text-base"><CirclePlay className="h-4 w-4" /> Watch Demo</Button></a>
              </div>
              <div className="grid max-w-2xl gap-4 sm:grid-cols-3">
                <StatCard label="Mock interviews" value="50K+" hint="Completed across HR, coding, and leadership tracks" />
                <StatCard label="Average score lift" value="31%" hint="After two weeks of practice" />
                <StatCard label="Response latency" value="< 2s" hint="For AI prompts and scoring moments" />
              </div>
            </div>
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="relative z-10">
              <div className="glass relative overflow-hidden rounded-[32px] border border-white/10 p-6 shadow-premium">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-accent/20" />
                <div className="relative grid gap-5">
                  <Card className="overflow-hidden bg-slate-950/50">
                    <div className="mb-4 flex items-center justify-between">
                      <div>
                        <p className="text-xs uppercase tracking-[0.25em] text-slate-500">Live interview</p>
                        <h3 className="mt-2 text-xl font-semibold">AI Engineer · Technical</h3>
                      </div>
                      <Badge className="animate-pulse-dot bg-success/10 text-success">Recording</Badge>
                    </div>
                    <div className="grid gap-4 md:grid-cols-[0.75fr_1.25fr]">
                      <div className="rounded-[24px] border border-white/10 bg-gradient-to-br from-primary/15 to-accent/10 p-5">
                        <div className="mb-10 flex items-center justify-center">
                          <div className="relative flex h-36 w-36 items-center justify-center rounded-full border border-white/10 bg-white/5">
                            <div className="absolute inset-3 rounded-full border border-primary/30" />
                            <Bot className="h-12 w-12 text-primary" />
                          </div>
                        </div>
                        <div className="space-y-3">
                          {['Context aware follow-ups', 'Voice cadence insight', 'Final recruiter report'].map((item) => (
                            <div key={item} className="flex items-center gap-3 text-sm text-slate-300"><Check className="h-4 w-4 text-success" /> {item}</div>
                          ))}
                        </div>
                      </div>
                      <div className="space-y-4 rounded-[24px] border border-white/10 bg-slate-950/50 p-5">
                        <div className="flex items-center justify-between text-sm text-slate-400"><span>Progress</span><span>12/20</span></div>
                        <div className="h-2 rounded-full bg-white/5"><div className="h-2 w-2/3 rounded-full bg-gradient-to-r from-primary to-accent" /></div>
                        <div className="rounded-[22px] border border-white/10 bg-white/[0.03] p-4">
                          <p className="text-sm text-slate-400">Current question</p>
                          <p className="mt-3 text-base leading-7 text-slate-100">Walk me through a production incident where your AI pipeline drifted or degraded. How did you detect it, communicate it, and restore confidence?</p>
                        </div>
                        <div className="grid gap-3 sm:grid-cols-2">
                          <Card className="bg-white/[0.03] p-4"><p className="text-xs text-slate-500">Confidence score</p><p className="mt-2 text-2xl font-semibold">8.9</p></Card>
                          <Card className="bg-white/[0.03] p-4"><p className="text-xs text-slate-500">Clarity score</p><p className="mt-2 text-2xl font-semibold">9.3</p></Card>
                        </div>
                      </div>
                    </div>
                  </Card>
                  <div className="grid gap-4 md:grid-cols-3">
                    {[
                      ['Behavior depth', '87%'],
                      ['Technical signal', '91%'],
                      ['Hiring readiness', 'Strong yes'],
                    ].map(([label, value]) => (
                      <Card key={label} className="bg-white/[0.03] p-4"><p className="text-xs text-slate-500">{label}</p><p className="mt-3 text-xl font-semibold">{value}</p></Card>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="features" className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <SectionHeading eyebrow="Platform" title="Built like a premium SaaS interview companion" description="Every major workflow is designed for speed, signal, and recruiter-visible polish." align="center" />
          <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {features.map(({ icon: Icon, title, text }) => (
              <motion.div key={title} whileHover={{ y: -8 }}>
                <Card className="h-full bg-gradient-to-b from-white/[0.06] to-white/[0.02]">
                  <div className="mb-6 inline-flex rounded-2xl bg-primary/10 p-4 text-primary"><Icon className="h-6 w-6" /></div>
                  <h3 className="text-xl font-semibold text-white">{title}</h3>
                  <p className="mt-4 leading-7 text-slate-400">{text}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-4">
            {[
              ['4 interview modes', 'HR, Technical, Coding, Behavioral'],
              ['20+ analytics points', 'Confidence, grammar, technical depth, pace'],
              ['Responsive everywhere', 'Desktop, laptop, tablet, and mobile'],
              ['Admin ready', 'User, question, role, and report management'],
            ].map(([title, text]) => (
              <Card key={title} className="p-5"><p className="text-lg font-semibold text-white">{title}</p><p className="mt-3 text-sm leading-7 text-slate-400">{text}</p></Card>
            ))}
          </div>
        </section>

        <section id="how-it-works" className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <SectionHeading eyebrow="Flow" title="A polished interview loop from setup to offer-ready improvement" description="Choose the right role, simulate the right pressure, and get precise coaching on the other side." />
          <div className="mt-12 grid gap-6 lg:grid-cols-4">
            {[
              ['1', 'Choose your role', 'Select Frontend, Backend, Java, Python, Cloud, AI Engineer, Data Analyst, or custom roles.'],
              ['2', 'Pick interview type', 'Switch between HR, Technical, Behavioral, Coding, or Managerial interview tracks.'],
              ['3', 'Set the pressure', 'Pick difficulty and question count to mirror real-world loops from easy warmups to high-stakes finals.'],
              ['4', 'Receive the report', 'Finish with scores, strengths, weaknesses, charts, and an improvement roadmap you can act on.'],
            ].map(([step, title, text]) => (
              <Card key={step} className="relative overflow-hidden">
                <div className="absolute right-0 top-0 h-28 w-28 rounded-full bg-primary/10 blur-3xl" />
                <Badge className="bg-white/5 text-white">Step {step}</Badge>
                <h3 className="mt-5 text-xl font-semibold">{title}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-400">{text}</p>
              </Card>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <SectionHeading eyebrow="Trusted by ambitious candidates" title="Results that feel executive, not generic" description="Designed for modern candidates who care about performance, narrative clarity, and premium tooling." align="center" />
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {testimonials.map((item) => (
              <Card key={item.name} className="relative overflow-hidden">
                <MessageSquareQuote className="h-8 w-8 text-primary" />
                <p className="mt-6 text-base leading-8 text-slate-300">“{item.quote}”</p>
                <div className="mt-8">
                  <p className="font-semibold text-white">{item.name}</p>
                  <p className="text-sm text-slate-500">{item.role}</p>
                </div>
              </Card>
            ))}
          </div>
        </section>

        <section id="pricing" className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <SectionHeading eyebrow="Pricing" title="Start free. Scale when you are ready to win faster." description="Simple plans for individual candidates and organizations." align="center" />
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {pricing.map((plan) => (
              <Card key={plan.name} className={plan.highlighted ? 'border-primary/40 bg-gradient-to-b from-primary/15 to-white/[0.03]' : ''}>
                <p className="text-sm text-slate-400">{plan.name}</p>
                <div className="mt-4 flex items-end gap-2"><span className="text-5xl font-semibold">{plan.price}</span><span className="pb-2 text-slate-500">/ month</span></div>
                <p className="mt-4 text-sm text-slate-400">{plan.perk}</p>
                <div className="mt-8 space-y-4">
                  {plan.items.map((item) => <div key={item} className="flex items-center gap-3 text-sm text-slate-300"><Check className="h-4 w-4 text-success" /> {item}</div>)}
                </div>
                <Link to="/auth/register" className="mt-8 block"><Button className="w-full" variant={plan.highlighted ? 'primary' : 'secondary'}>{plan.highlighted ? 'Go Pro' : 'Get Started'}</Button></Link>
              </Card>
            ))}
          </div>
        </section>

        <section id="faq" className="mx-auto max-w-5xl px-6 py-24 lg:px-8">
          <SectionHeading eyebrow="FAQ" title="Questions candidates usually ask before committing" description="Everything needed to understand how InterviewAI fits your preparation workflow." align="center" />
          <div className="mt-14 space-y-4">
            {faq.map(([question, answer]) => (
              <Card key={question} className="bg-white/[0.03]">
                <h3 className="text-lg font-semibold text-white">{question}</h3>
                <p className="mt-3 leading-7 text-slate-400">{answer}</p>
              </Card>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-8">
          <div className="relative overflow-hidden rounded-[36px] border border-white/10 bg-gradient-to-r from-primary/20 via-transparent to-accent/20 p-8 md:p-12">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,.18),transparent_25%)]" />
            <div className="relative flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
              <div>
                <Badge className="bg-white/10 text-white"><Stars className="mr-2 h-3 w-3" /> Launch faster</Badge>
                <h2 className="mt-5 text-3xl font-semibold text-white md:text-5xl">Ship an interview platform that feels billion-dollar from day one.</h2>
                <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">InterviewAI combines immersive practice, voice interaction, scoring intelligence, and elegant UX into one deployable full-stack product.</p>
              </div>
              <Link to="/auth/register"><Button className="px-8 py-4 text-base">Enter the platform <ArrowRight className="h-4 w-4" /></Button></Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

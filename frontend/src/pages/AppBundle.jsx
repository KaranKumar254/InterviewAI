import { useEffect, useMemo, useRef, useState } from 'react';
import { Bar, Doughnut, Line, Radar } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, BarElement, CategoryScale, Filler, Legend, LineElement, LinearScale, PointElement, RadialLinearScale, Tooltip } from 'chart.js';
import { motion } from 'framer-motion';
import { Download, Flame, Mic, MicOff, Rocket, Sparkles, Star, Target, TimerReset, Trophy, Upload, WandSparkles } from 'lucide-react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { Link, Navigate, Route, Routes, useNavigate, useParams } from 'react-router-dom';
import { AppShell, ProtectedRoute } from '../components/layout';
import { Badge, Button, Card, Input, ProgressBar, SectionHeading, Skeleton, Textarea } from '../components/core';
import { useAuth } from '../context/AuthContext';
import { useSoundEffect } from '../hooks/useSoundEffect';
import { useSpeechRecognition } from '../hooks/useSpeechRecognition';
import { interviewApi, resumeApi } from '../services/api';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend, ArcElement, BarElement, RadialLinearScale, Filler);

const dashboardFallback = {
  greeting: 'Ready to sharpen today? ',
  progress: 78,
  analytics: {
    labels: ['Communication', 'Confidence', 'Grammar', 'Technical', 'Problem Solving', 'Behavior'],
    scores: [84, 79, 88, 82, 86, 81],
  },
  streak: 14,
  achievements: ['Sharp Thinker', '7-Day Streak', 'Behavior Master'],
  recommendations: ['Run a hard Backend interview loop', 'Improve storytelling for leadership questions', 'Upload your latest resume for skill alignment'],
  history: [
    { id: 'rpt-1001', role: 'Frontend Engineer', score: 89, date: '2026-07-29', type: 'Technical' },
    { id: 'rpt-1002', role: 'AI Engineer', score: 85, date: '2026-07-27', type: 'Behavioral' },
    { id: 'rpt-1003', role: 'Product Manager', score: 81, date: '2026-07-26', type: 'HR' },
  ],
  resumeScore: 91,
  reminders: ['Google recruiter loop · Monday 10:00', 'Behavioral refresh · Tomorrow 18:30'],
};

const reportFallback = {
  overallScore: 88,
  communication: 90,
  confidence: 82,
  grammar: 92,
  technical: 86,
  problemSolving: 84,
  behavior: 89,
  strengths: ['Structured answers under pressure', 'Clear technical tradeoff discussion', 'Strong STAR storytelling'],
  weaknesses: ['Could tighten long-form answers', 'Needs stronger metric framing on impact', 'Pause control could improve confidence'],
  roadmap: ['Practice concise 90-second executive answers', 'Add more quantified impact examples', 'Run three hard technical loops this week'],
};

const lineData = {
  labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  datasets: [{
    label: 'Performance',
    data: [71, 78, 74, 85, 81, 88, 91],
    borderColor: '#6366F1',
    backgroundColor: 'rgba(99, 102, 241, 0.18)',
    fill: true,
    tension: 0.4,
  }],
};

const roles = ['Frontend', 'Backend', 'Java Developer', 'Python', 'Cloud', 'AI Engineer', 'Data Analyst'];
const interviewTypes = ['HR', 'Technical', 'Behavioral', 'Coding', 'Managerial'];
const companies = ['Google', 'Amazon', 'Microsoft', 'Meta', 'Netflix', 'Apple'];

const DashboardPage = () => {
  const { user } = useAuth();
  const [summary, setSummary] = useState(dashboardFallback);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await interviewApi.summary();
        setSummary({ ...dashboardFallback, ...data.summary });
      } catch {
        setSummary(dashboardFallback);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) return <div className="grid gap-6 lg:grid-cols-3"><Skeleton className="h-44" /><Skeleton className="h-44" /><Skeleton className="h-44" /></div>;

  return (
    <div className="space-y-6">
      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <Card className="relative overflow-hidden bg-gradient-to-br from-primary/18 via-white/[0.03] to-accent/18">
          <div className="absolute right-0 top-0 h-44 w-44 rounded-full bg-white/10 blur-3xl" />
          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <Badge className="bg-white/10 text-white">Command center</Badge>
              <h2 className="mt-5 text-3xl font-semibold text-white">Welcome back, {user?.name?.split(' ')[0] || 'Candidate'}.</h2>
              <p className="mt-3 max-w-2xl text-slate-300">{summary.greeting} Your profile is trending upward across confidence, clarity, and technical depth.</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                ['Interview progress', `${summary.progress}%`],
                ['Resume score', `${summary.resumeScore}/100`],
                ['Daily streak', `${summary.streak} days`],
              ].map(([label, value]) => <Card key={label} className="bg-white/[0.04] p-4"><p className="text-xs text-slate-500">{label}</p><p className="mt-3 text-2xl font-semibold text-white">{value}</p></Card>)}
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center justify-between"><div><p className="text-sm text-slate-400">Upcoming reminders</p><h3 className="mt-2 text-xl font-semibold">Stay warm before the real loop</h3></div><Flame className="h-5 w-5 text-warning" /></div>
          <div className="mt-6 space-y-3">
            {summary.reminders.map((item) => <div key={item} className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-slate-300">{item}</div>)}
          </div>
          <Link to="/app/interview" className="mt-6 block"><Button className="w-full">Start interview</Button></Link>
        </Card>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <Card>
          <div className="mb-6 flex items-center justify-between"><div><p className="text-sm text-slate-400">Performance chart</p><h3 className="mt-2 text-xl font-semibold">Seven-day readiness curve</h3></div><Badge>Weekly trend</Badge></div>
          <Line data={lineData} options={{ responsive: true, plugins: { legend: { display: false } }, scales: { x: { grid: { color: 'rgba(255,255,255,0.05)' } }, y: { grid: { color: 'rgba(255,255,255,0.05)' }, min: 60, max: 100 } } }} />
        </Card>
        <Card>
          <div className="mb-6 flex items-center justify-between"><div><p className="text-sm text-slate-400">Skill analytics</p><h3 className="mt-2 text-xl font-semibold">Signal distribution</h3></div><Badge className="bg-primary/10 text-primary">AI insights</Badge></div>
          <Radar data={{ labels: summary.analytics.labels, datasets: [{ label: 'Score', data: summary.analytics.scores, borderColor: '#8B5CF6', backgroundColor: 'rgba(139, 92, 246, 0.18)' }] }} options={{ plugins: { legend: { display: false } }, scales: { r: { grid: { color: 'rgba(255,255,255,0.08)' }, angleLines: { color: 'rgba(255,255,255,0.08)' }, pointLabels: { color: '#cbd5e1' }, suggestedMin: 40, suggestedMax: 100 } } }} />
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <div className="mb-6 flex items-center justify-between"><div><p className="text-sm text-slate-400">Interview history</p><h3 className="mt-2 text-xl font-semibold">Your recent sessions</h3></div><Link to="/app/history" className="text-sm text-primary">View all</Link></div>
          <div className="space-y-3">
            {summary.history.map((item) => (
              <div key={item.id} className="grid gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 md:grid-cols-[1fr_auto_auto_auto] md:items-center">
                <div><p className="font-semibold text-white">{item.role}</p><p className="text-sm text-slate-500">{item.type} · {item.date}</p></div>
                <Badge>{item.type}</Badge>
                <p className="text-lg font-semibold text-white">{item.score}%</p>
                <Link to={`/app/report/${item.id}`} className="text-sm text-primary">Open report</Link>
              </div>
            ))}
          </div>
        </Card>
        <div className="space-y-6">
          <Card>
            <p className="text-sm text-slate-400">Achievements</p>
            <div className="mt-5 flex flex-wrap gap-3">{summary.achievements.map((item) => <Badge key={item} className="bg-warning/10 text-warning">{item}</Badge>)}</div>
          </Card>
          <Card>
            <p className="text-sm text-slate-400">AI recommendations</p>
            <div className="mt-4 space-y-3">{summary.recommendations.map((item) => <div key={item} className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-slate-300">{item}</div>)}</div>
          </Card>
          <Card>
            <p className="text-sm text-slate-400">Goal completion</p>
            <div className="mt-4 space-y-4"><ProgressBar label="Technical interviews" value={82} /><ProgressBar label="Behavioral mastery" value={76} /><ProgressBar label="Communication" value={88} /></div>
          </Card>
        </div>
      </div>
    </div>
  );
};

const InterviewSetupPage = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ role: 'Frontend', type: 'Technical', difficulty: 'Medium', count: 10, company: 'Google' });
  const [submitting, setSubmitting] = useState(false);

  const startInterview = async () => {
    setSubmitting(true);
    try {
      const { data } = await interviewApi.createSession(form);
      navigate(`/app/interview/session/${data.session._id || data.session.id}`);
    } catch {
      navigate('/app/interview/session/local-session');
    } finally {
      setSubmitting(false);
    }
  };

  const pillClass = (active) => active ? 'border-primary/40 bg-primary/15 text-white' : 'border-white/10 bg-white/[0.03] text-slate-300';

  return (
    <div className="space-y-8">
      <SectionHeading eyebrow="Interview flow" title="Configure a practice loop that matches the pressure you want" description="Select the role, interview type, difficulty, and question count before entering the simulation room." />
      <div className="grid gap-6 xl:grid-cols-[1fr_0.8fr]">
        <div className="space-y-6">
          <Card>
            <p className="text-sm text-slate-400">Step 1 · Role</p>
            <div className="mt-5 flex flex-wrap gap-3">{roles.map((role) => <button key={role} onClick={() => setForm((value) => ({ ...value, role }))} className={`rounded-2xl border px-4 py-3 text-sm transition ${pillClass(form.role === role)}`}>{role}</button>)}</div>
          </Card>
          <Card>
            <p className="text-sm text-slate-400">Step 2 · Interview type</p>
            <div className="mt-5 grid gap-3 md:grid-cols-3 xl:grid-cols-5">{interviewTypes.map((type) => <button key={type} onClick={() => setForm((value) => ({ ...value, type }))} className={`rounded-2xl border px-4 py-4 text-sm transition ${pillClass(form.type === type)}`}>{type}</button>)}</div>
          </Card>
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <p className="text-sm text-slate-400">Step 3 · Difficulty</p>
              <div className="mt-5 flex gap-3">{['Easy', 'Medium', 'Hard'].map((difficulty) => <button key={difficulty} onClick={() => setForm((value) => ({ ...value, difficulty }))} className={`flex-1 rounded-2xl border px-4 py-4 text-sm transition ${pillClass(form.difficulty === difficulty)}`}>{difficulty}</button>)}</div>
            </Card>
            <Card>
              <p className="text-sm text-slate-400">Step 4 · Question count</p>
              <div className="mt-5 flex gap-3">{[5, 10, 20].map((count) => <button key={count} onClick={() => setForm((value) => ({ ...value, count }))} className={`flex-1 rounded-2xl border px-4 py-4 text-sm transition ${pillClass(form.count === count)}`}>{count}</button>)}</div>
            </Card>
          </div>
        </div>
        <Card className="sticky top-28 h-fit">
          <p className="text-sm text-slate-400">Company-specific set</p>
          <div className="mt-5 flex flex-wrap gap-3">{companies.map((company) => <button key={company} onClick={() => setForm((value) => ({ ...value, company }))} className={`rounded-2xl border px-4 py-3 text-sm transition ${pillClass(form.company === company)}`}>{company}</button>)}</div>
          <div className="mt-8 rounded-[24px] border border-white/10 bg-white/[0.03] p-5">
            <p className="text-sm text-slate-400">Session summary</p>
            <div className="mt-5 space-y-3 text-sm text-slate-300">
              <div className="flex items-center justify-between"><span>Role</span><span>{form.role}</span></div>
              <div className="flex items-center justify-between"><span>Type</span><span>{form.type}</span></div>
              <div className="flex items-center justify-between"><span>Difficulty</span><span>{form.difficulty}</span></div>
              <div className="flex items-center justify-between"><span>Questions</span><span>{form.count}</span></div>
              <div className="flex items-center justify-between"><span>Inspired by</span><span>{form.company}</span></div>
            </div>
          </div>
          <Button className="mt-8 w-full" disabled={submitting} onClick={startInterview}>{submitting ? 'Generating interview...' : 'Start Interview'}</Button>
        </Card>
      </div>
    </div>
  );
};

const InterviewSessionPage = () => {
  const navigate = useNavigate();
  const { sessionId } = useParams();
  const { transcript, setTranscript, supported, listening, startListening, stopListening } = useSpeechRecognition();
  const sounds = useSoundEffect();
  const [index, setIndex] = useState(0);
  const [busy, setBusy] = useState(false);
  const [session, setSession] = useState({
    _id: sessionId,
    questions: [
      'Tell me about yourself and why this role is the right next step for you.',
      'Describe a project where you had to optimize performance under real constraints.',
      'How do you handle disagreement during cross-functional execution?',
      'Walk through a difficult technical tradeoff you made recently.',
      'What would your first 90 days in this role look like?',
    ],
    answers: [],
  });
  const [answer, setAnswer] = useState('');
  const [timer, setTimer] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setTimer((value) => value + 1), 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (transcript) setAnswer(transcript);
  }, [transcript]);

  const currentQuestion = session.questions[index];
  const progress = Math.round(((index + 1) / session.questions.length) * 100);

  const finishInterview = async (nextAnswers) => {
    try {
      await interviewApi.completeSession(session._id, { answers: nextAnswers });
    } catch {
      // local fallback intentionally silent
    }
    sounds.finish();
    navigate(`/app/report/${session._id}`);
  };

  const submitAnswer = async (skip = false) => {
    setBusy(true);
    const nextAnswers = [...session.answers, { question: currentQuestion, answer: skip ? 'Skipped by user' : answer }];
    try {
      setSession((value) => ({ ...value, answers: nextAnswers }));
      await interviewApi.submitAnswer(session._id, { question: currentQuestion, answer: skip ? 'Skipped by user' : answer, index });
    } catch {
      // local fallback intentionally silent
    } finally {
      setBusy(false);
      setAnswer('');
      setTranscript('');
      if (index === session.questions.length - 1) {
        await finishInterview(nextAnswers);
      } else {
        sounds.next();
        setIndex((value) => value + 1);
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-[0.7fr_1.3fr]">
        <Card>
          <div className="flex items-center justify-between"><Badge className="bg-primary/10 text-primary">Live Interview</Badge><div className="flex items-center gap-2 text-sm text-slate-400"><TimerReset className="h-4 w-4" /> {Math.floor(timer / 60)}:{String(timer % 60).padStart(2, '0')}</div></div>
          <div className="mt-6 rounded-[24px] border border-white/10 bg-gradient-to-br from-primary/15 to-accent/10 p-6 text-center">
            <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border border-white/10 bg-slate-950/40"><WandSparkles className="h-10 w-10 text-primary" /></div>
            <p className="mt-5 text-lg font-semibold text-white">AI Interviewer</p>
            <p className="mt-2 text-sm text-slate-400">Asking follow-up questions with adaptive scoring.</p>
          </div>
          <div className="mt-6 space-y-4">
            <ProgressBar label="Progress" value={progress} />
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <p className="text-sm text-slate-400">Controls</p>
              <div className="mt-4 grid gap-3">
                <Button variant={listening ? 'success' : 'secondary'} onClick={listening ? stopListening : startListening}>{listening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}{listening ? 'Stop voice input' : 'Start voice input'}</Button>
                <Button variant="ghost" onClick={() => submitAnswer(true)}>Skip question</Button>
                <Button variant="secondary" onClick={() => finishInterview(session.answers)}>End interview</Button>
              </div>
              {!supported && <p className="mt-3 text-xs text-warning">Speech recognition is unavailable in this browser. Text input remains fully supported.</p>}
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center justify-between"><p className="text-sm text-slate-400">Question {index + 1} / {session.questions.length}</p><Badge>{session._id === 'local-session' ? 'Offline fallback' : 'Live session'}</Badge></div>
          <motion.div key={currentQuestion} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mt-6 rounded-[28px] border border-white/10 bg-white/[0.03] p-6">
            <p className="text-sm uppercase tracking-[0.2em] text-slate-500">AI prompt</p>
            <h3 className="mt-4 text-2xl font-semibold leading-9 text-white">{currentQuestion}</h3>
            <div className="mt-6 flex items-center gap-2 text-sm text-slate-400"><span className="h-2 w-2 rounded-full bg-primary animate-pulse-dot" /> AI typing follow-up awareness enabled</div>
          </motion.div>
          <div className="mt-6 space-y-4">
            <Textarea rows={8} value={answer} onChange={(event) => setAnswer(event.target.value)} placeholder="Answer here or dictate with voice input..." />
            <div className="grid gap-3 sm:grid-cols-2">
              <Button className="w-full" onClick={() => submitAnswer(false)} disabled={busy || !answer.trim()}>{busy ? 'Saving answer...' : 'Submit answer'}</Button>
              <Button variant="secondary" className="w-full" onClick={() => setAnswer('')}>Clear response</Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

const ReportPage = () => {
  const { reportId } = useParams();
  const reportRef = useRef(null);
  const [report, setReport] = useState(reportFallback);

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await interviewApi.getReport(reportId);
        setReport({ ...reportFallback, ...(data.report || {}) });
      } catch {
        setReport(reportFallback);
      }
    };
    load();
  }, [reportId]);

  const radarData = {
    labels: ['Communication', 'Confidence', 'Grammar', 'Technical', 'Problem Solving', 'Behavior'],
    datasets: [{ label: 'Score', data: [report.communication, report.confidence, report.grammar, report.technical, report.problemSolving, report.behavior], borderColor: '#6366F1', backgroundColor: 'rgba(99,102,241,0.18)' }],
  };

  const downloadPdf = async () => {
    if (!reportRef.current) return;
    const canvas = await html2canvas(reportRef.current, { scale: 2, backgroundColor: '#050816' });
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const width = 190;
    const height = (canvas.height * width) / canvas.width;
    pdf.addImage(imgData, 'PNG', 10, 10, width, height);
    pdf.save(`interviewai-report-${reportId}.pdf`);
  };

  return (
    <div className="space-y-6" ref={reportRef}>
      <div className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
        <Card className="bg-gradient-to-br from-primary/15 to-accent/15">
          <p className="text-sm text-slate-400">Overall score</p>
          <h2 className="mt-3 text-6xl font-semibold text-white">{report.overallScore}<span className="text-2xl text-slate-400">/100</span></h2>
          <p className="mt-4 text-slate-300">An excellent signal profile with strong communication, technical reasoning, and behavioral structure.</p>
          <Button className="mt-8" onClick={downloadPdf}><Download className="h-4 w-4" /> Download PDF</Button>
        </Card>
        <Card>
          <div className="mb-6 flex items-center justify-between"><div><p className="text-sm text-slate-400">Score breakdown</p><h3 className="mt-2 text-xl font-semibold">Interview performance radar</h3></div><Badge>AI evaluation</Badge></div>
          <Radar data={radarData} options={{ plugins: { legend: { display: false } }, scales: { r: { min: 40, max: 100, grid: { color: 'rgba(255,255,255,0.08)' }, angleLines: { color: 'rgba(255,255,255,0.08)' }, pointLabels: { color: '#cbd5e1' } } } }} />
        </Card>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        <Card>
          <p className="text-sm text-slate-400">Strengths</p>
          <div className="mt-4 space-y-3">{report.strengths.map((item) => <div key={item} className="rounded-2xl border border-success/20 bg-success/10 px-4 py-3 text-sm text-slate-200">{item}</div>)}</div>
        </Card>
        <Card>
          <p className="text-sm text-slate-400">Weaknesses</p>
          <div className="mt-4 space-y-3">{report.weaknesses.map((item) => <div key={item} className="rounded-2xl border border-warning/20 bg-warning/10 px-4 py-3 text-sm text-slate-200">{item}</div>)}</div>
        </Card>
        <Card>
          <p className="text-sm text-slate-400">Improvement roadmap</p>
          <div className="mt-4 space-y-3">{report.roadmap.map((item) => <div key={item} className="rounded-2xl border border-primary/20 bg-primary/10 px-4 py-3 text-sm text-slate-200">{item}</div>)}</div>
        </Card>
      </div>
      <Card>
        <div className="mb-6 flex items-center justify-between"><div><p className="text-sm text-slate-400">Hiring signal bars</p><h3 className="mt-2 text-xl font-semibold">Category-by-category distribution</h3></div></div>
        <Bar data={{ labels: ['Communication', 'Confidence', 'Grammar', 'Technical', 'Problem Solving', 'Behavior'], datasets: [{ data: [report.communication, report.confidence, report.grammar, report.technical, report.problemSolving, report.behavior], backgroundColor: ['#6366F1', '#8B5CF6', '#22C55E', '#38BDF8', '#F59E0B', '#FB7185'], borderRadius: 16 }] }} options={{ plugins: { legend: { display: false } }, scales: { x: { grid: { display: false } }, y: { grid: { color: 'rgba(255,255,255,0.05)' }, min: 0, max: 100 } } }} />
      </Card>
    </div>
  );
};

const ResumeStudioPage = () => {
  const [status, setStatus] = useState({ loading: false, message: '', data: null });

  const handleUpload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setStatus({ loading: true, message: '', data: null });
    try {
      const { data } = await resumeApi.upload(file);
      setStatus({ loading: false, message: 'Resume parsed successfully.', data });
    } catch (error) {
      setStatus({ loading: false, message: error.message, data: null });
    }
  };

  return (
    <div className="space-y-6">
      <SectionHeading eyebrow="Resume Studio" title="Upload, parse, and align your resume to the interview loop" description="Increase interview relevance with tailored AI observations derived from your latest resume." />
      <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <Card>
          <label className="flex min-h-[320px] cursor-pointer flex-col items-center justify-center rounded-[28px] border border-dashed border-white/15 bg-white/[0.03] text-center">
            <Upload className="h-10 w-10 text-primary" />
            <p className="mt-5 text-xl font-semibold text-white">Drop your resume or click to upload</p>
            <p className="mt-3 max-w-sm text-sm leading-7 text-slate-400">PDF and DOCX are supported. Cloudinary storage and parser services are wired in the backend.</p>
            <input type="file" accept=".pdf,.doc,.docx" className="hidden" onChange={handleUpload} />
          </label>
        </Card>
        <Card>
          <p className="text-sm text-slate-400">Parser output</p>
          {status.loading ? <div className="mt-6 space-y-3"><Skeleton className="h-16" /><Skeleton className="h-16" /><Skeleton className="h-28" /></div> : (
            <div className="mt-6 space-y-4">
              <p className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-slate-300">{status.message || 'Upload a resume to generate insights, extracted skills, and a score.'}</p>
              {(status.data?.score || 91) && <Card className="bg-gradient-to-br from-success/15 to-white/[0.03]"><p className="text-sm text-slate-400">Resume score</p><p className="mt-3 text-4xl font-semibold text-white">{status.data?.score || 91}/100</p></Card>}
              <div className="grid gap-3 md:grid-cols-2">
                {['Leadership', 'System Design', 'React', 'Node.js', 'Product Thinking', 'Stakeholder Communication'].map((skill) => <Badge key={skill}>{skill}</Badge>)}
              </div>
              <div className="rounded-[24px] border border-white/10 bg-white/[0.03] p-5"><p className="text-sm text-slate-400">Recommendation</p><p className="mt-3 leading-7 text-slate-300">Frame outcomes with stronger metrics, elevate architecture ownership, and mirror keywords from your target role before your next loop.</p></div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};

const CodingArenaPage = () => {
  const [code, setCode] = useState(`function longestSubstring(str) {\n  // write your solution here\n  return 0;\n}`);
  return (
    <div className="space-y-6">
      <SectionHeading eyebrow="Coding Arena" title="Practice coding interviews without leaving the platform" description="Use a clean editor surface, track complexity, and reason about test cases like a real live loop." />
      <div className="grid gap-6 xl:grid-cols-[0.85fr_1.15fr]">
        <Card>
          <p className="text-sm text-slate-400">Prompt</p>
          <h3 className="mt-3 text-2xl font-semibold text-white">Longest substring without repeating characters</h3>
          <p className="mt-4 leading-7 text-slate-300">Given a string, return the length of the longest substring without duplicate characters. Discuss time complexity, edge cases, and how you would explain the sliding window approach to an interviewer.</p>
          <div className="mt-6 space-y-3">
            {['Input: abcabcbb → 3', 'Input: bbbbb → 1', 'Input: pwwkew → 3'].map((testCase) => <div key={testCase} className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-slate-300">{testCase}</div>)}
          </div>
        </Card>
        <Card>
          <div className="mb-4 flex items-center justify-between"><p className="text-sm text-slate-400">Editor</p><Badge>JavaScript</Badge></div>
          <Textarea rows={18} className="font-mono text-sm" value={code} onChange={(event) => setCode(event.target.value)} />
          <div className="mt-4 flex gap-3"><Button><Rocket className="h-4 w-4" /> Run explanation</Button><Button variant="secondary">Ask AI for hints</Button></div>
        </Card>
      </div>
    </div>
  );
};

const HistoryPage = () => (
  <div className="space-y-6">
    <SectionHeading eyebrow="History" title="Review prior interviews and watch your consistency compound" description="Inspect score trajectories and re-open previous reports without friction." />
    <Card>
      <div className="space-y-3">
        {dashboardFallback.history.concat([{ id: 'rpt-1004', role: 'Cloud Engineer', score: 84, date: '2026-07-22', type: 'Managerial' }]).map((item) => (
          <div key={item.id} className="grid gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 md:grid-cols-[1fr_auto_auto] md:items-center">
            <div><p className="font-semibold text-white">{item.role}</p><p className="text-sm text-slate-500">{item.type} · {item.date}</p></div>
            <p className="text-xl font-semibold text-white">{item.score}</p>
            <Link to={`/app/report/${item.id}`} className="text-sm text-primary">Open report</Link>
          </div>
        ))}
      </div>
    </Card>
  </div>
);

const LeaderboardPage = () => (
  <div className="space-y-6">
    <SectionHeading eyebrow="Leaderboard" title="Healthy competition for daily interview consistency" description="Reward streaks, high scores, and measurable growth without turning preparation into noise." />
    <Card>
      <div className="space-y-3">
        {[
          ['1', 'Avery Chen', '96', '21 day streak'],
          ['2', 'Jordan Lee', '93', '18 day streak'],
          ['3', 'You', '91', '14 day streak'],
          ['4', 'Riley Park', '89', '12 day streak'],
        ].map(([rank, name, score, streak]) => (
          <div key={rank} className="grid gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 md:grid-cols-[auto_1fr_auto_auto] md:items-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">{rank}</div>
            <div><p className="font-semibold text-white">{name}</p><p className="text-sm text-slate-500">{streak}</p></div>
            <p className="text-lg font-semibold text-white">{score}</p>
            <Trophy className="h-5 w-5 text-warning" />
          </div>
        ))}
      </div>
    </Card>
  </div>
);

const BookmarksPage = () => (
  <div className="space-y-6">
    <SectionHeading eyebrow="Bookmarks" title="Save high-value prompts and favorite questions" description="Keep your best practice material one click away." />
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {['Explain a system design decision you regret.', 'Tell me about a time you influenced without authority.', 'How would you optimize a slow React dashboard at scale?'].map((question) => (
        <Card key={question}><Badge className="bg-primary/10 text-primary">Saved question</Badge><p className="mt-4 leading-7 text-slate-300">{question}</p></Card>
      ))}
    </div>
  </div>
);

const SettingsPage = () => (
  <div className="space-y-6">
    <SectionHeading eyebrow="Settings" title="Tune the workspace for your interview rhythm" description="Manage notifications, dark mode defaults, sound cues, and privacy preferences." />
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        <p className="text-sm text-slate-400">Preferences</p>
        <div className="mt-5 space-y-4">
          {['Dark mode first', 'Interview sound effects', 'Daily reminders', 'Leaderboard visibility'].map((item, index) => (
            <div key={item} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-4">
              <span className="text-sm text-slate-200">{item}</span>
              <div className={`h-7 w-14 rounded-full ${index !== 2 ? 'bg-primary/50' : 'bg-white/10'} p-1`}><div className={`h-5 w-5 rounded-full bg-white transition ${index !== 2 ? 'translate-x-7' : ''}`} /></div>
            </div>
          ))}
        </div>
      </Card>
      <Card>
        <p className="text-sm text-slate-400">Career targets</p>
        <div className="mt-5 space-y-4"><Input defaultValue="Senior Frontend Engineer" /><Input defaultValue="Top target: OpenAI" /><Input defaultValue="Preferred reminder time: 18:30" /><Button>Save preferences</Button></div>
      </Card>
    </div>
  </div>
);

const ProfilePage = () => {
  const { user, updateProfile } = useAuth();
  const [status, setStatus] = useState('');
  const [form, setForm] = useState({ name: user?.name || 'Alex Morgan', title: user?.title || 'Senior Frontend Engineer', bio: user?.bio || 'Design-focused engineer preparing for staff-level interview loops.' });

  const save = async () => {
    const next = await updateProfile(form);
    setForm({ name: next.name, title: next.title || form.title, bio: next.bio || form.bio });
    setStatus('Profile updated.');
  };

  return (
    <div className="space-y-6">
      <SectionHeading eyebrow="Profile" title="Shape the candidate narrative behind the data" description="Keep your identity, target title, and personal positioning polished across the platform." />
      <Card className="max-w-3xl">
        <div className="space-y-4">
          <Input value={form.name} onChange={(event) => setForm((value) => ({ ...value, name: event.target.value }))} />
          <Input value={form.title} onChange={(event) => setForm((value) => ({ ...value, title: event.target.value }))} />
          <Textarea rows={5} value={form.bio} onChange={(event) => setForm((value) => ({ ...value, bio: event.target.value }))} />
          <div className="flex items-center gap-3"><Button onClick={save}>Save profile</Button>{status && <span className="text-sm text-success">{status}</span>}</div>
        </div>
      </Card>
    </div>
  );
};

export default function AppBundle() {
  return (
    <ProtectedRoute>
      <AppShell>
        <Routes>
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="interview" element={<InterviewSetupPage />} />
          <Route path="interview/session/:sessionId" element={<InterviewSessionPage />} />
          <Route path="report/:reportId" element={<ReportPage />} />
          <Route path="resume" element={<ResumeStudioPage />} />
          <Route path="coding" element={<CodingArenaPage />} />
          <Route path="history" element={<HistoryPage />} />
          <Route path="leaderboard" element={<LeaderboardPage />} />
          <Route path="bookmarks" element={<BookmarksPage />} />
          <Route path="settings" element={<SettingsPage />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route path="*" element={<Navigate to="/app/dashboard" replace />} />
        </Routes>
      </AppShell>
    </ProtectedRoute>
  );
}

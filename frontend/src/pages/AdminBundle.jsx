import { Navigate, Route, Routes } from 'react-router-dom';
import { Bar, Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, BarElement, CategoryScale, Legend, LinearScale, Tooltip } from 'chart.js';
import { AdminShell, ProtectedRoute } from '../components/layout';
import { Badge, Button, Card, Input, SectionHeading } from '../components/core';

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend);

const AdminDashboardPage = () => (
  <div className="space-y-6">
    <SectionHeading eyebrow="Admin panel" title="Operational visibility for the entire interview platform" description="Track growth, maintain question quality, manage users, and monitor product performance at a glance." />
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      {[
        ['Active users', '12,486'],
        ['Interviews today', '1,934'],
        ['Average score', '84.2'],
        ['Conversion to Pro', '18.7%'],
      ].map(([label, value]) => <Card key={label}><p className="text-sm text-slate-400">{label}</p><p className="mt-4 text-3xl font-semibold text-white">{value}</p></Card>)}
    </div>
    <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
      <Card>
        <p className="text-sm text-slate-400">Interview volume</p>
        <div className="mt-6"><Bar data={{ labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], datasets: [{ data: [320, 410, 520, 640, 730, 550, 490], backgroundColor: '#6366F1', borderRadius: 16 }] }} options={{ plugins: { legend: { display: false } }, scales: { x: { grid: { display: false } }, y: { grid: { color: 'rgba(255,255,255,0.05)' } } } }} /></div>
      </Card>
      <Card>
        <p className="text-sm text-slate-400">Interview mix</p>
        <div className="mt-6"><Doughnut data={{ labels: ['Technical', 'Behavioral', 'HR', 'Coding', 'Managerial'], datasets: [{ data: [38, 20, 16, 18, 8], backgroundColor: ['#6366F1', '#8B5CF6', '#22C55E', '#F59E0B', '#38BDF8'] }] }} /></div>
      </Card>
    </div>
  </div>
);

const AdminUsersPage = () => (
  <div className="space-y-6">
    <SectionHeading eyebrow="Users" title="Manage candidates, admins, and account health" description="Search, audit, and review user activity without leaving the panel." />
    <Card>
      <div className="mb-4 flex flex-col gap-3 md:flex-row"><Input placeholder="Search users by name or email" /><Button>Search</Button></div>
      <div className="space-y-3">
        {[
          ['Alex Morgan', 'alex@interviewai.dev', 'candidate', 'Pro'],
          ['Priya Shah', 'priya@interviewai.dev', 'candidate', 'Starter'],
          ['Marcus Reed', 'marcus@interviewai.dev', 'admin', 'Internal'],
        ].map(([name, email, role, plan]) => <div key={email} className="grid gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 md:grid-cols-[1fr_1fr_auto_auto] md:items-center"><div><p className="font-semibold text-white">{name}</p><p className="text-sm text-slate-500">{email}</p></div><Badge>{plan}</Badge><Badge className="bg-primary/10 text-primary">{role}</Badge><Button variant="ghost">Manage</Button></div>)}
      </div>
    </Card>
  </div>
);

const AdminQuestionsPage = () => (
  <div className="space-y-6">
    <SectionHeading eyebrow="Question bank" title="Curate high-signal questions across interview types" description="Keep the AI interviewer aligned with platform quality and company-specific calibration." />
    <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
      <Card>
        <p className="text-sm text-slate-400">Add question</p>
        <div className="mt-5 space-y-4"><Input placeholder="Role" /><Input placeholder="Interview type" /><Input placeholder="Difficulty" /><textarea className="min-h-40 w-full rounded-2xl border border-white/10 bg-slate-950/40 px-4 py-3 text-white" placeholder="Write a new question..." /><Button>Create question</Button></div>
      </Card>
      <Card>
        <p className="text-sm text-slate-400">Existing questions</p>
        <div className="mt-5 space-y-3">{['How would you diagnose a sudden API latency spike?', 'Tell me about a time you challenged a roadmap decision.', 'Design a distributed rate limiter.'].map((question) => <div key={question} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-slate-300">{question}</div>)}</div>
      </Card>
    </div>
  </div>
);

const AdminAnalyticsPage = () => (
  <div className="space-y-6">
    <SectionHeading eyebrow="Analytics" title="Understand what drives user improvement and retention" description="Monitor the product with enough clarity to make roadmap decisions fast." />
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {[
        ['Weakest common area', 'Confidence under pressure'],
        ['Best retention driver', 'Daily streak reminders'],
        ['Most practiced role', 'Frontend Engineer'],
      ].map(([label, value]) => <Card key={label}><p className="text-sm text-slate-400">{label}</p><p className="mt-4 text-xl font-semibold text-white">{value}</p></Card>)}
    </div>
  </div>
);

const AdminReportsPage = () => (
  <div className="space-y-6">
    <SectionHeading eyebrow="Reports" title="Inspect AI-generated interview evaluations" description="Review scoring quality, calibration, and report consistency across the product." />
    <Card>
      <div className="space-y-3">{['Frontend Engineer · Technical · 89/100', 'AI Engineer · Behavioral · 86/100', 'Product Manager · HR · 81/100'].map((row) => <div key={row} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-slate-300">{row}</div>)}</div>
    </Card>
  </div>
);

const AdminRolesPage = () => (
  <div className="space-y-6">
    <SectionHeading eyebrow="Roles" title="Define permissions for candidates and operators" description="Model simple, scalable access patterns for production usage." />
    <div className="grid gap-6 md:grid-cols-2">
      <Card><p className="text-sm text-slate-400">Candidate</p><div className="mt-4 space-y-3 text-slate-300"><p>Interview practice</p><p>Resume upload</p><p>Reports</p><p>Leaderboard</p></div></Card>
      <Card><p className="text-sm text-slate-400">Admin</p><div className="mt-4 space-y-3 text-slate-300"><p>User management</p><p>Question bank curation</p><p>Analytics</p><p>Platform settings</p></div></Card>
    </div>
  </div>
);

const AdminSettingsPage = () => (
  <div className="space-y-6">
    <SectionHeading eyebrow="Settings" title="Platform controls and environment-facing configuration" description="Fine tune operational defaults while keeping product behavior consistent." />
    <Card>
      <div className="grid gap-4 md:grid-cols-2"><Input defaultValue="OpenAI model: gpt-4.1-mini" /><Input defaultValue="Cloudinary upload preset" /><Input defaultValue="Default interview count: 10" /><Input defaultValue="Reminder cadence: 18:30" /></div>
      <Button className="mt-5">Save platform settings</Button>
    </Card>
  </div>
);

export default function AdminBundle() {
  return (
    <ProtectedRoute roles={['admin']}>
      <AdminShell>
        <Routes>
          <Route path="dashboard" element={<AdminDashboardPage />} />
          <Route path="users" element={<AdminUsersPage />} />
          <Route path="questions" element={<AdminQuestionsPage />} />
          <Route path="analytics" element={<AdminAnalyticsPage />} />
          <Route path="reports" element={<AdminReportsPage />} />
          <Route path="roles" element={<AdminRolesPage />} />
          <Route path="settings" element={<AdminSettingsPage />} />
          <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
        </Routes>
      </AdminShell>
    </ProtectedRoute>
  );
}

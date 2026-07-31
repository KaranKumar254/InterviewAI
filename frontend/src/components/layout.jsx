import { useEffect, useMemo, useState } from 'react';
import { Link, NavLink, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { Bell, BookOpen, BrainCircuit, ChevronLeft, Flame, LayoutDashboard, LogOut, Menu, Settings, Shield, Sparkles, Trophy, UserCircle2, X } from 'lucide-react';
import { Badge, Button, Card, FloatingOrbs, cn } from './core';
import { useAuth } from '../context/AuthContext';

export const Navbar = () => {
  const [open, setOpen] = useState(false);
  const links = [
    ['Features', '#features'],
    ['How it works', '#how-it-works'],
    ['Pricing', '#pricing'],
    ['FAQ', '#faq'],
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-background/70 backdrop-blur-2xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        <Link to="/" className="flex items-center gap-3 text-lg font-semibold text-white">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-accent shadow-premium">
            <BrainCircuit className="h-5 w-5" />
          </div>
          InterviewAI
        </Link>
        <div className="hidden items-center gap-8 md:flex">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="text-sm text-slate-300 transition hover:text-white">{label}</a>
          ))}
        </div>
        <div className="hidden items-center gap-3 md:flex">
          <Link to="/auth/login"><Button variant="ghost">Login</Button></Link>
          <Link to="/auth/register"><Button>Start Free</Button></Link>
        </div>
        <button className="md:hidden" onClick={() => setOpen((value) => !value)}>
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>
      {open && (
        <div className="mx-4 mb-4 rounded-[24px] border border-white/10 bg-slate-950/90 p-4 md:hidden">
          <div className="flex flex-col gap-4">
            {links.map(([label, href]) => (
              <a key={href} href={href} className="text-sm text-slate-300">{label}</a>
            ))}
            <Link to="/auth/login"><Button variant="ghost" className="w-full">Login</Button></Link>
            <Link to="/auth/register"><Button className="w-full">Start Free</Button></Link>
          </div>
        </div>
      )}
    </header>
  );
};

export const Footer = () => (
  <footer className="border-t border-white/5 bg-slate-950/40">
    <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:px-8">
      <div className="space-y-4">
        <div className="flex items-center gap-3 text-lg font-semibold">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-accent">
            <BrainCircuit className="h-5 w-5" />
          </div>
          InterviewAI
        </div>
        <p className="max-w-sm text-sm leading-7 text-slate-400">AI-native interview preparation for candidates who want recruiter-grade polish, measurable improvement, and elite confidence.</p>
        <Badge className="bg-success/10 text-success">Ready for Vercel + Render + Atlas</Badge>
      </div>
      {[
        ['Product', ['Interview Simulator', 'Resume Studio', 'Analytics', 'Company Sets']],
        ['Company', ['About', 'Careers', 'Security', 'Contact']],
        ['Resources', ['Pricing', 'FAQ', 'Docs', 'Blog']],
      ].map(([title, items]) => (
        <div key={title}>
          <h4 className="mb-4 text-sm font-semibold text-white">{title}</h4>
          <div className="space-y-3 text-sm text-slate-400">
            {items.map((item) => <p key={item}>{item}</p>)}
          </div>
        </div>
      ))}
    </div>
  </footer>
);

export const ProtectedRoute = ({ children, roles }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <div className="flex min-h-screen items-center justify-center text-slate-400">Loading secure workspace...</div>;
  }

  if (!user) return <Navigate to="/auth/login" state={{ from: location }} replace />;
  if (roles?.length && !roles.includes(user.role)) return <Navigate to="/app/dashboard" replace />;
  return children;
};

const Shell = ({ title, menuItems, badge, children }) => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [collapsed, setCollapsed] = useState(false);
  const activeLabel = useMemo(() => menuItems.find((item) => pathname.includes(item.path.split('/').pop()))?.label || title, [menuItems, pathname, title]);

  useEffect(() => {
    const handler = (event) => {
      if (event.key === 'k' && (event.metaKey || event.ctrlKey)) event.preventDefault();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden bg-mesh">
      <FloatingOrbs />
      <div className="relative flex min-h-screen">
        <aside className={cn('hidden border-r border-white/5 bg-slate-950/45 backdrop-blur-2xl lg:flex lg:flex-col', collapsed ? 'lg:w-24' : 'lg:w-80')}>
          <div className="flex items-center justify-between px-6 py-6">
            <button onClick={() => navigate('/')} className="flex items-center gap-3 text-left">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-accent"><BrainCircuit className="h-5 w-5" /></div>
              {!collapsed && <div><p className="font-semibold text-white">InterviewAI</p><p className="text-xs text-slate-500">Premium interview command center</p></div>}
            </button>
            <button onClick={() => setCollapsed((value) => !value)} className="rounded-xl border border-white/10 p-2 text-slate-400 transition hover:text-white"><ChevronLeft className={cn('h-4 w-4 transition', collapsed && 'rotate-180')} /></button>
          </div>
          <div className="px-4 pb-4">
            <Card className="bg-gradient-to-br from-white/8 to-white/[0.03] p-4">
              <div className="flex items-center gap-3">
                <div className="rounded-2xl bg-white/10 p-3"><Sparkles className="h-5 w-5 text-primary" /></div>
                {!collapsed && <div><p className="font-semibold text-white">{user?.name || 'Guest'}</p><p className="text-xs text-slate-400">{badge}</p></div>}
              </div>
            </Card>
          </div>
          <nav className="flex-1 space-y-1 px-4">
            {menuItems.map((item) => (
              <NavLink key={item.path} to={item.path} className={({ isActive }) => cn('flex items-center gap-3 rounded-2xl px-4 py-3 text-sm transition', isActive ? 'bg-white/10 text-white shadow-soft' : 'text-slate-400 hover:bg-white/5 hover:text-white')}>
                <item.icon className="h-5 w-5" />
                {!collapsed && <span>{item.label}</span>}
              </NavLink>
            ))}
          </nav>
          <div className="p-4">
            <button onClick={logout} className="flex w-full items-center gap-3 rounded-2xl border border-white/10 px-4 py-3 text-sm text-slate-400 transition hover:bg-white/5 hover:text-white">
              <LogOut className="h-4 w-4" /> {!collapsed && 'Sign out'}
            </button>
          </div>
        </aside>
        <main className="relative flex-1 px-4 py-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mb-6 flex flex-col gap-4 rounded-[28px] border border-white/10 bg-slate-950/40 px-6 py-5 backdrop-blur-xl md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-sm text-slate-500">Always-on interview intelligence</p>
                <h1 className="text-2xl font-semibold text-white">{activeLabel}</h1>
              </div>
              <div className="flex items-center gap-3">
                <button className="rounded-2xl border border-white/10 p-3 text-slate-400 hover:text-white"><Bell className="h-5 w-5" /></button>
                <Card className="flex items-center gap-3 px-4 py-3">
                  <div className="rounded-full bg-primary/20 p-2"><Flame className="h-4 w-4 text-warning" /></div>
                  <div>
                    <p className="text-xs text-slate-500">Streak</p>
                    <p className="text-sm font-semibold text-white">14 days</p>
                  </div>
                </Card>
              </div>
            </div>
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export const AppShell = ({ children }) => (
  <Shell
    title="Workspace"
    badge="Candidate"
    menuItems={[
      { label: 'Dashboard', path: '/app/dashboard', icon: LayoutDashboard },
      { label: 'Interview Setup', path: '/app/interview', icon: BrainCircuit },
      { label: 'Resume Studio', path: '/app/resume', icon: BookOpen },
      { label: 'Coding Arena', path: '/app/coding', icon: Sparkles },
      { label: 'Leaderboard', path: '/app/leaderboard', icon: Trophy },
      { label: 'Bookmarks', path: '/app/bookmarks', icon: Shield },
      { label: 'Profile & Settings', path: '/app/settings', icon: Settings },
      { label: 'Profile', path: '/app/profile', icon: UserCircle2 },
    ]}
  >
    {children}
  </Shell>
);

export const AdminShell = ({ children }) => (
  <Shell
    title="Admin"
    badge="Administrator"
    menuItems={[
      { label: 'Admin Overview', path: '/admin/dashboard', icon: LayoutDashboard },
      { label: 'Users', path: '/admin/users', icon: UserCircle2 },
      { label: 'Question Bank', path: '/admin/questions', icon: BrainCircuit },
      { label: 'Analytics', path: '/admin/analytics', icon: Sparkles },
      { label: 'Reports', path: '/admin/reports', icon: Shield },
      { label: 'Roles', path: '/admin/roles', icon: Trophy },
      { label: 'Settings', path: '/admin/settings', icon: Settings },
    ]}
  >
    {children}
  </Shell>
);

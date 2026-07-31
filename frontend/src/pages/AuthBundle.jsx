import { useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { BrainCircuit, Chrome, LockKeyhole, Mail, ShieldCheck, UserCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Badge, Button, Card, FloatingOrbs, Input } from '../components/core';
import { authApi } from '../services/api';

const AuthFrame = ({ title, description, children }) => (
  <div className="relative min-h-screen overflow-hidden bg-background px-6 py-10">
    <FloatingOrbs />
    <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
      <div className="hidden space-y-8 lg:block">
        <Badge className="bg-primary/10 text-primary">InterviewAI Access</Badge>
        <h1 className="max-w-xl text-5xl font-semibold leading-tight text-white">Build recruiter-ready confidence with an interface that feels elite.</h1>
        <p className="max-w-lg text-lg leading-8 text-slate-400">Smart interview simulation, AI scoring, resume intelligence, streaks, and premium analytics in a dark-mode-first workspace.</p>
        <div className="grid gap-4 md:grid-cols-2">
          {[
            ['Voice-native interview room', 'Practice with real speech and instant transcription.'],
            ['Performance intelligence', 'Measure growth across every interview dimension.'],
            ['Recruiter-grade reports', 'Get actionable, elegant post-session insights.'],
            ['Company-specific practice', 'Warm up for real-world loops at top companies.'],
          ].map(([headline, text]) => (
            <Card key={headline} className="bg-white/[0.03] p-5"><p className="font-semibold text-white">{headline}</p><p className="mt-2 text-sm leading-7 text-slate-400">{text}</p></Card>
          ))}
        </div>
      </div>
      <Card className="relative mx-auto w-full max-w-xl overflow-hidden p-8">
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary to-accent" />
        <div className="mb-8 flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-accent text-white">
            <BrainCircuit className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-white">{title}</h2>
            <p className="text-sm text-slate-400">{description}</p>
          </div>
        </div>
        {children}
      </Card>
    </div>
  </div>
);

const GoogleButton = () => {
  const { googleLogin } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState('');

  useEffect(() => {
    if (!import.meta.env.VITE_GOOGLE_CLIENT_ID) return;
    const existing = document.getElementById('google-identity');
    if (existing) return;
    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.id = 'google-identity';
    document.body.appendChild(script);
  }, []);

  const handleGoogle = () => {
    if (!window.google?.accounts?.id || !import.meta.env.VITE_GOOGLE_CLIENT_ID) {
      setError('Configure VITE_GOOGLE_CLIENT_ID to enable one-tap Google login.');
      return;
    }
    window.google.accounts.id.initialize({
      client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID,
      callback: async (response) => {
        try {
          await googleLogin(response.credential);
          navigate('/app/dashboard');
        } catch (loginError) {
          setError(loginError.message);
        }
      },
    });
    window.google.accounts.id.prompt();
  };

  return (
    <div className="space-y-2">
      <Button type="button" variant="secondary" className="w-full" onClick={handleGoogle}><Chrome className="h-4 w-4" /> Continue with Google</Button>
      {error && <p className="text-sm text-rose-400">{error}</p>}
    </div>
  );
};

const LoginPage = () => {
  const { login } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [serverError, setServerError] = useState('');
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({ defaultValues: { email: '', password: '' } });

  const onSubmit = async (values) => {
    setServerError('');
    try {
      await login(values);
      navigate(location.state?.from?.pathname || '/app/dashboard');
    } catch (error) {
      setServerError(error.message);
    }
  };

  return (
    <AuthFrame title="Welcome back" description="Continue your AI interview preparation journey.">
      <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label className="mb-2 block text-sm text-slate-400">Email</label>
          <Input placeholder="name@company.com" {...register('email', { required: 'Email is required' })} />
          {errors.email && <p className="mt-2 text-sm text-rose-400">{errors.email.message}</p>}
        </div>
        <div>
          <label className="mb-2 block text-sm text-slate-400">Password</label>
          <Input type="password" placeholder="••••••••" {...register('password', { required: 'Password is required' })} />
          {errors.password && <p className="mt-2 text-sm text-rose-400">{errors.password.message}</p>}
        </div>
        {serverError && <p className="text-sm text-rose-400">{serverError}</p>}
        <Button className="w-full" disabled={isSubmitting}>{isSubmitting ? 'Signing in...' : 'Login'}</Button>
      </form>
      <div className="my-6 flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-slate-600"><div className="h-px flex-1 bg-white/10" /> or <div className="h-px flex-1 bg-white/10" /></div>
      <GoogleButton />
      <div className="mt-6 flex items-center justify-between text-sm text-slate-400">
        <Link to="/auth/forgot" className="hover:text-white">Forgot password</Link>
        <Link to="/auth/register" className="hover:text-white">Create account</Link>
      </div>
    </AuthFrame>
  );
};

const RegisterPage = () => {
  const { register: createAccount } = useAuth();
  const navigate = useNavigate();
  const [serverError, setServerError] = useState('');
  const { register, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm({ defaultValues: { name: '', email: '', password: '', role: 'candidate' } });
  const password = watch('password');

  const onSubmit = async (values) => {
    setServerError('');
    try {
      await createAccount(values);
      navigate('/app/dashboard');
    } catch (error) {
      setServerError(error.message);
    }
  };

  return (
    <AuthFrame title="Create your account" description="Launch a polished interview workspace in minutes.">
      <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label className="mb-2 block text-sm text-slate-400">Full name</label>
          <Input placeholder="Alex Morgan" {...register('name', { required: 'Name is required' })} />
          {errors.name && <p className="mt-2 text-sm text-rose-400">{errors.name.message}</p>}
        </div>
        <div>
          <label className="mb-2 block text-sm text-slate-400">Email</label>
          <Input placeholder="name@company.com" {...register('email', { required: 'Email is required' })} />
          {errors.email && <p className="mt-2 text-sm text-rose-400">{errors.email.message}</p>}
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm text-slate-400">Password</label>
            <Input type="password" placeholder="••••••••" {...register('password', { required: 'Password is required', minLength: { value: 8, message: 'Password must be at least 8 characters' } })} />
            {errors.password && <p className="mt-2 text-sm text-rose-400">{errors.password.message}</p>}
          </div>
          <div>
            <label className="mb-2 block text-sm text-slate-400">Confirm password</label>
            <Input type="password" placeholder="••••••••" {...register('confirmPassword', { validate: (value) => value === password || 'Passwords do not match' })} />
            {errors.confirmPassword && <p className="mt-2 text-sm text-rose-400">{errors.confirmPassword.message}</p>}
          </div>
        </div>
        <div>
          <label className="mb-2 block text-sm text-slate-400">Primary goal</label>
          <select className="w-full rounded-2xl border border-white/10 bg-slate-950/40 px-4 py-3 text-sm text-white outline-none" {...register('goal')}>
            <option>Land a new job</option>
            <option>Internal promotion</option>
            <option>Practice communication</option>
            <option>Prepare for FAANG interviews</option>
          </select>
        </div>
        {serverError && <p className="text-sm text-rose-400">{serverError}</p>}
        <Button className="w-full" disabled={isSubmitting}>{isSubmitting ? 'Creating workspace...' : 'Register'}</Button>
      </form>
      <p className="mt-6 text-center text-sm text-slate-400">Already have an account? <Link className="text-white" to="/auth/login">Login</Link></p>
    </AuthFrame>
  );
};

const ForgotPasswordPage = () => {
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const { register, handleSubmit, formState: { isSubmitting } } = useForm({ defaultValues: { email: '' } });

  const onSubmit = async (values) => {
    setError('');
    setMessage('');
    try {
      const { data } = await authApi.forgotPassword(values);
      setMessage(data.message);
    } catch (requestError) {
      setError(requestError.message);
    }
  };

  return (
    <AuthFrame title="Reset access" description="Request a secure OTP and recovery flow.">
      <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label className="mb-2 block text-sm text-slate-400">Email</label>
          <Input placeholder="name@company.com" {...register('email')} />
        </div>
        {message && <p className="rounded-2xl border border-success/20 bg-success/10 px-4 py-3 text-sm text-success">{message}</p>}
        {error && <p className="text-sm text-rose-400">{error}</p>}
        <Button className="w-full" disabled={isSubmitting}>{isSubmitting ? 'Sending OTP...' : 'Send OTP'}</Button>
      </form>
      <div className="mt-6 flex items-center justify-between text-sm text-slate-400">
        <Link to="/auth/verify" className="hover:text-white">Verify OTP</Link>
        <Link to="/auth/login" className="hover:text-white">Back to login</Link>
      </div>
    </AuthFrame>
  );
};

const VerifyOtpPage = () => {
  const [status, setStatus] = useState({ error: '', message: '' });
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { isSubmitting } } = useForm({ defaultValues: { email: '', otp: '' } });

  const onSubmit = async (values) => {
    setStatus({ error: '', message: '' });
    try {
      const { data } = await authApi.verifyOtp(values);
      setStatus({ error: '', message: data.message || 'OTP verified successfully.' });
      setTimeout(() => navigate('/auth/login'), 1200);
    } catch (error) {
      setStatus({ error: error.message, message: '' });
    }
  };

  return (
    <AuthFrame title="OTP verification" description="Complete account verification or password recovery.">
      <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label className="mb-2 block text-sm text-slate-400">Email</label>
          <Input placeholder="name@company.com" {...register('email')} />
        </div>
        <div>
          <label className="mb-2 block text-sm text-slate-400">OTP code</label>
          <Input placeholder="123456" {...register('otp')} />
        </div>
        {status.message && <p className="rounded-2xl border border-success/20 bg-success/10 px-4 py-3 text-sm text-success">{status.message}</p>}
        {status.error && <p className="text-sm text-rose-400">{status.error}</p>}
        <Button className="w-full" disabled={isSubmitting}>{isSubmitting ? 'Verifying...' : 'Verify OTP'}</Button>
      </form>
      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        {[
          [Mail, 'Email recovery'],
          [ShieldCheck, 'Secure token flow'],
          [LockKeyhole, 'Account activation'],
        ].map(([Icon, label]) => <Card key={label} className="bg-white/[0.03] p-4 text-center"><Icon className="mx-auto h-5 w-5 text-primary" /><p className="mt-2 text-sm text-slate-300">{label}</p></Card>)}
      </div>
    </AuthFrame>
  );
};

export default function AuthBundle() {
  const routeMap = useMemo(() => [
    { path: 'login', element: <LoginPage /> },
    { path: 'register', element: <RegisterPage /> },
    { path: 'forgot', element: <ForgotPasswordPage /> },
    { path: 'verify', element: <VerifyOtpPage /> },
    { path: '*', element: <LoginPage /> },
  ], []);

  return (
    <Routes>
      {routeMap.map((route) => <Route key={route.path} path={route.path} element={route.element} />)}
    </Routes>
  );
}

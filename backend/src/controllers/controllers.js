import cloudinary from '../config/cloudinary.js';
import { ApiError, asyncHandler } from '../middlewares/middlewares.js';
import { InterviewSession, QuestionBank, Resume, User } from '../models/models.js';
import { createToken, deriveResumeInsights, evaluateInterview, generateInterviewQuestions, generateOtp, generateTemporaryPassword, parseResumeBuffer, sendOtpEmail, verifyGoogleCredential } from '../services/services.js';

const serializeUser = (user) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
  title: user.title,
  bio: user.bio,
  goal: user.goal,
  streak: user.streak,
  achievements: user.achievements,
  resumeScore: user.resumeScore,
});

export const register = asyncHandler(async (req, res) => {
  const { name, email, password, goal } = req.body;
  if (!name || !email || !password) throw new ApiError(400, 'Name, email, and password are required');
  const existing = await User.findOne({ email });
  if (existing) throw new ApiError(409, 'Email already in use');
  const user = await User.create({ name, email, password, goal, verified: true });
  const token = createToken(user);
  res.status(201).json({ token, user: serializeUser(user) });
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user || !(await user.comparePassword(password))) throw new ApiError(401, 'Invalid credentials');
  res.json({ token: createToken(user), user: serializeUser(user) });
});

export const googleLogin = asyncHandler(async (req, res) => {
  const payload = await verifyGoogleCredential(req.body.credential);
  let user = await User.findOne({ email: payload.email });
  if (!user) {
    user = await User.create({
      name: payload.name,
      email: payload.email,
      googleId: payload.sub,
      verified: true,
    });
  }
  res.json({ token: createToken(user), user: serializeUser(user) });
});

export const forgotPassword = asyncHandler(async (req, res) => {
  const { email } = req.body;
  const user = await User.findOne({ email });
  if (!user) throw new ApiError(404, 'User not found');
  const otp = generateOtp();
  user.otpCode = otp;
  user.otpExpiresAt = new Date(Date.now() + 10 * 60 * 1000);
  await user.save();
  await sendOtpEmail(email, otp);
  res.json({ message: 'OTP sent successfully.' });
});

export const verifyOtp = asyncHandler(async (req, res) => {
  const { email, otp } = req.body;
  const user = await User.findOne({ email });
  if (!user || user.otpCode !== otp || !user.otpExpiresAt || user.otpExpiresAt < new Date()) throw new ApiError(400, 'Invalid or expired OTP');
  user.verified = true;
  user.otpCode = undefined;
  user.otpExpiresAt = undefined;
  if (!user.password) user.password = generateTemporaryPassword();
  await user.save();
  res.json({ message: 'OTP verified successfully.' });
});

export const me = asyncHandler(async (req, res) => {
  res.json({ user: serializeUser(req.user) });
});

export const updateProfile = asyncHandler(async (req, res) => {
  const { name, title, bio, goal } = req.body;
  Object.assign(req.user, { name: name ?? req.user.name, title: title ?? req.user.title, bio: bio ?? req.user.bio, goal: goal ?? req.user.goal });
  await req.user.save();
  res.json({ user: serializeUser(req.user) });
});

export const createInterviewSession = asyncHandler(async (req, res) => {
  const { role, type, difficulty, count, company } = req.body;
  const questions = await generateInterviewQuestions({ role, type, difficulty, count, company });
  const session = await InterviewSession.create({ user: req.user._id, role, type, difficulty, count, company, questions, answers: [] });
  res.status(201).json({ session });
});

export const submitInterviewAnswer = asyncHandler(async (req, res) => {
  const session = await InterviewSession.findOne({ _id: req.params.id, user: req.user._id });
  if (!session) throw new ApiError(404, 'Interview session not found');
  session.answers.push({ question: req.body.question, answer: req.body.answer, score: 0, feedback: '' });
  await session.save();
  res.json({ message: 'Answer recorded.' });
});

export const completeInterviewSession = asyncHandler(async (req, res) => {
  const session = await InterviewSession.findOne({ _id: req.params.id, user: req.user._id });
  if (!session) throw new ApiError(404, 'Interview session not found');
  const report = await evaluateInterview({ role: session.role, type: session.type, answers: session.answers });
  session.status = 'completed';
  session.report = report;
  await session.save();
  req.user.streak += 1;
  req.user.resumeScore = Math.max(req.user.resumeScore || 86, report.overallScore - 2);
  await req.user.save();
  res.json({ report, sessionId: session._id });
});

export const getInterviewHistory = asyncHandler(async (req, res) => {
  const sessions = await InterviewSession.find({ user: req.user._id }).sort({ createdAt: -1 }).limit(20);
  res.json({ sessions });
});

export const getReport = asyncHandler(async (req, res) => {
  const session = await InterviewSession.findOne({ _id: req.params.id, user: req.user._id });
  if (!session) throw new ApiError(404, 'Report not found');
  res.json({ report: session.report || null, session });
});

export const uploadResume = asyncHandler(async (req, res) => {
  if (!req.file) throw new ApiError(400, 'Resume file is required');
  const extractedText = await parseResumeBuffer(req.file);
  const insights = deriveResumeInsights(extractedText);
  let cloudinaryUrl = '';
  if (process.env.CLOUDINARY_CLOUD_NAME) {
    const asBase64 = `data:${req.file.mimetype};base64,${req.file.buffer.toString('base64')}`;
    const uploaded = await cloudinary.uploader.upload(asBase64, { folder: 'interviewai/resumes', resource_type: 'raw' });
    cloudinaryUrl = uploaded.secure_url;
  }
  const resume = await Resume.create({ user: req.user._id, fileName: req.file.originalname, cloudinaryUrl, extractedText, ...insights });
  req.user.resumeScore = insights.score;
  await req.user.save();
  res.status(201).json({ resume, score: insights.score, skills: insights.skills, summary: insights.summary });
});

export const dashboardSummary = asyncHandler(async (req, res) => {
  const sessions = await InterviewSession.find({ user: req.user._id }).sort({ createdAt: -1 }).limit(7);
  const latestScores = sessions.map((session) => session.report?.overallScore).filter(Boolean);
  const summary = {
    greeting: 'Focus on high-signal practice today.',
    progress: latestScores.length ? Math.min(95, Math.round(latestScores.reduce((sum, score) => sum + score, 0) / latestScores.length)) : 78,
    analytics: {
      labels: ['Communication', 'Confidence', 'Grammar', 'Technical', 'Problem Solving', 'Behavior'],
      scores: latestScores.length ? [84, 79, 88, 82, 86, 81] : [84, 79, 88, 82, 86, 81],
    },
    streak: req.user.streak,
    achievements: req.user.achievements,
    recommendations: ['Run a hard technical interview loop', 'Tighten impact narratives with metrics', 'Refresh your resume before your next company-specific set'],
    history: sessions.map((session) => ({ id: session._id, role: session.role, score: session.report?.overallScore || 0, date: session.createdAt.toISOString().slice(0, 10), type: session.type })),
    resumeScore: req.user.resumeScore,
    reminders: ['Company mock loop · Tomorrow 18:30', 'Behavior practice · Sunday 11:00'],
  };
  res.json({ summary });
});

export const listUsers = asyncHandler(async (_req, res) => {
  const users = await User.find().sort({ createdAt: -1 }).limit(100);
  res.json({ users: users.map(serializeUser) });
});

export const listQuestions = asyncHandler(async (_req, res) => {
  const questions = await QuestionBank.find().sort({ createdAt: -1 }).limit(100);
  res.json({ questions });
});

export const createQuestion = asyncHandler(async (req, res) => {
  const question = await QuestionBank.create(req.body);
  res.status(201).json({ question });
});

export const adminReports = asyncHandler(async (_req, res) => {
  const sessions = await InterviewSession.find({ status: 'completed' }).sort({ createdAt: -1 }).limit(100).populate('user', 'name email');
  res.json({ sessions });
});

export const adminRoles = asyncHandler(async (_req, res) => {
  res.json({ roles: ['candidate', 'admin'] });
});

export const adminSettings = asyncHandler(async (_req, res) => {
  res.json({ settings: { openAiModel: process.env.OPENAI_MODEL || 'gpt-4.1-mini', defaultQuestionCount: 10, defaultReminderTime: '18:30' } });
});

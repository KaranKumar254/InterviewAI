import mongoose from 'mongoose';
import bcrypt from 'bcrypt';

const { Schema, model, models } = mongoose;

const answerSchema = new Schema({
  question: String,
  answer: String,
  score: Number,
  feedback: String,
}, { _id: false });

const reportSchema = new Schema({
  overallScore: Number,
  communication: Number,
  confidence: Number,
  grammar: Number,
  technical: Number,
  problemSolving: Number,
  behavior: Number,
  strengths: [String],
  weaknesses: [String],
  roadmap: [String],
}, { _id: false });

const userSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String },
  role: { type: String, enum: ['candidate', 'admin'], default: 'candidate' },
  title: { type: String, default: 'Interview Candidate' },
  bio: { type: String, default: 'Focused on structured preparation and measurable growth.' },
  goal: { type: String, default: 'Land a new job' },
  streak: { type: Number, default: 1 },
  achievements: { type: [String], default: ['Welcome aboard'] },
  resumeScore: { type: Number, default: 86 },
  verified: { type: Boolean, default: false },
  googleId: { type: String, default: '' },
  otpCode: String,
  otpExpiresAt: Date,
}, { timestamps: true });

userSchema.pre('save', async function savePassword(next) {
  if (!this.isModified('password') || !this.password) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

userSchema.methods.comparePassword = function comparePassword(candidatePassword) {
  if (!this.password) return false;
  return bcrypt.compare(candidatePassword, this.password);
};

const questionBankSchema = new Schema({
  role: String,
  type: String,
  difficulty: String,
  company: String,
  question: String,
}, { timestamps: true });

const interviewSessionSchema = new Schema({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  role: String,
  type: String,
  difficulty: String,
  count: Number,
  company: String,
  questions: [String],
  answers: [answerSchema],
  status: { type: String, enum: ['active', 'completed'], default: 'active' },
  report: reportSchema,
}, { timestamps: true });

const resumeSchema = new Schema({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  fileName: String,
  cloudinaryUrl: String,
  extractedText: String,
  skills: [String],
  score: Number,
  summary: String,
}, { timestamps: true });

const notificationSchema = new Schema({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  title: String,
  body: String,
  read: { type: Boolean, default: false },
}, { timestamps: true });

export const User = models.User || model('User', userSchema);
export const QuestionBank = models.QuestionBank || model('QuestionBank', questionBankSchema);
export const InterviewSession = models.InterviewSession || model('InterviewSession', interviewSessionSchema);
export const Resume = models.Resume || model('Resume', resumeSchema);
export const Notification = models.Notification || model('Notification', notificationSchema);

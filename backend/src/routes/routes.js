import { Router } from 'express';
import {
  adminReports,
  adminRoles,
  adminSettings,
  completeInterviewSession,
  createInterviewSession,
  createQuestion,
  dashboardSummary,
  forgotPassword,
  getInterviewHistory,
  getReport,
  googleLogin,
  listQuestions,
  listUsers,
  login,
  me,
  register,
  submitInterviewAnswer,
  updateProfile,
  uploadResume,
  verifyOtp,
} from '../controllers/controllers.js';
import { auth, authorize, upload } from '../middlewares/middlewares.js';

const router = Router();

router.get('/health', (_req, res) => res.json({ status: 'ok' }));

router.post('/auth/register', register);
router.post('/auth/login', login);
router.post('/auth/google', googleLogin);
router.post('/auth/forgot-password', forgotPassword);
router.post('/auth/verify-otp', verifyOtp);

router.get('/users/me', auth, me);
router.patch('/users/me', auth, updateProfile);

router.get('/analytics/dashboard', auth, dashboardSummary);

router.post('/interviews', auth, createInterviewSession);
router.post('/interviews/:id/answer', auth, submitInterviewAnswer);
router.post('/interviews/:id/complete', auth, completeInterviewSession);
router.get('/interviews/history', auth, getInterviewHistory);

router.get('/reports/:id', auth, getReport);
router.post('/resume/upload', auth, upload.single('resume'), uploadResume);

router.get('/admin/users', auth, authorize('admin'), listUsers);
router.get('/admin/questions', auth, authorize('admin'), listQuestions);
router.post('/admin/questions', auth, authorize('admin'), createQuestion);
router.get('/admin/reports', auth, authorize('admin'), adminReports);
router.get('/admin/roles', auth, authorize('admin'), adminRoles);
router.get('/admin/settings', auth, authorize('admin'), adminSettings);

export default router;

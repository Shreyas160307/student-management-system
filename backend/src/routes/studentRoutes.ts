import { Router } from 'express';
import {
  getStudents,
  getStudentStats,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
} from '../controllers/studentController';
import { authenticateToken } from '../middleware/auth';

const router = Router();

// Protect all student routes with JWT authentication
router.use(authenticateToken);

router.get('/', getStudents);
router.get('/stats', getStudentStats);
router.get('/:id', getStudentById);
router.post('/', createStudent);
router.put('/:id', updateStudent);
router.delete('/:id', deleteStudent);

export default router;

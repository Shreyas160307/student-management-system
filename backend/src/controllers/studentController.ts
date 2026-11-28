import { Request, Response } from 'express';
import { Student } from '../models/Student';

// Get all students with optional search query
export const getStudents = async (req: Request, res: Response): Promise<void> => {
  try {
    const search = (req.query.search as string) || '';
    let query = {};

    if (search.trim()) {
      const regex = new RegExp(search.trim(), 'i');
      query = {
        $or: [
          { name: regex },
          { rollNumber: regex },
          { email: regex },
          { department: regex },
        ],
      };
    }

    const students = await Student.find(query).sort({ createdAt: -1 });
    res.status(200).json({ students, count: students.length });
  } catch (error: any) {
    console.error('Fetch students error:', error);
    res.status(500).json({ message: error.message || 'Failed to fetch student records.' });
  }
};

// Get dashboard statistics
export const getStudentStats = async (_req: Request, res: Response): Promise<void> => {
  try {
    const totalStudents = await Student.countDocuments();
    
    // Group count by department
    const departmentStats = await Student.aggregate([
      {
        $group: {
          _id: '$department',
          count: { $sum: 1 },
        },
      },
      { $sort: { count: -1 } },
    ]);

    res.status(200).json({
      totalStudents,
      departmentStats,
    });
  } catch (error: any) {
    console.error('Stats error:', error);
    res.status(500).json({ message: error.message || 'Failed to fetch statistics.' });
  }
};

// Get single student by ID
export const getStudentById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const student = await Student.findById(id);

    if (!student) {
      res.status(404).json({ message: 'Student record not found.' });
      return;
    }

    res.status(200).json({ student });
  } catch (error: any) {
    console.error('Fetch student details error:', error);
    res.status(500).json({ message: error.message || 'Failed to fetch student details.' });
  }
};

// Add new student record
export const createStudent = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, rollNumber, email, department, semester, phone } = req.body;

    // Validate fields
    if (!name || !rollNumber || !email || !department || !semester || !phone) {
      res.status(400).json({ message: 'All student details fields are required.' });
      return;
    }

    // Check duplicate roll number
    const existingRoll = await Student.findOne({
      rollNumber: rollNumber.toUpperCase().trim(),
    });
    if (existingRoll) {
      res.status(409).json({ message: `Roll number '${rollNumber}' is already registered.` });
      return;
    }

    const student = new Student({
      name: name.trim(),
      rollNumber: rollNumber.toUpperCase().trim(),
      email: email.toLowerCase().trim(),
      department: department.trim(),
      semester: semester.trim(),
      phone: phone.trim(),
    });

    await student.save();
    res.status(201).json({ message: 'Student registered successfully.', student });
  } catch (error: any) {
    console.error('Create student error:', error);
    res.status(500).json({ message: error.message || 'Failed to create student record.' });
  }
};

// Update student record
export const updateStudent = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { name, rollNumber, email, department, semester, phone } = req.body;

    if (!name || !rollNumber || !email || !department || !semester || !phone) {
      res.status(400).json({ message: 'All fields are required.' });
      return;
    }

    // Check if another student has this roll number
    const existingRoll = await Student.findOne({
      rollNumber: rollNumber.toUpperCase().trim(),
      _id: { $ne: id },
    });

    if (existingRoll) {
      res.status(409).json({ message: `Roll number '${rollNumber}' is already used by another student.` });
      return;
    }

    const updatedStudent = await Student.findByIdAndUpdate(
      id,
      {
        name: name.trim(),
        rollNumber: rollNumber.toUpperCase().trim(),
        email: email.toLowerCase().trim(),
        department: department.trim(),
        semester: semester.trim(),
        phone: phone.trim(),
      },
      { new: true, runValidators: true }
    );

    if (!updatedStudent) {
      res.status(404).json({ message: 'Student record not found.' });
      return;
    }

    res.status(200).json({ message: 'Student updated successfully.', student: updatedStudent });
  } catch (error: any) {
    console.error('Update student error:', error);
    res.status(500).json({ message: error.message || 'Failed to update student record.' });
  }
};

// Delete student record
export const deleteStudent = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const deletedStudent = await Student.findByIdAndDelete(id);

    if (!deletedStudent) {
      res.status(404).json({ message: 'Student record not found.' });
      return;
    }

    res.status(200).json({ message: 'Student record deleted successfully.' });
  } catch (error: any) {
    console.error('Delete student error:', error);
    res.status(500).json({ message: error.message || 'Failed to delete student record.' });
  }
};

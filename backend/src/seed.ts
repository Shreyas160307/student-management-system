import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { Student } from './models/Student';
import { User } from './models/User';
import bcrypt from 'bcryptjs';

dotenv.config();

const sampleStudents = [
  {
    name: 'Aarav Sharma',
    rollNumber: 'CS202601',
    email: 'aarav.sharma@college.edu',
    department: 'Computer Science & Engineering',
    semester: '6th',
    phone: '9876543210',
  },
  {
    name: 'Priya Patel',
    rollNumber: 'IT202602',
    email: 'priya.patel@college.edu',
    department: 'Information Technology',
    semester: '4th',
    phone: '9876543211',
  },
  {
    name: 'Rohan Verma',
    rollNumber: 'EC202603',
    email: 'rohan.verma@college.edu',
    department: 'Electronics & Communication',
    semester: '6th',
    phone: '9876543212',
  },
  {
    name: 'Sneha Kulkarni',
    rollNumber: 'ME202604',
    email: 'sneha.kulkarni@college.edu',
    department: 'Mechanical Engineering',
    semester: '8th',
    phone: '9876543213',
  },
  {
    name: 'Vikram Singh',
    rollNumber: 'CE202605',
    email: 'vikram.singh@college.edu',
    department: 'Civil Engineering',
    semester: '2nd',
    phone: '9876543214',
  },
];

async function seed() {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/student_management_db';

  try {
    await mongoose.connect(uri);
    console.log('[Seeder] Connected to MongoDB.');

    // Seed default admin account
    const existingAdmin = await User.findOne({ email: 'admin@college.edu' });
    if (!existingAdmin) {
      const hashedPassword = await bcrypt.hash('admin123', 10);
      await User.create({
        name: 'College Administrator',
        email: 'admin@college.edu',
        password: hashedPassword,
      });
      console.log('[Seeder] Created default admin account: admin@college.edu / admin123');
    } else {
      console.log('[Seeder] Admin account already exists (admin@college.edu).');
    }

    // Seed sample students
    for (const studentData of sampleStudents) {
      const exists = await Student.findOne({ rollNumber: studentData.rollNumber });
      if (!exists) {
        await Student.create(studentData);
        console.log(`[Seeder] Added sample student: ${studentData.name} (${studentData.rollNumber})`);
      }
    }

    console.log('[Seeder] Database seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('[Seeder] Error seeding database:', error);
    process.exit(1);
  }
}

seed();

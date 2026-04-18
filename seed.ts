import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import { db } from './config/firebaseAdmin';

dotenv.config();

const seedDatabase = async () => {
  try {
    console.log('Seeding Firestore database...');

    // 1. Create Departments
    const cseRef = await db.collection('departments').add({ name: 'Computer Science and Engineering', code: 'CSE' });
    const eceRef = await db.collection('departments').add({ name: 'Electronics and Communication', code: 'ECE' });
    const mechRef = await db.collection('departments').add({ name: 'Mechanical Engineering', code: 'MECH' });

    console.log('Departments created.');

    // 2. Create Users
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash('password123', salt);

    const superAdminRef = await db.collection('users').add({
      name: 'Super Admin',
      email: 'admin@college.edu',
      password: passwordHash,
      role: 'Super Admin',
      registeredEvents: [],
      notificationPrefs: { email: true, inApp: true, push: false },
      createdAt: new Date()
    });

    const cseAdminRef = await db.collection('users').add({
      name: 'Dr. Smith (HOD CSE)',
      email: 'hod.cse@college.edu',
      password: passwordHash,
      role: 'Department Admin',
      departmentId: cseRef.id,
      registeredEvents: [],
      notificationPrefs: { email: true, inApp: true, push: false },
      createdAt: new Date()
    });

    const studentRef = await db.collection('users').add({
      name: 'Bob Student',
      email: 'bob@college.edu',
      password: passwordHash,
      role: 'Student',
      departmentId: eceRef.id,
      registeredEvents: [],
      notificationPrefs: { email: true, inApp: true, push: false },
      createdAt: new Date()
    });

    // 3. Create Event
    const now = new Date();
    const futureDate = new Date();
    futureDate.setDate(now.getDate() + 5);
    const deadlineDate = new Date();
    deadlineDate.setDate(now.getDate() + 3);

    const eventRef = await db.collection('events').add({
      title: 'Annual Tech Hackathon 2026',
      description: 'A 24-hour coding hackathon for all engineering students.',
      category: 'Hackathon',
      departmentIds: [cseRef.id],
      venue: 'Main Auditorium',
      capacity: 200,
      startDate: futureDate,
      endDate: new Date(futureDate.getTime() + 24 * 60 * 60 * 1000),
      registrationDeadline: deadlineDate,
      coordinators: [cseAdminRef.id],
      tags: ['hackathon', 'coding', 'tech'],
      status: 'Published',
      isPaid: false,
      createdAt: new Date()
    });

    console.log('Seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
};

seedDatabase();

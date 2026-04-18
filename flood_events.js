const admin = require('firebase-admin');
const path = require('path');
const fs = require('fs');

const serviceAccountPath = path.join(process.cwd(), 'serviceAccountKey.json');
const serviceAccount = JSON.parse(fs.readFileSync(serviceAccountPath, 'utf8'));

if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
  });
}

const db = admin.firestore();

const events = [
  { title: 'Annual Cultural Fest 2026', category: 'Cultural', description: 'Experience the magic of art, music, and dance.', startDate: new Date('2026-04-15T10:00:00'), status: 'Published' },
  { title: 'Tech Innovation Expo', category: 'Workshop', description: 'Showcasing the latest in engineering and AI.', startDate: new Date('2026-04-18T09:00:00'), status: 'Published' },
  { title: 'Inter-College Cricket Tournament', category: 'Sports', description: 'The battle for the championship trophy.', startDate: new Date('2026-04-20T08:00:00'), status: 'Ongoing' },
  { title: 'AI & Data Science Workshop', category: 'Workshop', description: 'Hands-on session with industry experts.', startDate: new Date('2026-04-22T14:00:00'), status: 'Published' },
  { title: 'Photography Contest 2026', category: 'Cultural', description: 'Capturing moments and storytelling.', startDate: new Date('2026-04-25T11:00:00'), status: 'Published' },
  { title: 'Basketball Finals', category: 'Sports', description: 'High-energy finals at the main court.', startDate: new Date('2026-04-28T16:00:00'), status: 'Published' },
  { title: 'Coding Bootcamp: Web3', category: 'Workshop', description: 'Learn the future of the internet.', startDate: new Date('2026-05-02T10:00:00'), status: 'Published' }
];

async function flood() {
  console.log('Flooding database with events...');
  for (const event of events) {
    await db.collection('events').add({
      ...event,
      venue: 'Main Campus',
      capacity: 100,
      departmentIds: [],
      coordinators: [],
      tags: [event.category.toLowerCase()],
      isPaid: false,
      createdAt: new Date(),
      updatedAt: new Date()
    });
  }
  console.log('DONE! Database is now full and ready.');
}

flood().then(() => process.exit(0));

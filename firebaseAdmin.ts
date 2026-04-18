import * as admin from 'firebase-admin';
import path from 'path';
import fs from 'fs';

const serviceAccountPath = path.join(process.cwd(), 'serviceAccountKey.json');

let app: admin.app.App;

if (admin.apps.length === 0) {
  const serviceAccount = JSON.parse(fs.readFileSync(serviceAccountPath, 'utf8'));
  
  if (serviceAccount.private_key) {
    // Replace both literal \n and real newlines to ensure a clean PEM format
    serviceAccount.private_key = serviceAccount.private_key.replace(/\\n/g, '\n').trim();
  }

  app = admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
  });
  console.log('Firebase Admin initialized successfully');
} else {
  app = admin.app();
}

export const db = app.firestore();
export const auth = app.auth();

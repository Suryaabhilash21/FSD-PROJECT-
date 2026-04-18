try {
    console.log('Starting Cloud Test...');
    const admin = require('firebase-admin');
    const path = require('path');
    const fs = require('fs');
    console.log('Libraries loaded.');
    const serviceAccountPath = path.resolve(__dirname, 'serviceAccountKey.json');
    console.log(`Path: ${serviceAccountPath}`);
    if (fs.existsSync(serviceAccountPath)) {
        console.log('Key file found.');
        const key = JSON.parse(fs.readFileSync(serviceAccountPath, 'utf8'));
        console.log('Key parsed.');
        admin.initializeApp({
            credential: admin.credential.cert(key)
        });
        console.log('FIREBASE INITIALIZED SUCCESSFULLY!');
    } else {
        console.error('KEY FILE MISSING!');
    }
} catch (e) {
    console.error('FATAL CLOUD ERROR:');
    console.error(e);
}

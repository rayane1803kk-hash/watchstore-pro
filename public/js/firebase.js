// ════════════════════════════════════════════════
//  FIREBASE SETUP
//  1. Go to firebase.google.com
//  2. Create a project
//  3. Add a web app
//  4. Copy your config here
//  5. Enable Firestore Database
// ════════════════════════════════════════════════

// Replace with your Firebase config
const FIREBASE_CONFIG = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// Firebase order saving
// This gets called when customer submits order form
async function saveOrderToFirebase(order) {
  try {
    // Only try if Firebase is configured
    if (FIREBASE_CONFIG.apiKey === "YOUR_API_KEY") {
      console.log('Firebase not configured - order logged locally:', order);
      return { success: true, local: true };
    }

    const { initializeApp } = await import('https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js');
    const { getFirestore, collection, addDoc, serverTimestamp } = await import('https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js');

    const app = initializeApp(FIREBASE_CONFIG);
    const db = getFirestore(app);

    const docRef = await addDoc(collection(db, 'orders'), {
      ...order,
      status: 'pending',
      createdAt: serverTimestamp()
    });

    return { success: true, id: docRef.id };
  } catch (err) {
    console.error('Firebase error:', err);
    return { success: false, error: err.message };
  }
}

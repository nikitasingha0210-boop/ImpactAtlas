let auth = null;
let db = null;
let googleProvider = null;

async function notifyAuthChange(user) {
  if (typeof window.handleFirebaseAuthChange === 'function') {
    await window.handleFirebaseAuthChange(user);
  } else {
    window.__pendingFirebaseUser = user;
  }
}

window.logoutUser = async function () {
  try {
    if (!window.firebaseServices?.signOut || !auth) return;
    await window.firebaseServices.signOut(auth);
  } catch (err) {
    console.error('Logout error:', err);
  }
};

(async function initFirebase() {
  try {
    const dbApp = await import('https://www.gstatic.com/firebasejs/10.9.0/firebase-app.js');
    const dbAuth = await import('https://www.gstatic.com/firebasejs/10.9.0/firebase-auth.js');
    const dbStore = await import('https://www.gstatic.com/firebasejs/10.9.0/firebase-firestore.js');

    const firebaseConfig = {
      apiKey: 'AIzaSyAIvkLPWJqdFFHFG9qWe72gpQb1JgWpkFE',
      authDomain: 'impactatlas-1136a.firebaseapp.com',
      projectId: 'impactatlas-1136a',
      storageBucket: 'impactatlas-1136a.appspot.com',
      messagingSenderId: '609390377109',
      appId: '1:609390377109:web:5a18f1d1a587f04283839c',
      measurementId: 'G-CE4TXNFJQX',
    };

    const firebaseApp = dbApp.initializeApp(firebaseConfig);
    auth = dbAuth.getAuth(firebaseApp);
    db = dbStore.getFirestore(firebaseApp);
    googleProvider = new dbAuth.GoogleAuthProvider();

    window.firebaseServices = {
      auth,
      db,
      googleProvider,
      signInWithPopup: dbAuth.signInWithPopup,
      signInWithEmailAndPassword: dbAuth.signInWithEmailAndPassword,
      createUserWithEmailAndPassword: dbAuth.createUserWithEmailAndPassword,
      updateProfile: dbAuth.updateProfile,
      signOut: dbAuth.signOut,
      firestore: {
        addDoc: dbStore.addDoc,
        collection: dbStore.collection,
        deleteDoc: dbStore.deleteDoc,
        doc: dbStore.doc,
        getDoc: dbStore.getDoc,
        getDocs: dbStore.getDocs,
        limit: dbStore.limit,
        orderBy: dbStore.orderBy,
        query: dbStore.query,
        serverTimestamp: dbStore.serverTimestamp,
        setDoc: dbStore.setDoc,
        updateDoc: dbStore.updateDoc,
        where: dbStore.where,
      },
    };

    window._firebaseSignOut = dbAuth.signOut;

    dbAuth.onAuthStateChanged(auth, async (user) => {
      try {
        await notifyAuthChange(user);
      } catch (error) {
        console.error('Auth state sync failed:', error);
      }
    });
  } catch (err) {
    console.warn('Firebase Load Failed:', err);
  }
})();

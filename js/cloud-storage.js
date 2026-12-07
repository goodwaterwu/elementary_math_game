import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js";
import { getAuth, signInAnonymously, signInWithCustomToken } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";
import { getFirestore, doc, getDoc, setDoc } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";

const CloudStorage = {
  db: null,
  auth: null,
  user: null,
  appId: typeof __app_id !== 'undefined' ? __app_id : 'default-app-id',
  ready: false,

  async init() {
    if (this.ready) return this.user;
    try {
      if (typeof __firebase_config === 'undefined' || !__firebase_config) return null;
      const firebaseConfig = JSON.parse(__firebase_config);
      const app = initializeApp(firebaseConfig);
      this.auth = getAuth(app);
      this.db = getFirestore(app);
      if (typeof __initial_auth_token !== 'undefined' && __initial_auth_token) {
        const cred = await signInWithCustomToken(this.auth, __initial_auth_token);
        this.user = cred.user;
      } else {
        const cred = await signInAnonymously(this.auth);
        this.user = cred.user;
      }
      this.ready = true;
      return this.user;
    } catch (err) {
      return null;
    }
  },

  async loadProgress() {
    try {
      await this.init();
      if (!this.user || !this.db) return null;
      const ref = doc(this.db, 'artifacts', this.appId, 'users', this.user.uid, 'game_progress', 'main');
      const snap = await getDoc(ref);
      if (snap.exists()) {
        const raw = snap.data();
        if (raw && typeof raw.payload === 'string') return JSON.parse(raw.payload);
      }
      return null;
    } catch (err) {
      return null;
    }
  },

  async saveProgress(data) {
    try {
      await this.init();
      if (!this.user || !this.db) return false;
      const ref = doc(this.db, 'artifacts', this.appId, 'users', this.user.uid, 'game_progress', 'main');
      await setDoc(ref, {
        payload: JSON.stringify(data),
        totalSteps: data.totalSteps || 0,
        totalScore: data.totalScore || 0,
        updatedAt: Date.now()
      });
      return true;
    } catch (err) {
      return false;
    }
  }
};

window.CloudStorage = CloudStorage;
window.dispatchEvent(new Event('cloud-storage-ready'));

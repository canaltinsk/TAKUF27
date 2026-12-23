import { getAuth } from 'firebase/auth';
import { app } from './firebase';

// Admin-only Firebase Authentication
export const auth = getAuth(app);

// Lazy Firebase Storage getter — bakım modundayken Storage servisi hiç başlatılmaz
let storageInstance = null;
export const getAdminStorage = async () => {
  if (!storageInstance) {
    const { getStorage } = await import('firebase/storage');
    storageInstance = getStorage(app);
  }
  return storageInstance;
};

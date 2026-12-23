import { getAuth } from 'firebase/auth';
import { app } from './firebase';

// Admin-only Firebase Authentication (lazy-loaded with admin routes)
export const auth = getAuth(app);

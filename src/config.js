// Yetkili yönetici Firebase Auth UID listesi
export const ADMIN_UIDS = ['M72Bbd38abdQ3KRWNGx1R6ACwEc2'];

// Ziyaretçi duyuru önbelleği anahtarı ve süresi (Firebase okuma kotası tasarrufu için 5 dakika)
export const ANNOUNCEMENTS_CACHE_KEY = 'takuf_announcements_v1';
export const ANNOUNCEMENTS_CACHE_TTL_MS = 5 * 60 * 1000;

export const clearAnnouncementsCache = () => {
  try {
    sessionStorage.removeItem(ANNOUNCEMENTS_CACHE_KEY);
  } catch {
    // Ignore storage errors
  }
};

import { getPendingSyncs, removePendingSync } from './indexedDB';
import api from '../services/api';

export function isOnline(): boolean {
  return navigator.onLine;
}

export async function syncOfflineData(): Promise<{ synced: number; failed: number }> {
  if (!isOnline()) {
    return { synced: 0, failed: 0 };
  }

  const pendingSyncs = await getPendingSyncs();
  let synced = 0;
  let failed = 0;

  for (const record of pendingSyncs) {
    try {
      if (record.type === 'QUIZ_ATTEMPT') {
        await api.post('/quizzes/submit', { ...record.data, isOfflineAttempt: true });
        await removePendingSync(record.id);
        synced++;
      } else if (record.type === 'LESSON_PROGRESS') {
        const data = record.data as any;
        await api.post(`/lessons/${data.lessonId}/complete`, null, {
          params: { studentId: data.studentId }
        });
        await removePendingSync(record.id);
        synced++;
      }
    } catch (error) {
      console.error(`Failed to sync record ${record.id}:`, error);
      failed++;
    }
  }

  return { synced, failed };
}

// Hook to listen for online events and sync
export function setupOnlineListener(onSync?: (result: { synced: number; failed: number }) => void) {
  const handleOnline = async () => {
    const result = await syncOfflineData();
    if (onSync && result.synced > 0) {
      onSync(result);
    }
  };

  window.addEventListener('online', handleOnline);
  return () => window.removeEventListener('online', handleOnline);
}

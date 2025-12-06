import AsyncStorage from '@react-native-async-storage/async-storage';

type MessageListCacheSegment = 'conversation' | 'starers' | 'unreads';

const MESSAGE_LIST_CACHE_PREFIX = 'message_list_cache_v1';
const MESSAGE_LIST_CACHE_TTL = 6 * 60 * 60 * 1000; // 6 hours
const SEGMENTS: MessageListCacheSegment[] = ['conversation', 'starers', 'unreads'];

const getCacheKey = (segment: MessageListCacheSegment, userId?: string | null) => {
  if (!userId) {
    return null;
  }
  return `${MESSAGE_LIST_CACHE_PREFIX}_${userId}_${segment}`;
};

const normalizeList = (list: unknown) => {
  if (Array.isArray(list)) {
    return list;
  }
  return [];
};

export const messageListCache = {
  async get(segment: MessageListCacheSegment, userId?: string | null) {
    const cacheKey = getCacheKey(segment, userId);
    if (!cacheKey) return null;

    try {
      const raw = await AsyncStorage.getItem(cacheKey);
      if (!raw) return null;

      const parsed = JSON.parse(raw);
      const timestamp = parsed?.meta?.timestamp ?? 0;
      const isExpired = Date.now() - timestamp > MESSAGE_LIST_CACHE_TTL;

      if (isExpired) {
        await AsyncStorage.removeItem(cacheKey);
        return null;
      }

      return normalizeList(parsed?.payload);
    } catch (error) {
      console.warn('Failed to read message list cache:', error);
      return null;
    }
  },

  async set(segment: MessageListCacheSegment, userId: string | null, payload: unknown) {
    const cacheKey = getCacheKey(segment, userId);
    if (!cacheKey) return;

    try {
      const value = {
        payload: normalizeList(payload),
        meta: {
          timestamp: Date.now(),
        },
      };
      await AsyncStorage.setItem(cacheKey, JSON.stringify(value));
    } catch (error) {
      console.warn('Failed to write message list cache:', error);
    }
  },

  async clear(segment: MessageListCacheSegment, userId?: string | null) {
    const cacheKey = getCacheKey(segment, userId);
    if (!cacheKey) return;

    try {
      await AsyncStorage.removeItem(cacheKey);
    } catch (error) {
      console.warn('Failed to clear message list cache:', error);
    }
  },

  async clearAll(userId?: string | null) {
    await Promise.all(
      SEGMENTS.map(segment => messageListCache.clear(segment, userId)),
    );
  },
};

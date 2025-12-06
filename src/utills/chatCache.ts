import AsyncStorage from '@react-native-async-storage/async-storage';

const CHAT_CACHE_PREFIX = 'chat_cache_v1';
const CHAT_CACHE_TTL = 48 * 60 * 60 * 1000; // 48 hours
const CHAT_CACHE_LIMIT = 400;

const getCacheKey = (currentUserId?: string, recipientId?: string) => {
  if (!currentUserId || !recipientId) {
    return null;
  }
  return `${CHAT_CACHE_PREFIX}_${currentUserId}_${recipientId}`;
};

const normalizeMessages = (messages: any[] = []) => {
  if (!Array.isArray(messages)) {
    return [];
  }
  // Keep only the most recent N messages to prevent the cache from growing unbounded
  return messages.slice(0, CHAT_CACHE_LIMIT);
};

export const chatCache = {
  async getMessages(currentUserId?: string, recipientId?: string) {
    const cacheKey = getCacheKey(currentUserId, recipientId);
    if (!cacheKey) return [];

    try {
      const raw = await AsyncStorage.getItem(cacheKey);
      if (!raw) return [];

      const parsed = JSON.parse(raw);
      const timestamp = parsed?.meta?.timestamp ?? 0;
      const isExpired = Date.now() - timestamp > CHAT_CACHE_TTL;

      if (isExpired) {
        await AsyncStorage.removeItem(cacheKey);
        return [];
      }

      return normalizeMessages(parsed?.messages);
    } catch (error) {
      console.warn('Failed to read chat cache:', error);
      return [];
    }
  },

  async setMessages(currentUserId?: string, recipientId?: string, messages: any[] = []) {
    const cacheKey = getCacheKey(currentUserId, recipientId);
    if (!cacheKey) return;

    try {
      const payload = {
        messages: normalizeMessages(messages),
        meta: {
          timestamp: Date.now(),
        },
      };
      await AsyncStorage.setItem(cacheKey, JSON.stringify(payload));
    } catch (error) {
      console.warn('Failed to save chat cache:', error);
    }
  },

  async clear(currentUserId?: string, recipientId?: string) {
    const cacheKey = getCacheKey(currentUserId, recipientId);
    if (!cacheKey) return;

    try {
      await AsyncStorage.removeItem(cacheKey);
    } catch (error) {
      console.warn('Failed to clear chat cache:', error);
    }
  },
};

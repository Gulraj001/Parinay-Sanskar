// useCachedAllMatches.ts
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useQuery } from "@tanstack/react-query";

const HOME_PROFILES_CACHE_KEY = 'HOME_PROFILES_CACHE';
const CACHE_DURATION = 24 * 60 * 60 * 1000; // 24 hours

type CachePayload = {
  data: any;
  timestamp: number;
};

const isCacheExpired = (timestamp?: number) => {
  if (!timestamp) {
    return true;
  }
  return Date.now() - timestamp > CACHE_DURATION;
};

export const homeProfilesCache = {
  async get(): Promise<any | null> {
    try {
      const cached = await AsyncStorage.getItem(HOME_PROFILES_CACHE_KEY);
      if (!cached) {
        console.log('[HomeProfilesCache] ❌ MISS - nothing stored');
        return null;
      }

      const payload: CachePayload = JSON.parse(cached);

      if (isCacheExpired(payload?.timestamp)) {
        console.log('[HomeProfilesCache] 🗑️ EXPIRED - clearing stale cache');
        await AsyncStorage.removeItem(HOME_PROFILES_CACHE_KEY);
        return null;
      }

      const ageInMinutes = Math.round((Date.now() - payload.timestamp) / 60000);
      const userCount = Array.isArray(payload?.data?.users)
        ? payload.data.users.length
        : Array.isArray(payload?.data)
          ? payload.data.length
          : 'unknown';
      console.log(
        `[HomeProfilesCache] ✅ HIT - reused ${userCount} users, age ${ageInMinutes} mins`,
      );
      console.log('[HomeProfilesCache] 📦 Returning cached payload to consumer');

      return payload?.data ?? null;
    } catch (error) {
      console.error('Error reading home profiles cache:', error);
      return null;
    }
  },

  async set(data: any) {
    try {
      if (!data) {
        console.log('[HomeProfilesCache] SKIP - no data received to persist');
        return;
      }

      const usersArray = Array.isArray(data?.users) ? data.users : Array.isArray(data) ? data : null;

      const payload: CachePayload = {
        data,
        timestamp: Date.now(),
      };

      await AsyncStorage.setItem(HOME_PROFILES_CACHE_KEY, JSON.stringify(payload));
      console.log(
        `[HomeProfilesCache] SET - cached ${Array.isArray(usersArray) ? usersArray.length : 'unknown'} users`,
      );
    } catch (error) {
      console.error('Error saving home profiles cache:', error);
    }
  },

  async clear() {
    try {
      await AsyncStorage.removeItem(HOME_PROFILES_CACHE_KEY);
      console.log('[HomeProfilesCache] 🧹 CLEARED manually');
    } catch (error) {
      console.error('Error clearing home profiles cache:', error);
    }
  },
};

export const useCachedAllMatches = () => {
  return useQuery<any>({
    queryKey: ['homeProfilesCache'],
    queryFn: async () => {
      console.log('[HomeProfilesCache] Attempting to hydrate HomeScreen from cache');
      return homeProfilesCache.get();
    },
    // Always re-run the cache read so logs fire and fresh AsyncStorage data flows through
    staleTime: 0,
    gcTime: 0,
    refetchOnMount: true,
    refetchOnReconnect: true,
    refetchOnWindowFocus: false,
  });
};
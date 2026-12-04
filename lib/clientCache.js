'use client';

import {
  DEFAULT_EVENTS,
  DEFAULT_NEWS,
  DEFAULT_INITIATIVES,
  DEFAULT_RESOURCES,
  DEFAULT_EVENT_SETTINGS
} from './defaultData';

// In-memory persistent cache across client-side SPA navigations
const memoryCache = new Map();
const activeFlights = new Map();

// Pre-seed memoryCache so every getFromCache() call synchronously returns valid content on frame 0 (0ms)
memoryCache.set('clese_events_cache', DEFAULT_EVENTS);
memoryCache.set('clese_news_cache', DEFAULT_NEWS);
memoryCache.set('clese_initiatives_cache', DEFAULT_INITIATIVES);
memoryCache.set('clese_resources_cache', DEFAULT_RESOURCES);
memoryCache.set('clese_event_settings_cache', DEFAULT_EVENT_SETTINGS);

if (Array.isArray(DEFAULT_EVENTS)) {
  for (const evt of DEFAULT_EVENTS) {
    if (evt.slug) memoryCache.set(`clese_event_${evt.slug}_cache`, evt);
    if (evt.id) memoryCache.set(`clese_event_${evt.id}_cache`, evt);
  }
}

if (Array.isArray(DEFAULT_NEWS)) {
  for (const n of DEFAULT_NEWS) {
    if (n.slug) memoryCache.set(`clese_news_${n.slug}_cache`, n);
    if (n.id) memoryCache.set(`clese_news_${n.id}_cache`, n);
  }
}

/**
 * Get cached data synchronously from storage or pre-seeded memory
 */
export function getFromCache(key) {
  if (typeof window !== 'undefined') {
    try {
      const stored = localStorage.getItem(key) || sessionStorage.getItem(key);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed) {
          memoryCache.set(key, parsed);
          return parsed;
        }
      }
    } catch (_) {
      // Ignore storage read errors
    }
  }

  if (memoryCache.has(key)) {
    return memoryCache.get(key);
  }

  return null;
}

/**
 * Save data to memory and storage
 */
export function setInCache(key, data) {
  memoryCache.set(key, data);
  if (typeof window !== 'undefined') {
    try {
      const serialized = JSON.stringify(data);
      try {
        localStorage.setItem(key, serialized);
      } catch (_) {
        sessionStorage.setItem(key, serialized);
      }
    } catch (_) {
      // Ignore storage quota errors
    }
  }
}

/**
 * Fetch with request deduplication & automatic caching & resilient fallback
 */
export async function fetchWithCache(url, cacheKey, formatter) {
  // Check if a request for this url is already in-flight
  if (activeFlights.has(url)) {
    return activeFlights.get(url);
  }

  const promise = (async () => {
    try {
      const res = await (async () => {
        const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
        const timeoutId = controller ? setTimeout(() => controller.abort(), 3500) : null;
        try {
          return await fetch(url, {
            headers: { Accept: 'application/json' },
            signal: controller ? controller.signal : undefined,
          });
        } finally {
          if (timeoutId) clearTimeout(timeoutId);
        }
      })();
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const rawData = await res.json();
      const finalData = typeof formatter === 'function' ? formatter(rawData) : rawData;
      if (cacheKey && finalData && (!Array.isArray(finalData) || finalData.length > 0)) {
        setInCache(cacheKey, finalData);
      }
      return finalData;
    } catch (err) {
      // On network failure or offline, return cached/default data rather than throwing
      const existing = cacheKey ? getFromCache(cacheKey) : null;
      if (existing) return existing;
      throw err;
    } finally {
      activeFlights.delete(url);
    }
  })();

  activeFlights.set(url, promise);
  return promise;
}

/**
 * Prefetch an API endpoint into cache in idle background time
 */
export function prefetchEndpoint(url, cacheKey, formatter) {
  if (typeof window === 'undefined') return;
  
  if (activeFlights.has(url)) return;

  const run = () => {
    fetchWithCache(url, cacheKey, formatter).catch(() => {});
  };

  if ('requestIdleCallback' in window) {
    window.requestIdleCallback(run, { timeout: 1200 });
  } else {
    setTimeout(run, 50);
  }
}

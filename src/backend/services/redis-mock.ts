/**
 * Simulates a Redis Cache layer used across the backend
 */
class RedisMock {
  private cache = new Map<string, { value: any, expiresAt: number }>();

  async set(key: string, value: any, ttlSeconds: number) {
    const expiresAt = Date.now() + (ttlSeconds * 1000);
    this.cache.set(key, { value, expiresAt });
    console.log(`[Redis] SET ${key} (TTL: ${ttlSeconds}s)`);
  }

  async get(key: string) {
    const data = this.cache.get(key);
    if (!data) return null;
    
    if (Date.now() > data.expiresAt) {
      this.cache.delete(key);
      console.log(`[Redis] GET ${key} -> Cache EXPIRED`);
      return null;
    }
    
    console.log(`[Redis] GET ${key} -> Cache HIT`);
    return data.value;
  }

  async del(key: string) {
    this.cache.delete(key);
    console.log(`[Redis] DEL ${key}`);
  }
}

export const redis = new RedisMock();

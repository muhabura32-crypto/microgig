import { createClient, RedisClientType } from 'redis';

let redisClient: RedisClientType | null = null;

export async function getRedisClient(): Promise<RedisClientType> {
  if (redisClient && redisClient.isOpen) {
    return redisClient;
  }

  redisClient = createClient({
    url: process.env.REDIS_URL || 'redis://localhost:6379',
    socket: {
      reconnectStrategy: (retries) => {
        if (retries > 10) {
          return new Error('Redis reconnection failed');
        }
        return Math.min(retries * 100, 3000);
      },
    },
  });

  redisClient.on('error', (err) => {
    console.error('Redis error:', err);
  });

  await redisClient.connect();
  return redisClient;
}

// Cache helpers
export async function cacheGet<T>(key: string): Promise<T | null> {
  try {
    const client = await getRedisClient();
    const data = await client.get(key);
    if (data) {
      return JSON.parse(data) as T;
    }
    return null;
  } catch (error) {
    console.error('Cache get error:', error);
    return null;
  }
}

export async function cacheSet(key: string, value: unknown, ttlSeconds: number = 300): Promise<void> {
  try {
    const client = await getRedisClient();
    await client.setEx(key, ttlSeconds, JSON.stringify(value));
  } catch (error) {
    console.error('Cache set error:', error);
  }
}

export async function cacheDelete(key: string): Promise<void> {
  try {
    const client = await getRedisClient();
    await client.del(key);
  } catch (error) {
    console.error('Cache delete error:', error);
  }
}

export async function cacheDeletePattern(pattern: string): Promise<void> {
  try {
    const client = await getRedisClient();
    const keys = await client.keys(pattern);
    if (keys.length > 0) {
      await client.del(keys);
    }
  } catch (error) {
    console.error('Cache delete pattern error:', error);
  }
}

// Session management
export async function setSession(sessionId: string, data: unknown, ttlSeconds: number = 3600): Promise<void> {
  await cacheSet(`session:${sessionId}`, data, ttlSeconds);
}

export async function getSession<T>(sessionId: string): Promise<T | null> {
  return cacheGet<T>(sessionId);
}

export async function deleteSession(sessionId: string): Promise<void> {
  await cacheDelete(`session:${sessionId}`);
}

// Task caching
export async function cacheTasks(provider: string, country: string, tasks: unknown[]): Promise<void> {
  const key = `tasks:${provider}:${country}`;
  await cacheSet(key, tasks, 300); // 5 minutes
}

export async function getCachedTasks<T>(provider: string, country: string): Promise<T | null> {
  const key = `tasks:${provider}:${country}`;
  return cacheGet<T>(key);
}

// Rate limiting
export async function checkRateLimit(key: string, limit: number, windowSeconds: number): Promise<boolean> {
  try {
    const client = await getRedisClient();
    const current = await client.incr(key);
    
    if (current === 1) {
      await client.expire(key, windowSeconds);
    }
    
    return current <= limit;
  } catch (error) {
    console.error('Rate limit check error:', error);
    return true; // Allow on error
  }
}

// User session
export async function setUserOnline(userId: string): Promise<void> {
  try {
    const client = await getRedisClient();
    await client.sAdd('online_users', userId);
    await client.expire('online_users', 60);
  } catch (error) {
    console.error('Set user online error:', error);
  }
}

export async function getOnlineUsersCount(): Promise<number> {
  try {
    const client = await getRedisClient();
    return await client.sCard('online_users');
  } catch (error) {
    console.error('Get online users error:', error);
    return 0;
  }
}

// Pub/Sub for real-time updates
export async function publishEvent(channel: string, event: unknown): Promise<void> {
  try {
    const client = await getRedisClient();
    await client.publish(channel, JSON.stringify(event));
  } catch (error) {
    console.error('Publish event error:', error);
  }
}

export async function subscribeToChannel(
  channel: string,
  callback: (message: string) => void
): Promise<void> {
  const client = await getRedisClient();
  const subscriber = client.duplicate();
  await subscriber.connect();
  
  await subscriber.subscribe(channel, (message) => {
    callback(message);
  });
}

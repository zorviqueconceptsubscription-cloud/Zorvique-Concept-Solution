import mongoose from 'mongoose';

/**
 * Cached MongoDB connection. Reused across hot reloads in development and
 * across invocations of a warm serverless function in production.
 * Server-only: never import this from a client component.
 */
const cached = globalThis.__mongoose ?? (globalThis.__mongoose = { conn: null, promise: null });

export async function connectToDatabase() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error('MONGODB_URI is not configured');

  if (cached.conn) return cached.conn;

  cached.promise ??= mongoose
    .connect(uri, {
      bufferCommands: false,
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 8000,
    })
    .catch((err) => {
      cached.promise = null; // allow a retry on the next request
      throw err;
    });

  cached.conn = await cached.promise;
  return cached.conn;
}

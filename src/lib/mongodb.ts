import mongoose from 'mongoose';

const DB_NAME = 'operate-services';

interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

declare global {
  var __operateServicesMongoose: MongooseCache | undefined;
}

const cached: MongooseCache = global.__operateServicesMongoose ?? {
  conn: null,
  promise: null,
};

global.__operateServicesMongoose = cached;

/**
 * Connects cleanly to MongoDB using the `operate-services` database
 * (explicitly overrides URI default so records never land in `test`).
 */
export async function connectOperateServicesDB(): Promise<typeof mongoose | null> {
  const uri = process.env.MONGO_URI || process.env.MONGODB_URI;
  if (!uri) return null;

  if (cached.conn && mongoose.connection.readyState === 1) {
    return cached.conn;
  }

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(uri, {
        dbName: DB_NAME,
        bufferCommands: false,
        serverSelectionTimeoutMS: 5000,
      })
      .then((m) => m);
  }

  try {
    cached.conn = await cached.promise;
    return cached.conn;
  } catch (err) {
    cached.promise = null;
    console.error('[OperateServices DB] Connection failed:', (err as Error)?.message || err);
    return null;
  }
}

export const OPERATE_SERVICES_DB_NAME = DB_NAME;

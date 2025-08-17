import mongoose from 'mongoose';

const cached = global.mongoose || { conn: null, promise: null };

async function connectDB() {
  if (cached.conn) return cached.conn;

  if (!cached.promise) {
    if (mongoose.connection.readyState === 1) {
      cached.conn = mongoose;
      return cached.conn;
    }

    mongoose.set('strictQuery', false);
    cached.promise = mongoose.connect(process.env.NEXT_PUBLIC_MONGODB_URL as string, {
      bufferCommands: false,
      serverSelectionTimeoutMS: 30000,
      socketTimeoutMS: 45000,
      connectTimeoutMS: 30000,
      maxPoolSize: 10,
      minPoolSize: 5,
    });
  }

  cached.conn = await cached.promise;
  return cached.conn;
}

async function disconnectDB() {
  if (cached.conn) {
    await mongoose.disconnect();
    cached.conn = null;
    cached.promise = null;
  }
}

export const db = { connect: connectDB, disconnect: disconnectDB };

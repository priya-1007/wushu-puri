import mongoose from 'mongoose';

export async function connectDB(uri) {
  if (!uri) {
    throw new Error('MONGODB_URI is missing. Check server/.env');
  }
  // Collapse accidental double slashes in connection paths (e.g. ".net//db") without touching protocol "://".
  const normalizedUri = uri.trim().replace(/([^:])\/\/+/g, '$1/');
  await mongoose.connect(normalizedUri);
  console.log(`Database connected: ${mongoose.connection.name}`);
}

const mongoose = require('mongoose');

const maskURI = (uri) => {
  try {
    // Safely hide password in standard and +srv MongoDB connection strings
    return uri.replace(/:([^@]+)@/, ':******@');
  } catch (e) {
    return 'Hidden URI';
  }
};

const connectDB = async () => {
  // Use ONLY process.env.MONGO_URI from backend/.env (No fallbacks allowed)
  const uri = process.env.MONGO_URI;

  if (!uri) {
    console.error('\n❌ ===================================================================');
    console.error('❌ CONFIGURATION ERROR: MONGO_URI is not defined in your backend/.env!');
    console.error('❌ ===================================================================\n');
    process.exit(1);
  }

  // Print the active MongoDB URI safely in the console without showing password
  console.log(`Connecting to MongoDB URI: ${maskURI(uri)}`);

  try {
    const conn = await mongoose.connect(uri, {
      tls: true,
      tlsAllowInvalidCertificates: true, // Bypasses local SSL certificate interceptors (e.g. anti-virus, firewalls)
      serverSelectionTimeoutMS: 30000 // Prevents premature timeouts
    });
    console.log(`MongoDB Connected successfully: ${conn.connection.host}`);
  } catch (error) {
    console.error('\n❌ ===================================================================');
    console.error('❌ MONGODB CONNECTION FAILED!');
    console.error(`❌ Details: ${error.message}`);
    console.error('❌ ===================================================================\n');
    process.exit(1);
  }
};

module.exports = connectDB;

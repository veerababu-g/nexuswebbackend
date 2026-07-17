// Run once: npm run seed:admin
// Creates (or updates the password of) the single admin account, using
// ADMIN_EMAIL / ADMIN_PASSWORD from your .env file. This is the only
// account that will ever be able to log into /admin.
require('dotenv').config();
const mongoose = require('mongoose');
const Admin = require('../models/Admin');
const dns = require('dns')

dns.setServers(['8.8.8.8', '1.1.1.1']);

async function run() {
  const { MONGO_URI, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

  if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
    console.error('Set ADMIN_EMAIL and ADMIN_PASSWORD in your .env file first.');
    process.exit(1);
  }

  await mongoose.connect(MONGO_URI);

  const passwordHash = await Admin.hashPassword(ADMIN_PASSWORD);
  const email = ADMIN_EMAIL.toLowerCase().trim();

  await Admin.findOneAndUpdate(
    { email },
    { email, passwordHash },
    { upsert: true, new: true }
  );

  console.log(`Admin account ready: ${email}`);
  console.log('You can now log in at /admin with this email and the password from .env');
  await mongoose.disconnect();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});

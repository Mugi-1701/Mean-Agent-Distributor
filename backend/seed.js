// Seed utility: creates an admin user if none exists
require('dotenv').config();
const bcrypt = require('bcryptjs');
const connectDB = require('./config/db');
const User = require('./models/User');

const ADMIN_EMAIL = process.env.SEED_ADMIN_EMAIL || 'admin@test.com';
const ADMIN_PASS = process.env.SEED_ADMIN_PASS || '123456';

const seedAdmin = async () => {
  await connectDB();

  try {
    const existing = await User.findOne({ email: ADMIN_EMAIL.toLowerCase().trim() });
    if (existing) {
      console.log('Admin user already exists:', ADMIN_EMAIL);
      return;
    }

    const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash(ADMIN_PASS, salt);

    const user = new User({ email: ADMIN_EMAIL.toLowerCase().trim(), password: hashed });
    await user.save();
    console.log('Seeded admin user:', ADMIN_EMAIL);
  } catch (err) {
    console.error('Seeding error', err);
  }
};

if (require.main === module) {
  seedAdmin().then(() => process.exit(0));
}

module.exports = seedAdmin;

require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');

const seedAdmin = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  const adminEmail = 'admin@portfolio.com';
  const exists = await User.findOne({ email: adminEmail });

  if (!exists) {
    const hashedPassword = await bcrypt.hash('Admin123!', 10);
    await User.create({
      name: 'Portfolio Admin',
      email: adminEmail,
      password: hashedPassword,
      role: 'admin'
    });
    console.log('Admin created -> Email: admin@portfolio.com | Pass: Admin123!');
  } else {
    console.log('Admin account already exists.');
  }
  mongoose.disconnect();
};

seedAdmin();

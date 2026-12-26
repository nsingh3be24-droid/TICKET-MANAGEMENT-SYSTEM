// Run this script with: npm run seed
// It clears existing data and inserts sample users + tickets so you can
// explore the app immediately without registering accounts manually.

require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const User = require('../models/User');
const Ticket = require('../models/Ticket');
const Comment = require('../models/Comment');

const seed = async () => {
  await connectDB();

  console.log('Clearing existing data...');
  await User.deleteMany();
  await Ticket.deleteMany();
  await Comment.deleteMany();

  console.log('Creating sample users...');
  // Passwords are hashed automatically by the User model's pre-save hook
  const admin = await User.create({
    name: 'Alice Admin',
    email: 'admin@example.com',
    password: 'password123',
    role: 'admin',
  });

  const agent1 = await User.create({
    name: 'Bob Agent',
    email: 'agent1@example.com',
    password: 'password123',
    role: 'agent',
  });

  const agent2 = await User.create({
    name: 'Carla Agent',
    email: 'agent2@example.com',
    password: 'password123',
    role: 'agent',
  });

  const customer1 = await User.create({
    name: 'Dave Customer',
    email: 'customer1@example.com',
    password: 'password123',
    role: 'customer',
  });

  const customer2 = await User.create({
    name: 'Eva Customer',
    email: 'customer2@example.com',
    password: 'password123',
    role: 'customer',
  });

  console.log('Creating sample tickets...');
  const ticket1 = await Ticket.create({
    title: 'Cannot log into my account',
    description: 'I keep getting an "invalid password" error even after resetting it.',
    category: 'Account',
    priority: 'High',
    status: 'In Progress',
    customer: customer1._id,
    assignedAgent: agent1._id,
  });

  const ticket2 = await Ticket.create({
    title: 'Billing charged twice this month',
    description: 'My card was charged twice for the September subscription.',
    category: 'Billing',
    priority: 'Urgent',
    status: 'Open',
    customer: customer1._id,
    assignedAgent: null,
  });

  const ticket3 = await Ticket.create({
    title: 'App crashes on upload',
    description: 'The app crashes every time I try to upload a file larger than 10MB.',
    category: 'Technical',
    priority: 'Medium',
    status: 'Resolved',
    customer: customer2._id,
    assignedAgent: agent2._id,
  });

  const ticket4 = await Ticket.create({
    title: 'Feature request: dark mode',
    description: 'It would be great to have a dark mode option in settings.',
    category: 'General',
    priority: 'Low',
    status: 'Closed',
    customer: customer2._id,
    assignedAgent: agent1._id,
  });

  console.log('Creating sample comments...');
  await Comment.create({
    ticket: ticket1._id,
    author: agent1._id,
    message: 'Hi Dave, could you tell me which browser you are using?',
  });
  await Comment.create({
    ticket: ticket1._id,
    author: customer1._id,
    message: 'I am using Google Chrome on Windows 11.',
  });
  await Comment.create({
    ticket: ticket3._id,
    author: agent2._id,
    message: 'This has been fixed in the latest update. Please try again.',
  });

  console.log('\nSample data inserted successfully!\n');
  console.log('You can log in with any of these accounts (password: password123):');
  console.log(' Admin:    admin@example.com');
  console.log(' Agent 1:  agent1@example.com');
  console.log(' Agent 2:  agent2@example.com');
  console.log(' Customer1:customer1@example.com');
  console.log(' Customer2:customer2@example.com');

  mongoose.connection.close();
  process.exit(0);
};

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});

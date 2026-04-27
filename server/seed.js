const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Item = require('./models/Item');

dotenv.config();

const seedItems = [
  {
    title: 'Modern React Patterns',
    description: 'Learn the latest patterns in React 18+ including Server Components.',
    category: 'Technology',
    imageUrl: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=800',
    userId: 'admin_user',
  },
  {
    title: 'Minimalist Desk Setup',
    description: 'How to build the perfect minimalist desk for productivity.',
    category: 'Lifestyle',
    imageUrl: 'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?q=80&w=800',
    userId: 'admin_user',
  },
  {
    title: 'Mastering TypeScript',
    description: 'Deep dive into advanced TypeScript types and utility functions.',
    category: 'Technology',
    imageUrl: 'https://images.unsplash.com/photo-1555099962-4199c345e5dd?q=80&w=800',
    userId: 'admin_user',
  },
  {
    title: 'UI/UX Best Practices 2024',
    description: 'What makes a great user interface in the modern web era.',
    category: 'Design',
    imageUrl: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=800',
    userId: 'admin_user',
  },
  {
    title: 'Healthy Morning Routines',
    description: 'Start your day right with these 5 simple habits.',
    category: 'Health',
    imageUrl: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=800',
    userId: 'admin_user',
  },
  {
    title: 'The Future of AI',
    description: 'Exploring how artificial intelligence is shaping our world.',
    category: 'Technology',
    imageUrl: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=800',
    userId: 'admin_user',
  }
];

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/zenblog')
  .then(async () => {
    console.log('Connected to DB...');
    await Item.deleteMany({});
    console.log('Cleared existing items...');
    await Item.insertMany(seedItems);
    console.log('Seed data inserted!');
    mongoose.connection.close();
  })
  .catch(err => {
    console.error('Error seeding data:', err);
    process.exit(1);
  });

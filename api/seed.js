import dotenv from 'dotenv';
import mongoose from 'mongoose';
import Drill from './models/drill.model.js';

dotenv.config();

async function run() {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    console.log('Clearing existing drills...');
    await Drill.deleteMany({});
    console.log('Cleared existing drills');

    console.log('Inserting new drills...');
    await Drill.insertMany([
      {
        title: 'JavaScript Basics',
        difficulty: 'easy',
        tags: ['javascript', 'basics'],
        questions: [
          { id: 'q1', prompt: 'What is a closure?', keywords: ['closure','scope','lexical'] },
          { id: 'q2', prompt: 'Explain event loop.', keywords: ['event','loop','queue'] },
          { id: 'q3', prompt: 'var vs let?', keywords: ['var','let','hoist'] },
          { id: 'q4', prompt: 'Promise states?', keywords: ['pending','fulfilled','rejected'] },
          { id: 'q5', prompt: 'Arrow functions?', keywords: ['arrow','this','lexical'] }
        ]
      },
      {
        title: 'Node & API',
        difficulty: 'medium',
        tags: ['node','express'],
        questions: [
          { id: 'q1', prompt: 'What is middleware?', keywords: ['middleware','next'] },
          { id: 'q2', prompt: 'Error handling?', keywords: ['error','handler'] },
          { id: 'q3', prompt: 'Security basics?', keywords: ['helmet','cors','rate'] },
          { id: 'q4', prompt: 'JWT vs session?', keywords: ['jwt','session'] },
          { id: 'q5', prompt: 'Mongo indexes?', keywords: ['index','compound'] }
        ]
      },
      {
        title: 'React Fundamentals',
        difficulty: 'medium',
        tags: ['react', 'frontend'],
        questions: [
          { id: 'q1', prompt: 'What are hooks?', keywords: ['hooks', 'useState', 'useEffect'] },
          { id: 'q2', prompt: 'Explain virtual DOM.', keywords: ['virtual', 'dom', 'diffing'] },
          { id: 'q3', prompt: 'Props vs State?', keywords: ['props', 'state', 'immutable'] },
          { id: 'q4', prompt: 'Component lifecycle?', keywords: ['mount', 'update', 'unmount'] },
          { id: 'q5', prompt: 'Context API?', keywords: ['context', 'provider', 'consumer'] }
        ]
      },
      {
        title: 'Data Structures',
        difficulty: 'hard',
        tags: ['algorithms', 'data-structures'],
        questions: [
          { id: 'q1', prompt: 'Implement a stack.', keywords: ['stack', 'LIFO', 'push', 'pop'] },
          { id: 'q2', prompt: 'Binary search tree?', keywords: ['BST', 'left', 'right', 'root'] },
          { id: 'q3', prompt: 'Hash table collision?', keywords: ['hash', 'collision', 'chaining'] },
          { id: 'q4', prompt: 'Graph traversal?', keywords: ['BFS', 'DFS', 'queue', 'stack'] },
          { id: 'q5', prompt: 'Sorting algorithms?', keywords: ['quicksort', 'mergesort', 'O(nlogn)'] }
        ]
      }
    ]);

    console.log('✅ Successfully seeded drills!');
    console.log('Total drills created:', (await Drill.countDocuments()));
    
    // Show what was created
    const drills = await Drill.find({});
    drills.forEach(drill => {
      console.log(`- ${drill.title} (${drill.difficulty}): ${drill.questions.length} questions`);
    });

  } catch (error) {
    console.error('❌ Error seeding data:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
    process.exit(0);
  }
}

run();

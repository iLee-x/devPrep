require('dotenv').config();
const mongoose = require('mongoose');
const Category = require('./models/Category');
const Question = require('./models/Question');

const CATEGORIES = [
  { name: 'React.js', description: 'React fundamentals, hooks, rendering, state management', color: '#61DAFB', icon: '⚛️' },
  { name: 'JVM', description: 'JVM internals, GC, class loading, bytecode', color: '#FF6B35', icon: '☕' },
  { name: 'Java Core', description: 'Java fundamentals, OOP, collections, generics', color: '#F89820', icon: '☕' },
  { name: 'Java Concurrency', description: 'Threads, locks, executor framework, concurrent collections', color: '#E34F26', icon: '🧵' },
  { name: 'Spring', description: 'Spring Boot, IoC, AOP, Spring Data', color: '#6DB33F', icon: '🌱' },
  { name: 'System Design', description: 'Scalability, distributed systems, architecture patterns', color: '#8b5cf6', icon: '🏗️' },
];

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('Connected to MongoDB');

  await Category.deleteMany({});
  await Question.deleteMany({});

  const cats = await Category.insertMany(CATEGORIES);
  const catMap = Object.fromEntries(cats.map((c) => [c.name, c._id]));

  const QUESTIONS = [
    {
      title: 'What is the Virtual DOM and how does React use it?',
      answer: 'The Virtual DOM is an in-memory representation of the real DOM. React maintains a virtual DOM tree and when state/props change, it creates a new virtual tree, diffs it against the previous one (reconciliation), and only applies the minimal set of changes to the real DOM. This batching reduces expensive DOM operations.',
      category: catMap['React.js'],
      difficulty: 'easy',
      tags: ['virtual-dom', 'reconciliation', 'rendering'],
    },
    {
      title: 'What is the difference between useEffect and useLayoutEffect?',
      answer: 'useEffect runs asynchronously after the browser has painted the screen. useLayoutEffect runs synchronously after all DOM mutations but before the browser paints. Use useLayoutEffect when you need to read/measure DOM properties and apply changes to avoid visual flicker. Prefer useEffect for most side effects.',
      category: catMap['React.js'],
      difficulty: 'medium',
      tags: ['hooks', 'useEffect', 'lifecycle'],
    },
    {
      title: 'What is the difference between HashMap and ConcurrentHashMap?',
      answer: 'HashMap is not thread-safe; concurrent reads/writes cause race conditions. ConcurrentHashMap is thread-safe without locking the entire map. In Java 8+, ConcurrentHashMap uses a CAS (Compare-And-Swap) approach with synchronized blocks per bucket, allowing full concurrent reads and partial concurrent writes for high throughput.',
      category: catMap['Java Concurrency'],
      difficulty: 'medium',
      tags: ['thread-safety', 'collections', 'CAS'],
    },
    {
      title: 'Explain the JVM memory model (Heap vs Stack)',
      answer: 'Stack: stores method call frames, local variables, and references. Each thread has its own stack. Heap: stores all objects and class instances, shared across threads. The heap is divided into Young Generation (Eden + Survivor spaces) and Old Generation. The Metaspace (Java 8+) stores class metadata outside the heap.',
      category: catMap['JVM'],
      difficulty: 'medium',
      tags: ['memory', 'heap', 'stack', 'GC'],
    },
  ];

  await Question.insertMany(QUESTIONS);

  console.log(`Seeded ${cats.length} categories and ${QUESTIONS.length} questions`);
  await mongoose.disconnect();
}

seed().catch((err) => { console.error(err); process.exit(1); });

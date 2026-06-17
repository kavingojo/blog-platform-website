// Simulated database layer using localStorage
// In production, replace with MySQL/PostgreSQL/MongoDB API calls

export interface User {
  id: string;
  name: string;
  email: string;
  password: string; // Plain-text for demo only — hash in production
  role: 'admin' | 'user';
  avatar: string;
  bio: string;
  createdAt: string;
}

export interface Post {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  authorId: string;
  authorName: string;
  category: string;
  tags: string[];
  coverImage: string;
  likes: number;
  createdAt: string;
  updatedAt: string;
}

export interface Comment {
  id: string;
  postId: string;
  userId: string;
  userName: string;
  content: string;
  createdAt: string;
}

const DB_PREFIX = 'inkwell_';

function getItem<T>(key: string, fallback: T): T {
  try {
    const data = localStorage.getItem(DB_PREFIX + key);
    return data ? JSON.parse(data) : fallback;
  } catch {
    return fallback;
  }
}

function setItem<T>(key: string, value: T): void {
  localStorage.setItem(DB_PREFIX + key, JSON.stringify(value));
}

// ── Seed Users ──────────────────────────────────
const seedUsers: User[] = [
  {
    id: 'user-admin-1',
    name: 'Elena Torres',
    email: 'admin@inkwell.com',
    password: 'admin123',
    role: 'admin',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
    bio: 'Editor-in-chief at Inkwell. Lover of storytelling and well-brewed coffee.',
    createdAt: '2025-01-01T00:00:00Z',
  },
  {
    id: 'user-writer-1',
    name: 'Marcus Chen',
    email: 'marcus@email.com',
    password: 'user123',
    role: 'user',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
    bio: 'Software engineer by day, writer by night. Exploring tech, philosophy, and life.',
    createdAt: '2025-02-01T00:00:00Z',
  },
  {
    id: 'user-writer-2',
    name: 'Sofia Rivera',
    email: 'sofia@email.com',
    password: 'user123',
    role: 'user',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80',
    bio: 'Travel photographer & storyteller. Chasing sunsets and meaningful conversations.',
    createdAt: '2025-03-01T00:00:00Z',
  },
];

// ── Seed Posts ──────────────────────────────────
const seedPosts: Post[] = [
  {
    id: 'post-1',
    title: 'The Art of Writing Clean Code',
    content: `## Why Clean Code Matters\n\nWriting clean code isn't just about aesthetics — it's about maintainability, collaboration, and reducing cognitive load. When your code reads like well-written prose, other developers (including your future self) can understand and modify it with confidence.\n\n### Key Principles\n\n1. **Meaningful Names** — Variables, functions, and classes should reveal their intent. A name like \`getUserPosts()\` tells you exactly what it does without reading the implementation.\n\n2. **Small Functions** — Each function should do one thing and do it well. If you find yourself writing a function that spans more than 20 lines, consider breaking it down.\n\n3. **Avoid Clever Code** — Clever code is rarely maintainable. Write code that is obvious and straightforward. The best code reads like a story.\n\n### Practical Tips\n\n- Use consistent formatting and indentation\n- Write tests before refactoring\n- Delete commented-out code — version control remembers it for you\n- Review your own code before submitting for peer review\n\n> "Any fool can write code that a computer can understand. Good programmers write code that humans can understand." — Martin Fowler\n\nClean code is a practice, not a destination. Every day is an opportunity to write better code than yesterday.`,
    excerpt: 'Clean code is about maintainability and collaboration. Learn the key principles that make your code readable and maintainable for your team.',
    authorId: 'user-writer-1',
    authorName: 'Marcus Chen',
    category: 'Technology',
    tags: ['programming', 'clean-code', 'software-engineering', 'best-practices'],
    coverImage: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80',
    likes: 142,
    createdAt: '2025-06-10T09:00:00Z',
    updatedAt: '2025-06-10T09:00:00Z',
  },
  {
    id: 'post-2',
    title: 'A Photographer\'s Guide to Kyoto',
    content: `## Capturing the Soul of Kyoto\n\nKyoto is a city that exists between two worlds — the ancient and the modern. As a photographer, it offers an endless canvas of golden temples, bamboo groves, and quiet alleyways where tradition breathes.\n\n### Best Spots for Photography\n\n**Fushimi Inari Shrine (Early Morning)**\nThe iconic vermillion torii gates are stunning at sunrise, when soft light filters through the wooden arches and crowds are thin. Bring a wide-angle lens to capture the scale.\n\n**Arashiyama Bamboo Grove**\nVisit right after dawn. The vertical lines of bamboo create natural leading lines that draw the eye upward. I recommend a 50mm prime for beautiful compression.\n\n**Gion District at Dusk**\nThis is where you'll capture the essence of old Kyoto. Wooden machiya townhouses, paper lanterns flickering on, and if you're lucky — a geiko hurrying to an evening appointment.\n\n### Tips for Travel Photographers\n\n- Respect private property and temple photography rules\n- Bring a lightweight tripod for low-light temple interiors\n- Learn a few Japanese phrases — locals appreciate the effort\n- Shoot in RAW — Kyoto's dynamic range between shadows and sunlight is extreme\n\nKyoto taught me to slow down and observe. The best photographs aren't taken — they're waited for.`,
    excerpt: 'Discover Kyoto through a photographer\'s lens — from the iconic torii gates of Fushimi Inari to the lantern-lit streets of Gion at dusk.',
    authorId: 'user-writer-2',
    authorName: 'Sofia Rivera',
    category: 'Travel',
    tags: ['photography', 'japan', 'kyoto', 'travel-guide', 'culture'],
    coverImage: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&q=80',
    likes: 237,
    createdAt: '2025-06-08T14:00:00Z',
    updatedAt: '2025-06-09T10:00:00Z',
  },
  {
    id: 'post-3',
    title: 'Building Resilient Microservices',
    content: `## The Microservices Journey\n\nMicroservices promise scalability and team autonomy, but they come with their own set of challenges. After three years of running microservices in production, here's what I've learned.\n\n### The Circuit Breaker Pattern\n\nWhen one service fails, it shouldn't bring down the entire system. Implement circuit breakers to detect failures and prevent cascading errors. After a threshold of failures, the circuit trips and subsequent calls fail fast instead of waiting for timeouts.\n\n### Observability Is Non-Negotiable\n\nDistributed tracing, centralized logging, and metrics dashboards aren't optional. Tools like OpenTelemetry, Grafana, and the ELK stack give you visibility into request flows across service boundaries.\n\n### Data Ownership\n\nEach microservice should own its data. Shared databases create tight coupling that defeats the purpose. Use event-driven communication (Kafka, RabbitMQ) to keep services synchronized without direct database access.\n\n### Deployment Strategy\n\n- **Blue-green deployments** for zero-downtime releases\n- **Canary releases** to test new versions with a subset of traffic\n- **Feature flags** to decouple deployment from release\n\nMicroservices are an organizational pattern as much as a technical one. Conway's Law is real — your architecture will mirror your team structure.`,
    excerpt: 'Lessons learned from running microservices in production: circuit breakers, observability, data ownership, and deployment strategies that work.',
    authorId: 'user-writer-1',
    authorName: 'Marcus Chen',
    category: 'Technology',
    tags: ['microservices', 'architecture', 'devops', 'backend'],
    coverImage: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80',
    likes: 98,
    createdAt: '2025-06-05T11:00:00Z',
    updatedAt: '2025-06-05T11:00:00Z',
  },
  {
    id: 'post-4',
    title: 'The Philosophy of Slow Living',
    content: `## Embracing the Unhurried Life\n\nIn a world that glorifies busyness, choosing to slow down feels almost revolutionary. But slow living isn't about doing less — it's about doing things with intention and presence.\n\n### What Slow Living Actually Means\n\nSlow living is a mindset shift. It's choosing to savor your morning coffee instead of gulping it on the commute. It's cooking a meal from scratch because the process itself is nourishing. It's walking instead of driving, reading instead of scrolling.\n\n### Practical Ways to Start\n\n1. **Morning Ritual** — Wake up 30 minutes earlier. No phone. Just you, a warm drink, and silence.\n2. **Single-Tasking** — Do one thing at a time with your full attention. Multitasking is a myth.\n3. **Digital Sabbatical** — One day a week without screens. Your brain will thank you.\n4. **Nature Connection** — Spend time outdoors daily. Even 15 minutes changes your perspective.\n\n### The Resistance You'll Face\n\nThe hardest part isn't changing habits — it's dealing with the discomfort of stillness. We're so accustomed to constant stimulation that quiet feels wrong at first. Sit with it. That discomfort is growth.\n\nSlow living isn't about escaping modern life. It's about engaging with it on your own terms.`,
    excerpt: 'In a culture obsessed with productivity, slow living offers a radical alternative — doing less with more intention and presence.',
    authorId: 'user-writer-2',
    authorName: 'Sofia Rivera',
    category: 'Lifestyle',
    tags: ['slow-living', 'mindfulness', 'wellness', 'philosophy'],
    coverImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80',
    likes: 315,
    createdAt: '2025-06-01T08:00:00Z',
    updatedAt: '2025-06-01T08:00:00Z',
  },
  {
    id: 'post-5',
    title: 'Understanding TypeScript Generics',
    content: `## Generics: The Power of Type Variables\n\nTypeScript generics unlock a new level of type safety and code reuse. Once you understand them, you'll wonder how you ever lived without them.\n\n### The Basics\n\nA generic is a type variable — a placeholder for a type that gets determined when the function or class is used. Think of it like a function parameter, but for types:\n\n\`\`\`typescript\nfunction identity<T>(value: T): T {\n  return value;\n}\n\nconst str = identity<string>("hello"); // type is string\nconst num = identity<number>(42);       // type is number\n\`\`\`\n\n### Generic Constraints\n\nSometimes you need to restrict what types a generic can accept. Use \`extends\` to add constraints:\n\n\`\`\`typescript\nfunction getLength<T extends { length: number }>(item: T): number {\n  return item.length;\n}\n\ngetLength("hello");  // ✅ works\ngetLength([1, 2, 3]); // ✅ works\ngetLength(42);        // ❌ error — number has no length\n\`\`\`\n\n### Real-World Patterns\n\n- **Generic Repository Pattern** — Abstract database operations for any entity\n- **Builder Pattern** — Chain methods with proper type inference\n- **Utility Types** — \`Partial<T>\`, \`Pick<T, K>\`, \`Record<K, V>\` are all built with generics\n\nGenerics make your code flexible without sacrificing type safety. Start with simple use cases and gradually build up to more complex patterns.`,
    excerpt: 'Master TypeScript generics — from basic type variables to real-world patterns like generic repositories and utility types.',
    authorId: 'user-writer-1',
    authorName: 'Marcus Chen',
    category: 'Technology',
    tags: ['typescript', 'generics', 'programming', 'web-development'],
    coverImage: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&q=80',
    likes: 187,
    createdAt: '2025-05-28T13:00:00Z',
    updatedAt: '2025-05-29T09:00:00Z',
  },
  {
    id: 'post-6',
    title: 'Finding Home in Foreign Lands',
    content: `## The Expat Experience\n\nHome isn't always a place on a map. Sometimes it's a feeling you carry with you across continents. After living in five countries over eight years, I've learned that belonging is something you build, not something you find.\n\n### The First Three Months Are the Hardest\n\nCulture shock hits in waves. The first week is a honeymoon — everything is novel and exciting. Then reality sets in. You can't read the grocery labels. You don't know how to navigate the bus system. You miss your friends' casual banter.\n\nThis phase is normal. Don't fight it — lean into the discomfort.\n\n### Building Community from Scratch\n\n- Join local hobby groups (running clubs, book clubs, language exchanges)\n- Say yes to every invitation for the first two months\n- Learn the language — even broken attempts open doors\n- Create routines that anchor your day\n\n### What I've Learned\n\nThe longer you travel, the more you realize people are fundamentally the same everywhere. We all want to be seen, heard, and understood. The accents and customs differ, but the human heart doesn't.\n\nHome is where you build connections. It's the café where the barista knows your order. It's the neighbor who waters your plants when you're away. It's choosing to belong, again and again.`,
    excerpt: 'After living in five countries across eight years, here\'s what I\'ve learned about building belonging, navigating culture shock, and finding home.',
    authorId: 'user-writer-2',
    authorName: 'Sofia Rivera',
    category: 'Travel',
    tags: ['expat-life', 'culture', 'belonging', 'personal-growth'],
    coverImage: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&q=80',
    likes: 421,
    createdAt: '2025-05-20T07:00:00Z',
    updatedAt: '2025-05-20T07:00:00Z',
  },
];

// ── Seed Comments ───────────────────────────────
const seedComments: Comment[] = [
  {
    id: 'comment-1',
    postId: 'post-1',
    userId: 'user-admin-1',
    userName: 'Elena Torres',
    content: 'Great article, Marcus! The Martin Fowler quote really drives the point home. I\'d add that clean code also means empathetic code — thinking about the next developer who will read it.',
    createdAt: '2025-06-10T12:00:00Z',
  },
  {
    id: 'comment-2',
    postId: 'post-1',
    userId: 'user-writer-2',
    userName: 'Sofia Rivera',
    content: 'As someone who is learning to code, this is incredibly helpful. The principle of small functions especially resonates — my early code was a mess of giant functions!',
    createdAt: '2025-06-10T14:30:00Z',
  },
  {
    id: 'comment-3',
    postId: 'post-4',
    userId: 'user-writer-1',
    userName: 'Marcus Chen',
    content: 'This really hit home. I started implementing a morning ritual without screens and the difference in my focus throughout the day is remarkable. Thank you for articulating this so beautifully.',
    createdAt: '2025-06-02T10:00:00Z',
  },
  {
    id: 'comment-4',
    postId: 'post-6',
    userId: 'user-admin-1',
    userName: 'Elena Torres',
    content: '"Home is where you build connections." This is beautifully put, Sofia. Your writing always makes me want to pack a bag and explore. Have you considered writing a book?',
    createdAt: '2025-05-22T16:00:00Z',
  },
  {
    id: 'comment-5',
    postId: 'post-6',
    userId: 'user-writer-1',
    userName: 'Marcus Chen',
    content: 'The advice about saying yes to every invitation in the first two months is golden. I did this when I moved to Berlin and it completely shaped my experience there.',
    createdAt: '2025-05-23T09:00:00Z',
  },
  {
    id: 'comment-6',
    postId: 'post-2',
    userId: 'user-admin-1',
    userName: 'Elena Torres',
    content: 'Kyoto is magical! I visited Fushimi Inari at sunrise as you suggested and it was one of the most peaceful experiences of my life. Your photography tips are spot on.',
    createdAt: '2025-06-09T08:00:00Z',
  },
];

// ── Database Initialization ─────────────────────
export function initDatabase(): void {
  if (!localStorage.getItem(DB_PREFIX + 'initialized')) {
    setItem('users', seedUsers);
    setItem('posts', seedPosts);
    setItem('comments', seedComments);
    setItem('initialized', true);
  }
}

// ── CRUD Operations ─────────────────────────────
export const db = {
  // ── Users ──
  getUsers: (): User[] => getItem<User[]>('users', []),
  saveUsers: (users: User[]): void => setItem('users', users),
  getUserByEmail: (email: string): User | undefined =>
    getItem<User[]>('users', []).find((u) => u.email === email),
  getUserById: (id: string): User | undefined =>
    getItem<User[]>('users', []).find((u) => u.id === id),

  // ── Posts ──
  getPosts: (): Post[] => getItem<Post[]>('posts', []),
  savePosts: (posts: Post[]): void => setItem('posts', posts),
  getPostById: (id: string): Post | undefined =>
    getItem<Post[]>('posts', []).find((p) => p.id === id),
  getPostsByAuthor: (authorId: string): Post[] =>
    getItem<Post[]>('posts', []).filter((p) => p.authorId === authorId),

  // ── Comments ──
  getComments: (): Comment[] => getItem<Comment[]>('comments', []),
  saveComments: (comments: Comment[]): void => setItem('comments', comments),
  getCommentsByPost: (postId: string): Comment[] =>
    getItem<Comment[]>('comments', []).filter((c) => c.postId === postId),
  getCommentsByUser: (userId: string): Comment[] =>
    getItem<Comment[]>('comments', []).filter((c) => c.userId === userId),

  // ── Likes ── (simple array of postIds keyed by userId)
  getLikes: (): Record<string, string[]> => getItem<Record<string, string[]>>('likes', {}),
  saveLikes: (likes: Record<string, string[]>): void => setItem('likes', likes),
  toggleLike: (userId: string, postId: string): boolean => {
    const allLikes = db.getLikes();
    const userLikes = allLikes[userId] || [];
    const idx = userLikes.indexOf(postId);
    if (idx >= 0) {
      userLikes.splice(idx, 1);
      allLikes[userId] = userLikes;
      db.saveLikes(allLikes);
      // Decrement post likes
      const posts = db.getPosts();
      const p = posts.find((x) => x.id === postId);
      if (p) { p.likes = Math.max(0, p.likes - 1); db.savePosts(posts); }
      return false; // unliked
    } else {
      userLikes.push(postId);
      allLikes[userId] = userLikes;
      db.saveLikes(allLikes);
      const posts = db.getPosts();
      const p = posts.find((x) => x.id === postId);
      if (p) { p.likes += 1; db.savePosts(posts); }
      return true; // liked
    }
  },
  hasLiked: (userId: string, postId: string): boolean => {
    const allLikes = db.getLikes();
    return (allLikes[userId] || []).includes(postId);
  },
};

export { seedPosts, seedUsers };

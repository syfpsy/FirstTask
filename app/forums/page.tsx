import { Suspense } from 'react';
import RollingBanner from '@/components/RollingBanner';
import BoardCard from '@/components/BoardCard';
import ThreadCard from '@/components/ThreadCard';
import { Folder, TrendingUp } from 'lucide-react';

// Mock data for demonstration (replace with Supabase queries)
const mockFeaturedBoards = [
  {
    id: '1',
    name: 'AI in Education',
    description: 'Exploring artificial intelligence tools for teaching and learning',
    slug: 'ai-in-education',
    thread_count: 12,
    icon_url: null,
  },
  {
    id: '2',
    name: 'Classroom Management',
    description: 'Strategies for behavior management and creating positive learning environments',
    slug: 'classroom-management',
    thread_count: 8,
    icon_url: null,
  },
  {
    id: '3',
    name: 'Teacher Wellness',
    description: 'Self-care, work-life balance, and mental health for educators',
    slug: 'teacher-wellness',
    thread_count: 7,
    icon_url: null,
  },
  {
    id: '4',
    name: 'Lesson Planning',
    description: 'Share lesson plans, unit ideas, and curriculum resources',
    slug: 'lesson-planning',
    thread_count: 5,
    icon_url: null,
  },
  {
    id: '5',
    name: 'Digital Tools & Apps',
    description: 'Reviews and recommendations for educational technology',
    slug: 'digital-tools-apps',
    thread_count: 6,
    icon_url: null,
  },
];

const mockTrendingThreads = [
  {
    id: '1',
    title: 'ChatGPT for lesson planning - your experiences?',
    slug: 'chatgpt-lesson-planning',
    reply_count: 24,
    view_count: 512,
    last_activity_at: new Date(Date.now() - 3600000).toISOString(),
    board: { name: 'AI in Education', slug: 'ai-in-education' },
  },
  {
    id: '2',
    title: 'Managing teacher burnout mid-year',
    slug: 'managing-burnout',
    reply_count: 19,
    view_count: 387,
    last_activity_at: new Date(Date.now() - 1800000).toISOString(),
    board: { name: 'Teacher Wellness', slug: 'teacher-wellness' },
  },
  {
    id: '3',
    title: 'Teaching students about AI literacy',
    slug: 'ai-literacy',
    reply_count: 20,
    view_count: 489,
    last_activity_at: new Date(Date.now() - 2700000).toISOString(),
    board: { name: 'AI in Education', slug: 'ai-in-education' },
  },
  {
    id: '4',
    title: 'Setting boundaries with parents and admin',
    slug: 'setting-boundaries',
    reply_count: 22,
    view_count: 445,
    last_activity_at: new Date(Date.now() - 3600000).toISOString(),
    board: { name: 'Teacher Wellness', slug: 'teacher-wellness' },
  },
  {
    id: '5',
    title: 'Best practices for differentiated instruction?',
    slug: 'differentiated-instruction',
    reply_count: 12,
    view_count: 245,
    last_activity_at: new Date(Date.now() - 7200000).toISOString(),
    board: { name: 'Lesson Planning', slug: 'lesson-planning' },
  },
];

const mockCategories = [
  {
    id: '1',
    name: 'Classroom Practice',
    description: 'Teaching strategies, lesson planning, and classroom management',
    slug: 'classroom-practice',
    boards: [
      {
        id: 'a1',
        name: 'Lesson Planning',
        description: 'Share lesson plans, unit ideas, and curriculum resources',
        slug: 'lesson-planning',
        thread_count: 5,
        icon_url: null,
      },
      {
        id: 'a2',
        name: 'Classroom Management',
        description: 'Strategies for behavior management and creating positive learning environments',
        slug: 'classroom-management',
        thread_count: 8,
        icon_url: null,
      },
      {
        id: 'a3',
        name: 'Assessment & Grading',
        description: 'Discuss assessment strategies, rubrics, and grading practices',
        slug: 'assessment-grading',
        thread_count: 4,
        icon_url: null,
      },
    ],
  },
  {
    id: '2',
    name: 'Technology & Innovation',
    description: 'EdTech, digital tools, and innovation in education',
    slug: 'technology-innovation',
    boards: [
      {
        id: 'b1',
        name: 'AI in Education',
        description: 'Exploring artificial intelligence tools for teaching and learning',
        slug: 'ai-in-education',
        thread_count: 12,
        icon_url: null,
      },
      {
        id: 'b2',
        name: 'Digital Tools & Apps',
        description: 'Reviews and recommendations for educational technology',
        slug: 'digital-tools-apps',
        thread_count: 6,
        icon_url: null,
      },
    ],
  },
  {
    id: '3',
    name: 'Professional Development',
    description: 'Career growth, certifications, and teacher wellness',
    slug: 'professional-development',
    boards: [
      {
        id: 'c1',
        name: 'Teacher Wellness',
        description: 'Self-care, work-life balance, and mental health for educators',
        slug: 'teacher-wellness',
        thread_count: 7,
        icon_url: null,
      },
      {
        id: 'c2',
        name: 'Career Advice',
        description: 'Job searching, interviews, and professional growth',
        slug: 'career-advice',
        thread_count: 3,
        icon_url: null,
      },
    ],
  },
];

export default function ForumsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero Section */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
          Welcome to TeacherHub
        </h1>
        <p className="text-lg text-gray-600">
          Connect with fellow K-12 educators, share experiences, and grow together
        </p>
      </div>

      {/* Featured Boards Banner */}
      <section className="mb-12">
        <div className="flex items-center gap-2 mb-4">
          <Folder className="w-6 h-6 text-blue-600" />
          <h2 className="text-2xl font-bold text-gray-900">Featured Forum Boards</h2>
        </div>
        <RollingBanner>
          {mockFeaturedBoards.map((board) => (
            <BoardCard key={board.id} board={board} />
          ))}
        </RollingBanner>
      </section>

      {/* Trending Threads Banner */}
      <section className="mb-12">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-6 h-6 text-orange-600" />
          <h2 className="text-2xl font-bold text-gray-900">Trending Discussions</h2>
        </div>
        <RollingBanner>
          {mockTrendingThreads.map((thread) => (
            <ThreadCard key={thread.id} thread={thread} />
          ))}
        </RollingBanner>
      </section>

      {/* All Boards by Category */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">All Forum Boards</h2>
        <div className="space-y-8">
          {mockCategories.map((category) => (
            <div key={category.id} className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="mb-4">
                <h3 className="text-xl font-bold text-gray-900">{category.name}</h3>
                <p className="text-sm text-gray-600">{category.description}</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {category.boards.map((board) => (
                  <BoardCard key={board.id} board={board} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

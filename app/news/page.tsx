import RollingBanner from '@/components/RollingBanner';
import NewsCard from '@/components/NewsCard';
import { Tag, Newspaper } from 'lucide-react';

// Mock news topics
const newsTopics = [
  'AI in Education',
  'Classroom Management',
  'Professional Development',
  'Technology Integration',
  'Curriculum & Instruction',
  'Policy & Legislation',
  'Teacher Wellness',
  'Special Education',
];

// Mock featured news
const mockFeaturedNews = [
  {
    id: '1',
    title: 'New AI Guidelines Released for K-12 Educators',
    excerpt: 'Department of Education releases comprehensive AI usage framework for schools',
    slug: 'new-ai-guidelines-k12-educators',
    topic: 'AI in Education',
    view_count: 1234,
    published_at: new Date(Date.now() - 7200000).toISOString(),
    image_url: null,
  },
  {
    id: '2',
    title: 'Study Shows Project-Based Learning Improves Engagement',
    excerpt: 'Stanford research highlights benefits of hands-on learning approaches',
    slug: 'study-shows-pbl-improves-engagement',
    topic: 'Classroom Management',
    view_count: 892,
    published_at: new Date(Date.now() - 14400000).toISOString(),
    image_url: null,
  },
  {
    id: '3',
    title: 'Digital Literacy Standards Updated for 2024',
    excerpt: 'ISTE releases updated technology standards for students',
    slug: 'digital-literacy-standards-updated-2024',
    topic: 'Technology Integration',
    view_count: 723,
    published_at: new Date(Date.now() - 21600000).toISOString(),
    image_url: null,
  },
  {
    id: '4',
    title: 'Phonics Debate Reignited: What the Research Really Shows',
    excerpt: 'New meta-analysis examines reading instruction effectiveness',
    slug: 'phonics-debate-reignited-research',
    topic: 'Curriculum & Instruction',
    view_count: 1823,
    published_at: new Date(Date.now() - 28800000).toISOString(),
    image_url: null,
  },
];

const mockAllNews = [
  ...mockFeaturedNews,
  {
    id: '5',
    title: 'Teacher Retention Crisis: New Data Shows Worsening Trends',
    excerpt: 'NCES report shows 44% of teachers leave within five years',
    slug: 'teacher-retention-crisis-new-data',
    topic: 'Professional Development',
    view_count: 1567,
    published_at: new Date(Date.now() - 36000000).toISOString(),
    image_url: null,
  },
  {
    id: '6',
    title: 'Mindfulness Programs Show Promise for Teacher Wellness',
    excerpt: 'Research supports meditation and breathing exercises for educators',
    slug: 'mindfulness-programs-teacher-wellness',
    topic: 'Teacher Wellness',
    view_count: 645,
    published_at: new Date(Date.now() - 43200000).toISOString(),
    image_url: null,
  },
  {
    id: '7',
    title: 'Climate Education Mandates Expand to 15 States',
    excerpt: 'Growing number of states add climate change to required curriculum',
    slug: 'climate-education-mandates-expand',
    topic: 'Policy & Legislation',
    view_count: 934,
    published_at: new Date(Date.now() - 50400000).toISOString(),
    image_url: null,
  },
  {
    id: '8',
    title: 'Virtual Reality in Classrooms: Beyond the Hype',
    excerpt: 'Schools find practical applications for VR technology',
    slug: 'virtual-reality-classrooms-beyond-hype',
    topic: 'Technology Integration',
    view_count: 567,
    published_at: new Date(Date.now() - 57600000).toISOString(),
    image_url: null,
  },
];

export default function NewsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero Section */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <Newspaper className="w-8 h-8 text-blue-600" />
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
            Education News
          </h1>
        </div>
        <p className="text-lg text-gray-600">
          Stay updated with the latest developments in K-12 education
        </p>
      </div>

      {/* News Topics Banner */}
      <section className="mb-12">
        <div className="flex items-center gap-2 mb-4">
          <Tag className="w-6 h-6 text-purple-600" />
          <h2 className="text-2xl font-bold text-gray-900">Browse by Topic</h2>
        </div>
        <div className="flex flex-wrap gap-2">
          {newsTopics.map((topic, index) => (
            <button
              key={index}
              className="px-4 py-2 bg-white border border-gray-300 rounded-full text-sm font-medium text-gray-700 hover:bg-blue-50 hover:border-blue-300 hover:text-blue-700 transition-colors"
            >
              {topic}
            </button>
          ))}
        </div>
      </section>

      {/* Featured News Banner */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Featured News</h2>
        <RollingBanner>
          {mockFeaturedNews.map((news) => (
            <NewsCard key={news.id} news={news} />
          ))}
        </RollingBanner>
      </section>

      {/* All News */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Latest News</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockAllNews.map((news) => (
            <NewsCard key={news.id} news={news} />
          ))}
        </div>
      </section>

      {/* Load More */}
      <div className="text-center">
        <button className="px-6 py-3 bg-white border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
          Load More News
        </button>
      </div>
    </div>
  );
}

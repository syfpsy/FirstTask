import Link from 'next/link';
import { formatDistanceToNow } from 'date-fns';
import { FileText, Eye, MessageCircle, User } from 'lucide-react';

// Mock articles data
const mockFeaturedArticles = [
  {
    id: '1',
    title: 'The AI Teaching Assistant: Practical Uses for ChatGPT in Education',
    excerpt: 'How to leverage AI tools to save time and enhance your teaching',
    slug: 'ai-teaching-assistant-practical-uses-chatgpt',
    view_count: 678,
    comment_count: 23,
    published_at: new Date(Date.now() - 86400000).toISOString(),
    author: {
      display_name: 'Sarah Martinez',
      is_verified_teacher: true,
    },
    image_url: null,
  },
  {
    id: '2',
    title: 'Preventing Teacher Burnout: A Proactive Approach',
    excerpt: 'Sustainable strategies for long-term success in education',
    slug: 'preventing-teacher-burnout-proactive-approach',
    view_count: 834,
    comment_count: 31,
    published_at: new Date(Date.now() - 172800000).toISOString(),
    author: {
      display_name: 'Michael Chen',
      is_verified_teacher: true,
    },
    image_url: null,
  },
  {
    id: '3',
    title: 'Building a Classroom Community: A First-Year Teacher\'s Guide',
    excerpt: 'Essential strategies for creating connection and community in your classroom',
    slug: 'building-classroom-community-first-year-guide',
    view_count: 423,
    comment_count: 15,
    published_at: new Date(Date.now() - 259200000).toISOString(),
    author: {
      display_name: 'Jennifer Williams',
      is_verified_teacher: true,
    },
    image_url: null,
  },
];

export default function ArticlesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero Section */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <FileText className="w-8 h-8 text-green-600" />
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
            Featured Articles
          </h1>
        </div>
        <p className="text-lg text-gray-600">
          In-depth perspectives and practical guides from experienced educators
        </p>
      </div>

      {/* Featured Articles */}
      <section className="mb-12">
        <div className="space-y-8">
          {mockFeaturedArticles.map((article, index) => (
            <Link key={article.id} href={`/articles/${article.slug}`}>
              <article className={`bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow cursor-pointer ${
                index === 0 ? 'lg:grid lg:grid-cols-2 lg:gap-6' : ''
              }`}>
                {index === 0 && article.image_url && (
                  <div className="lg:h-full">
                    <img
                      src={article.image_url}
                      alt=""
                      className="w-full h-64 lg:h-full object-cover"
                    />
                  </div>
                )}
                <div className="p-6 lg:p-8">
                  {index === 0 && (
                    <span className="inline-block px-3 py-1 bg-green-100 text-green-700 text-sm font-medium rounded-full mb-4">
                      Editor's Pick
                    </span>
                  )}
                  <h2 className={`font-bold text-gray-900 mb-3 ${
                    index === 0 ? 'text-2xl md:text-3xl' : 'text-xl md:text-2xl'
                  }`}>
                    {article.title}
                  </h2>
                  <p className="text-gray-600 mb-4 line-clamp-2">
                    {article.excerpt}
                  </p>
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                        <User className="w-4 h-4 text-gray-600" />
                      </div>
                      <span className="font-medium text-gray-700">
                        {article.author.display_name}
                      </span>
                      {article.author.is_verified_teacher && (
                        <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs rounded">
                          Verified
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-6 mt-4 text-sm text-gray-500">
                    <span>{formatDistanceToNow(new Date(article.published_at), { addSuffix: true })}</span>
                    <div className="flex items-center gap-1">
                      <Eye className="w-4 h-4" />
                      <span>{article.view_count}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MessageCircle className="w-4 h-4" />
                      <span>{article.comment_count}</span>
                    </div>
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </section>

      {/* Browse All Articles */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">More Articles</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Placeholder for more articles */}
          <div className="bg-gray-50 rounded-lg border-2 border-dashed border-gray-300 p-8 flex items-center justify-center">
            <p className="text-gray-500 text-center">More articles coming soon...</p>
          </div>
        </div>
      </section>
    </div>
  );
}

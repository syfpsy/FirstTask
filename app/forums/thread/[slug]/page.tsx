import Link from 'next/link';
import { formatDistanceToNow } from 'date-fns';
import { ArrowLeft, MessageCircle, ThumbsUp, Eye, Pin, Lock, User } from 'lucide-react';

// Mock thread data
const mockThread = {
  id: '1',
  title: 'ChatGPT for lesson planning - your experiences?',
  content: `I've been experimenting with ChatGPT to help generate lesson plan ideas and differentiation strategies. Has anyone else tried this? What prompts have you found most effective?

I'm particularly interested in how it can help with:
- Creating tiered assignments
- Generating discussion questions
- Suggesting formative assessment ideas

Would love to hear your thoughts and experiences!`,
  slug: 'chatgpt-lesson-planning',
  reply_count: 24,
  view_count: 512,
  is_pinned: false,
  is_locked: false,
  created_at: new Date(Date.now() - 7200000).toISOString(),
  author: {
    id: 'author1',
    display_name: 'Sarah Martinez',
    is_verified_teacher: true,
    avatar_url: null,
  },
  board: {
    id: 'board1',
    name: 'AI in Education',
    slug: 'ai-in-education',
  },
};

const mockPosts = [
  {
    id: 'post1',
    content: 'I use it mainly for generating discussion questions and differentiation ideas. The key is being very specific in your prompts. Instead of "help me plan a science lesson," I say "Create 5 higher-order thinking questions about photosynthesis for 5th graders using Bloom\'s Taxonomy."',
    created_at: new Date(Date.now() - 6000000).toISOString(),
    author: {
      id: 'user1',
      display_name: 'Michael Chen',
      is_verified_teacher: true,
      avatar_url: null,
      role: 'user',
    },
  },
  {
    id: 'post2',
    content: 'Great tip! I\'ve also found it helpful for creating rubrics. It saves me hours of work, though I always review and adjust to fit my students\' needs.',
    created_at: new Date(Date.now() - 5400000).toISOString(),
    author: {
      id: 'user2',
      display_name: 'Jennifer Williams',
      is_verified_teacher: false,
      avatar_url: null,
      role: 'user',
    },
  },
  {
    id: 'post3',
    content: 'One thing to be careful about - always fact-check the content it generates, especially for STEM subjects. I\'ve caught several errors in science explanations that looked plausible but were incorrect.',
    created_at: new Date(Date.now() - 4800000).toISOString(),
    author: {
      id: 'user3',
      display_name: 'David Thompson',
      is_verified_teacher: true,
      avatar_url: null,
      role: 'moderator',
    },
  },
];

export default function ThreadPage({ params }: { params: { slug: string } }) {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <div className="mb-6">
        <Link
          href={`/forums/board/${mockThread.board.slug}`}
          className="flex items-center text-blue-600 hover:text-blue-700 text-sm"
        >
          <ArrowLeft className="w-4 h-4 mr-1" />
          Back to {mockThread.board.name}
        </Link>
      </div>

      {/* Thread Header */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
        <div className="flex items-start justify-between mb-4">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 flex-1">
            {mockThread.title}
          </h1>
          {mockThread.is_pinned && (
            <Pin className="w-5 h-5 text-blue-600 ml-2 flex-shrink-0" />
          )}
          {mockThread.is_locked && (
            <Lock className="w-5 h-5 text-gray-600 ml-2 flex-shrink-0" />
          )}
        </div>

        <div className="flex items-center gap-4 text-sm text-gray-600 mb-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
              {mockThread.author.avatar_url ? (
                <img
                  src={mockThread.author.avatar_url}
                  alt=""
                  className="w-8 h-8 rounded-full"
                />
              ) : (
                <User className="w-4 h-4 text-gray-600" />
              )}
            </div>
            <span className="font-medium text-gray-900">
              {mockThread.author.display_name}
            </span>
            {mockThread.author.is_verified_teacher && (
              <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs rounded">
                Verified Teacher
              </span>
            )}
          </div>
          <span>•</span>
          <span>{formatDistanceToNow(new Date(mockThread.created_at), { addSuffix: true })}</span>
        </div>

        <div className="prose max-w-none mb-6">
          <p className="text-gray-700 whitespace-pre-line">{mockThread.content}</p>
        </div>

        <div className="flex items-center gap-6 pt-4 border-t border-gray-200">
          <button className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors">
            <ThumbsUp className="w-4 h-4" />
            <span className="text-sm">Like</span>
          </button>
          <div className="flex items-center gap-2 text-gray-600">
            <MessageCircle className="w-4 h-4" />
            <span className="text-sm">{mockThread.reply_count} replies</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <Eye className="w-4 h-4" />
            <span className="text-sm">{mockThread.view_count} views</span>
          </div>
        </div>
      </div>

      {/* Replies */}
      <div className="space-y-4 mb-8">
        <h2 className="text-xl font-bold text-gray-900">{mockThread.reply_count} Replies</h2>
        {mockPosts.map((post) => (
          <div key={post.id} className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
                {post.author.avatar_url ? (
                  <img
                    src={post.author.avatar_url}
                    alt=""
                    className="w-10 h-10 rounded-full"
                  />
                ) : (
                  <User className="w-5 h-5 text-gray-600" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-medium text-gray-900">
                    {post.author.display_name}
                  </span>
                  {post.author.is_verified_teacher && (
                    <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs rounded">
                      Verified
                    </span>
                  )}
                  {post.author.role === 'moderator' && (
                    <span className="px-2 py-0.5 bg-purple-100 text-purple-700 text-xs rounded">
                      Moderator
                    </span>
                  )}
                  {post.author.role === 'admin' && (
                    <span className="px-2 py-0.5 bg-red-100 text-red-700 text-xs rounded">
                      Admin
                    </span>
                  )}
                  <span className="text-sm text-gray-500">
                    {formatDistanceToNow(new Date(post.created_at), { addSuffix: true })}
                  </span>
                </div>
                <p className="text-gray-700">{post.content}</p>
                <div className="mt-3 flex items-center gap-4">
                  <button className="text-sm text-gray-600 hover:text-blue-600 transition-colors">
                    Reply
                  </button>
                  <button className="flex items-center gap-1 text-sm text-gray-600 hover:text-blue-600 transition-colors">
                    <ThumbsUp className="w-3.5 h-3.5" />
                    <span>Like</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Reply Form */}
      {!mockThread.is_locked && (
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Post a Reply</h3>
          <textarea
            placeholder="Share your thoughts... (Login required to post)"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            rows={4}
          />
          <div className="mt-4 flex justify-end">
            <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              Post Reply
            </button>
          </div>
        </div>
      )}

      {mockThread.is_locked && (
        <div className="bg-gray-50 rounded-lg border border-gray-200 p-6 text-center">
          <Lock className="w-8 h-8 text-gray-400 mx-auto mb-2" />
          <p className="text-gray-600">This thread has been locked by moderators.</p>
        </div>
      )}
    </div>
  );
}

'use client';

import Link from 'next/link';
import { Calendar, Eye } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface NewsCardProps {
  news: {
    id: string;
    title: string;
    excerpt: string | null;
    slug: string;
    topic: string | null;
    view_count: number;
    published_at: string;
    image_url?: string | null;
  };
}

export default function NewsCard({ news }: NewsCardProps) {
  const timeAgo = formatDistanceToNow(new Date(news.published_at), {
    addSuffix: true,
  });

  return (
    <Link href={`/news/${news.slug}`}>
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-md transition-shadow cursor-pointer h-full flex flex-col">
        {news.image_url && (
          <div className="w-full h-32 bg-gray-100">
            <img
              src={news.image_url}
              alt=""
              className="w-full h-full object-cover"
            />
          </div>
        )}
        <div className="p-4 flex flex-col flex-1">
          {news.topic && (
            <span className="inline-block px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded mb-2 self-start">
              {news.topic}
            </span>
          )}
          <h3 className="font-semibold text-gray-900 text-sm md:text-base line-clamp-2 mb-2">
            {news.title}
          </h3>
          <p className="text-sm text-gray-600 line-clamp-2 mb-3 flex-1">
            {news.excerpt}
          </p>
          <div className="flex items-center justify-between text-xs text-gray-500 mt-auto">
            <span className="flex items-center">
              <Calendar className="w-3.5 h-3.5 mr-1" />
              {timeAgo}
            </span>
            <span className="flex items-center">
              <Eye className="w-3.5 h-3.5 mr-1" />
              {news.view_count}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

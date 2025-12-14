'use client';

import Link from 'next/link';
import { MessageCircle, Eye } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface ThreadCardProps {
  thread: {
    id: string;
    title: string;
    slug: string;
    reply_count: number;
    view_count: number;
    last_activity_at: string;
    board?: {
      name: string;
      slug: string;
    };
  };
}

export default function ThreadCard({ thread }: ThreadCardProps) {
  const timeAgo = formatDistanceToNow(new Date(thread.last_activity_at), {
    addSuffix: true,
  });

  return (
    <Link href={`/forums/thread/${thread.slug}`}>
      <div className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow cursor-pointer h-full flex flex-col">
        <h3 className="font-semibold text-gray-900 text-sm md:text-base line-clamp-2 mb-2">
          {thread.title}
        </h3>
        {thread.board && (
          <p className="text-xs text-blue-600 mb-3">{thread.board.name}</p>
        )}
        <div className="flex items-center justify-between text-xs text-gray-500 mt-auto">
          <div className="flex items-center gap-3">
            <span className="flex items-center">
              <MessageCircle className="w-3.5 h-3.5 mr-1" />
              {thread.reply_count}
            </span>
            <span className="flex items-center">
              <Eye className="w-3.5 h-3.5 mr-1" />
              {thread.view_count}
            </span>
          </div>
          <span className="text-xs">{timeAgo}</span>
        </div>
      </div>
    </Link>
  );
}

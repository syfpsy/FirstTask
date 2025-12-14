'use client';

import Link from 'next/link';
import { MessageSquare, Folder } from 'lucide-react';

interface BoardCardProps {
  board: {
    id: string;
    name: string;
    description: string | null;
    slug: string;
    thread_count: number;
    icon_url?: string | null;
  };
}

export default function BoardCard({ board }: BoardCardProps) {
  return (
    <Link href={`/forums/board/${board.slug}`}>
      <div className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow cursor-pointer h-full flex flex-col">
        <div className="flex items-start gap-3 mb-3">
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
            {board.icon_url ? (
              <img
                src={board.icon_url}
                alt=""
                className="w-8 h-8 object-contain"
              />
            ) : (
              <Folder className="w-6 h-6 text-blue-600" />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-gray-900 text-sm md:text-base truncate">
              {board.name}
            </h3>
          </div>
        </div>
        <p className="text-sm text-gray-600 line-clamp-2 mb-3 flex-1">
          {board.description || 'Join the discussion'}
        </p>
        <div className="flex items-center text-xs text-gray-500">
          <MessageSquare className="w-4 h-4 mr-1" />
          <span>{board.thread_count} threads</span>
        </div>
      </div>
    </Link>
  );
}

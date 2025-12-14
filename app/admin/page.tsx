'use client';

import { Shield, Flag, Users, Pin, Lock, Trash2, Check, X } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

// Mock reports data
const mockReports = [
  {
    id: '1',
    content_type: 'post',
    reason: 'Spam or inappropriate content',
    status: 'pending',
    created_at: new Date(Date.now() - 3600000).toISOString(),
    reporter: { display_name: 'John Doe' },
    content_preview: 'Check out this amazing product...',
  },
  {
    id: '2',
    content_type: 'thread',
    reason: 'Off-topic discussion',
    status: 'pending',
    created_at: new Date(Date.now() - 7200000).toISOString(),
    reporter: { display_name: 'Jane Smith' },
    content_preview: 'Political debate that doesn\'t relate to teaching...',
  },
];

// Mock verification requests
const mockVerificationRequests = [
  {
    id: '1',
    display_name: 'Emily Rodriguez',
    email: 'emily.r@school.edu',
    grade_band: 'Primary',
    subjects: ['Math', 'Science'],
    created_at: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: '2',
    display_name: 'David Thompson',
    email: 'david.t@academy.org',
    grade_band: 'High',
    subjects: ['English/ELA', 'Social Studies'],
    created_at: new Date(Date.now() - 172800000).toISOString(),
  },
];

// Mock featured items
const mockFeaturedItems = [
  {
    id: '1',
    feature_type: 'board',
    title: 'AI in Education',
    is_active: true,
    sort_order: 1,
  },
  {
    id: '2',
    feature_type: 'thread',
    title: 'ChatGPT for lesson planning',
    is_active: true,
    sort_order: 1,
  },
  {
    id: '3',
    feature_type: 'news',
    title: 'New AI Guidelines Released',
    is_active: true,
    sort_order: 1,
  },
];

export default function AdminPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <Shield className="w-8 h-8 text-purple-600" />
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
            Admin Panel
          </h1>
        </div>
        <p className="text-lg text-gray-600">
          Moderate content, manage users, and configure featured items
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <Flag className="w-8 h-8 text-red-600 mb-2" />
          <p className="text-sm text-gray-600">Pending Reports</p>
          <p className="text-3xl font-bold text-gray-900">{mockReports.length}</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <Check className="w-8 h-8 text-green-600 mb-2" />
          <p className="text-sm text-gray-600">Verification Requests</p>
          <p className="text-3xl font-bold text-gray-900">{mockVerificationRequests.length}</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <Users className="w-8 h-8 text-blue-600 mb-2" />
          <p className="text-sm text-gray-600">Total Users</p>
          <p className="text-3xl font-bold text-gray-900">1,247</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <Pin className="w-8 h-8 text-purple-600 mb-2" />
          <p className="text-sm text-gray-600">Featured Items</p>
          <p className="text-3xl font-bold text-gray-900">{mockFeaturedItems.length}</p>
        </div>
      </div>

      {/* Content Reports */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Flag className="w-6 h-6 text-red-600" />
          Content Reports
        </h2>
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Reason
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Preview
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Reported By
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Time
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {mockReports.map((report) => (
                  <tr key={report.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded font-medium">
                        {report.content_type}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm text-gray-900">{report.reason}</p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm text-gray-600 line-clamp-1 max-w-xs">
                        {report.content_preview}
                      </p>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {report.reporter.display_name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {formatDistanceToNow(new Date(report.created_at), { addSuffix: true })}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <button className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors">
                          <Check className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Verification Requests */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Check className="w-6 h-6 text-green-600" />
          Teacher Verification Requests
        </h2>
        <div className="bg-white rounded-lg border border-gray-200 divide-y divide-gray-200">
          {mockVerificationRequests.map((request) => (
            <div key={request.id} className="p-6">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-gray-900">{request.display_name}</h3>
                  <p className="text-sm text-gray-600">{request.email}</p>
                  <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                    <span>{request.grade_band} School</span>
                    <span>•</span>
                    <span>{request.subjects.join(', ')}</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    Requested {formatDistanceToNow(new Date(request.created_at), { addSuffix: true })}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm">
                    Approve
                  </button>
                  <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm">
                    Deny
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Items */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Pin className="w-6 h-6 text-purple-600" />
          Manage Featured Items
        </h2>
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="space-y-4">
            {mockFeaturedItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
              >
                <div className="flex items-center gap-4">
                  <span className="px-2 py-1 bg-purple-100 text-purple-700 text-xs rounded font-medium">
                    {item.feature_type}
                  </span>
                  <span className="font-medium text-gray-900">{item.title}</span>
                  <span className="text-sm text-gray-600">Order: {item.sort_order}</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    className={`px-3 py-1 text-sm rounded-lg ${
                      item.is_active
                        ? 'bg-green-100 text-green-700'
                        : 'bg-gray-200 text-gray-600'
                    }`}
                  >
                    {item.is_active ? 'Active' : 'Inactive'}
                  </button>
                  <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
          <button className="mt-4 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors">
            Add Featured Item
          </button>
        </div>
      </section>
    </div>
  );
}

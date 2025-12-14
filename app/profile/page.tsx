'use client';

import { useState } from 'react';
import { User, Mail, GraduationCap, MapPin, Edit2, Save, X } from 'lucide-react';

// Mock user data
const mockUser = {
  id: '1',
  email: 'sarah.martinez@school.edu',
  display_name: 'Sarah Martinez',
  grade_band: 'Middle',
  subjects: ['Math', 'Science', 'STEM'],
  country: 'United States',
  state: 'California',
  bio: 'Middle school math and science teacher with a passion for project-based learning and educational technology.',
  avatar_url: null,
  is_verified_teacher: true,
  role: 'user',
  created_at: '2024-01-15T10:00:00Z',
};

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    display_name: mockUser.display_name,
    bio: mockUser.bio || '',
    grade_band: mockUser.grade_band,
    subjects: mockUser.subjects,
    country: mockUser.country || '',
    state: mockUser.state || '',
  });

  const handleSave = () => {
    // TODO: Save to Supabase
    console.log('Saving profile:', formData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData({
      display_name: mockUser.display_name,
      bio: mockUser.bio || '',
      grade_band: mockUser.grade_band,
      subjects: mockUser.subjects,
      country: mockUser.country || '',
      state: mockUser.state || '',
    });
    setIsEditing(false);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 h-32"></div>

        {/* Profile Info */}
        <div className="px-6 pb-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-end gap-4 -mt-16 mb-6">
            <div className="w-32 h-32 bg-white border-4 border-white rounded-full flex items-center justify-center shadow-lg">
              {mockUser.avatar_url ? (
                <img
                  src={mockUser.avatar_url}
                  alt={mockUser.display_name}
                  className="w-full h-full rounded-full object-cover"
                />
              ) : (
                <User className="w-16 h-16 text-gray-400" />
              )}
            </div>
            <div className="flex-1">
              <div className="flex items-start justify-between">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">{mockUser.display_name}</h1>
                  <div className="flex items-center gap-2 mt-1">
                    <p className="text-gray-600">{mockUser.email}</p>
                    {mockUser.is_verified_teacher && (
                      <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded font-medium">
                        Verified Teacher
                      </span>
                    )}
                  </div>
                </div>
                {!isEditing ? (
                  <button
                    onClick={() => setIsEditing(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <Edit2 className="w-4 h-4" />
                    <span>Edit Profile</span>
                  </button>
                ) : (
                  <div className="flex gap-2">
                    <button
                      onClick={handleSave}
                      className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                    >
                      <Save className="w-4 h-4" />
                      <span>Save</span>
                    </button>
                    <button
                      onClick={handleCancel}
                      className="flex items-center gap-2 px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors"
                    >
                      <X className="w-4 h-4" />
                      <span>Cancel</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Profile Details */}
          <div className="space-y-6">
            {/* Bio */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Bio</label>
              {isEditing ? (
                <textarea
                  value={formData.bio}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  rows={3}
                  placeholder="Tell us about yourself..."
                />
              ) : (
                <p className="text-gray-700">
                  {mockUser.bio || 'No bio added yet.'}
                </p>
              )}
            </div>

            {/* Teaching Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <GraduationCap className="w-4 h-4 inline mr-1" />
                  Grade Band
                </label>
                {isEditing ? (
                  <select
                    value={formData.grade_band}
                    onChange={(e) => setFormData({ ...formData, grade_band: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="Primary">Primary</option>
                    <option value="Middle">Middle</option>
                    <option value="High">High</option>
                    <option value="Other">Other</option>
                  </select>
                ) : (
                  <p className="text-gray-700">{mockUser.grade_band}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <MapPin className="w-4 h-4 inline mr-1" />
                  Location
                </label>
                {isEditing ? (
                  <div className="space-y-2">
                    <input
                      type="text"
                      value={formData.state}
                      onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="State/Province"
                    />
                    <input
                      type="text"
                      value={formData.country}
                      onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Country"
                    />
                  </div>
                ) : (
                  <p className="text-gray-700">
                    {mockUser.state}, {mockUser.country}
                  </p>
                )}
              </div>
            </div>

            {/* Subjects */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Subjects</label>
              {isEditing ? (
                <div className="flex flex-wrap gap-2">
                  {['Math', 'Science', 'English/ELA', 'Social Studies', 'STEM', 'Art', 'Music', 'PE', 'Other'].map(
                    (subject) => (
                      <label
                        key={subject}
                        className={`px-3 py-2 border rounded-lg text-sm cursor-pointer transition-colors ${
                          formData.subjects.includes(subject)
                            ? 'bg-blue-50 border-blue-300 text-blue-700'
                            : 'bg-white border-gray-300 hover:bg-gray-50'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={formData.subjects.includes(subject)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setFormData({ ...formData, subjects: [...formData.subjects, subject] });
                            } else {
                              setFormData({
                                ...formData,
                                subjects: formData.subjects.filter((s) => s !== subject),
                              });
                            }
                          }}
                          className="sr-only"
                        />
                        {subject}
                      </label>
                    )
                  )}
                </div>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {mockUser.subjects.map((subject) => (
                    <span
                      key={subject}
                      className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm"
                    >
                      {subject}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Activity Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <p className="text-sm text-gray-600 mb-1">Threads Started</p>
          <p className="text-3xl font-bold text-gray-900">12</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <p className="text-sm text-gray-600 mb-1">Replies Posted</p>
          <p className="text-3xl font-bold text-gray-900">87</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <p className="text-sm text-gray-600 mb-1">Resources Shared</p>
          <p className="text-3xl font-bold text-gray-900">5</p>
        </div>
      </div>
    </div>
  );
}

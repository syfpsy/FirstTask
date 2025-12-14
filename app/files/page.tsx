import { FolderOpen, Download, FileText, Image, File, Search } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

// Mock files data
const mockFiles = [
  {
    id: '1',
    title: 'ChatGPT Prompts for Teachers',
    description: '50+ tested prompts for lesson planning, differentiation, and assessment creation',
    file_url: '/files/chatgpt-prompts-teachers.pdf',
    file_type: 'pdf',
    file_size: 156000,
    download_count: 412,
    created_at: new Date(Date.now() - 86400000).toISOString(),
    uploader: {
      display_name: 'Sarah Martinez',
    },
    board: {
      name: 'AI in Education',
      slug: 'ai-in-education',
    },
  },
  {
    id: '2',
    title: 'Classroom Management Toolbox',
    description: 'Collection of attention signals, transition techniques, and behavior support strategies',
    file_url: '/files/classroom-management-toolbox.pdf',
    file_type: 'pdf',
    file_size: 389000,
    download_count: 203,
    created_at: new Date(Date.now() - 172800000).toISOString(),
    uploader: {
      display_name: 'Michael Chen',
    },
    board: {
      name: 'Classroom Management',
      slug: 'classroom-management',
    },
  },
  {
    id: '3',
    title: 'Self-Care for Teachers Workbook',
    description: 'Reflective activities and practical strategies for teacher wellness',
    file_url: '/files/self-care-workbook.pdf',
    file_type: 'pdf',
    file_size: 512000,
    download_count: 267,
    created_at: new Date(Date.now() - 259200000).toISOString(),
    uploader: {
      display_name: 'Jennifer Williams',
    },
    board: {
      name: 'Teacher Wellness',
      slug: 'teacher-wellness',
    },
  },
  {
    id: '4',
    title: 'Differentiation Strategies Cheat Sheet',
    description: 'Quick reference guide for differentiating content, process, and product in any lesson',
    file_url: '/files/differentiation-cheat-sheet.pdf',
    file_type: 'pdf',
    file_size: 245000,
    download_count: 127,
    created_at: new Date(Date.now() - 345600000).toISOString(),
    uploader: {
      display_name: 'David Thompson',
    },
    board: {
      name: 'Lesson Planning',
      slug: 'lesson-planning',
    },
  },
  {
    id: '5',
    title: 'Digital Tool Comparison Chart',
    description: 'Side-by-side comparison of popular educational technology tools by category',
    file_url: '/files/digital-tool-comparison.pdf',
    file_type: 'pdf',
    file_size: 278000,
    download_count: 189,
    created_at: new Date(Date.now() - 432000000).toISOString(),
    uploader: {
      display_name: 'Emily Rodriguez',
    },
    board: {
      name: 'Digital Tools & Apps',
      slug: 'digital-tools-apps',
    },
  },
  {
    id: '6',
    title: 'Project-Based Learning Template',
    description: 'Editable template for designing PBL units with driving questions, milestones, and rubrics',
    file_url: '/files/pbl-template.docx',
    file_type: 'doc',
    file_size: 98000,
    download_count: 156,
    created_at: new Date(Date.now() - 518400000).toISOString(),
    uploader: {
      display_name: 'Sarah Martinez',
    },
    board: {
      name: 'Lesson Planning',
      slug: 'lesson-planning',
    },
  },
];

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
}

function getFileIcon(fileType: string) {
  switch (fileType) {
    case 'pdf':
      return <FileText className="w-6 h-6 text-red-600" />;
    case 'doc':
    case 'docx':
      return <FileText className="w-6 h-6 text-blue-600" />;
    case 'image':
    case 'png':
    case 'jpg':
    case 'jpeg':
      return <Image className="w-6 h-6 text-green-600" />;
    default:
      return <File className="w-6 h-6 text-gray-600" />;
  }
}

export default function FilesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero Section */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <FolderOpen className="w-8 h-8 text-orange-600" />
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
            Resource Library
          </h1>
        </div>
        <p className="text-lg text-gray-600">
          Download lesson plans, templates, guides, and other teaching resources
        </p>
      </div>

      {/* Search and Filters */}
      <section className="mb-8">
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search files..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                <option value="">All Types</option>
                <option value="pdf">PDF</option>
                <option value="doc">Document</option>
                <option value="image">Image</option>
              </select>
              <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                <option value="">All Boards</option>
                <option value="lesson-planning">Lesson Planning</option>
                <option value="classroom-management">Classroom Management</option>
                <option value="ai-in-education">AI in Education</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Files List */}
      <section className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">All Resources</h2>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            Upload Resource
          </button>
        </div>

        <div className="space-y-4">
          {mockFiles.map((file) => (
            <div
              key={file.id}
              className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  {getFileIcon(file.file_type || 'file')}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">
                    {file.title}
                  </h3>
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                    {file.description}
                  </p>
                  <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500">
                    <span>
                      Uploaded by <span className="font-medium text-gray-700">{file.uploader.display_name}</span>
                    </span>
                    {file.board && (
                      <span className="px-2 py-1 bg-blue-50 text-blue-700 rounded">
                        {file.board.name}
                      </span>
                    )}
                    <span>{formatFileSize(file.file_size || 0)}</span>
                    <span>{formatDistanceToNow(new Date(file.created_at), { addSuffix: true })}</span>
                    <span className="flex items-center gap-1">
                      <Download className="w-3.5 h-3.5" />
                      {file.download_count} downloads
                    </span>
                  </div>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex-shrink-0">
                  <Download className="w-4 h-4" />
                  <span className="hidden sm:block">Download</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Load More */}
      <div className="text-center">
        <button className="px-6 py-3 bg-white border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
          Load More Resources
        </button>
      </div>
    </div>
  );
}

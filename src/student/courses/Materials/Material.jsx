// src/components/courses/sections/Materials.js
import React, { useState } from 'react';

const Materials = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  


  const materialsData = {
    all: [
      {
        id: 1,
        title: "Course Syllabus",
        type: "pdf",
        category: "documents",
        size: "250 KB",
        uploadDate: "2023-09-01",
        downloads: 45
      },
      {
        id: 2,
        title: "Chapter 1 - Algebra Fundamentals",
        type: "pdf",
        category: "lectures",
        size: "2.1 MB",
        uploadDate: "2023-09-05",
        downloads: 38
      },
      {
        id: 3,
        title: "Practice Problems Set 1",
        type: "doc",
        category: "assignments",
        size: "1.5 MB",
        uploadDate: "2023-09-08",
        downloads: 42
      },
      {
        id: 4,
        title: "Trigonometry Video Lecture",
        type: "video",
        category: "videos",
        size: "156 MB",
        uploadDate: "2023-09-12",
        downloads: 28
      },
      {
        id: 5,
        title: "Midterm Study Guide",
        type: "pdf",
        category: "documents",
        size: "3.2 MB",
        uploadDate: "2023-10-01",
        downloads: 35
      }
    ],
    documents: [
      {
        id: 1,
        title: "Course Syllabus",
        type: "pdf",
        category: "documents",
        size: "250 KB",
        uploadDate: "2023-09-01",
        downloads: 45
      },
      {
        id: 2,
        title: "Chapter 1 - Algebra Fundamentals",
        type: "pdf",
        category: "documents",
        size: "2.1 MB",
        uploadDate: "2023-09-05",
        downloads: 38
      }
    ],
    videos: [
      {
        id: 4,
        title: "Trigonometry Video Lecture",
        type: "video",
        category: "videos",
        size: "156 MB",
        uploadDate: "2023-09-12",
        downloads: 28
      }
    ],
    assignments: [
      {
        id: 3,
        title: "Practice Problems Set 1",
        type: "doc",
        category: "assignments",
        size: "1.5 MB",
        uploadDate: "2023-09-08",
        downloads: 42
      }
    ]
  };

  const categories = [
    { id: 'all', name: 'All Materials', count: materialsData.all.length, icon: 'fas fa-layer-group' },
    { id: 'documents', name: 'Documents', count: materialsData.documents.length, icon: 'fas fa-file-pdf' },
    { id: 'videos', name: 'Videos', count: materialsData.videos.length, icon: 'fas fa-video' },
    { id: 'assignments', name: 'Assignments', count: materialsData.assignments.length, icon: 'fas fa-tasks' },
    { id: 'lectures', name: 'Lecture Slides', count: 8, icon: 'fas fa-presentation' }
  ];

  const getFileIcon = (type) => {
    const icons = {
      pdf: { icon: 'fas fa-file-pdf', color: 'text-red-500' },
      doc: { icon: 'fas fa-file-word', color: 'text-blue-500' },
      video: { icon: 'fas fa-file-video', color: 'text-purple-500' },
      default: { icon: 'fas fa-file', color: 'text-gray-500' }
    };
    return icons[type] || icons.default;
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
      <div className="bg-white rounded-2xl shadow-sm p-8 border border-gray-100">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Course Materials</h1>
            <p className="text-gray-600">Access all learning resources and materials for this course</p>
          </div>
          <div className="mt-4 lg:mt-0">
            <div className="relative">
              <input
                type="text"
                placeholder="Search materials..."
                className="w-full lg:w-64 pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              <i className="fas fa-search absolute left-3 top-3 text-gray-400"></i>
            </div>
          </div>
        </div>

        {/* Categories */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                activeCategory === category.id
                  ? 'border-blue-500 bg-blue-50 shadow-md'
                  : 'border-gray-200 hover:border-blue-300 hover:shadow-sm'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <i className={`${category.icon} text-lg ${
                  activeCategory === category.id ? 'text-blue-600' : 'text-gray-600'
                }`}></i>
                <span className={`text-sm font-semibold ${
                  activeCategory === category.id ? 'text-blue-600' : 'text-gray-500'
                }`}>
                  {category.count}
                </span>
              </div>
              <h3 className={`font-semibold text-left ${
                activeCategory === category.id ? 'text-blue-900' : 'text-gray-900'
              }`}>
                {category.name}
              </h3>
            </button>
          ))}
        </div>

        {/* Materials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {materialsData[activeCategory]?.map((material) => {
            const fileIcon = getFileIcon(material.type);
            return (
              <div
                key={material.id}
                className="border-2 border-gray-100 rounded-xl p-6 hover:border-blue-200 hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center ${fileIcon.color}`}>
                    <i className={`${fileIcon.icon} text-lg`}></i>
                  </div>
                  <button className="text-gray-400 hover:text-blue-600 transition-colors">
                    <i className="fas fa-ellipsis-v"></i>
                  </button>
                </div>

                <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                  {material.title}
                </h3>

                <div className="space-y-2 text-sm text-gray-500 mb-4">
                  <div className="flex items-center justify-between">
                    <span>Size</span>
                    <span className="font-medium">{material.size}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Uploaded</span>
                    <span className="font-medium">{formatDate(material.uploadDate)}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Downloads</span>
                    <span className="font-medium">{material.downloads}</span>
                  </div>
                </div>

                <div className="flex space-x-3">
                  <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg font-semibold transition-colors duration-200 flex items-center justify-center">
                    <i className="fas fa-download mr-2"></i>
                    Download
                  </button>
                  <button className="w-12 h-12 border border-gray-300 hover:border-blue-500 rounded-lg flex items-center justify-center text-gray-600 hover:text-blue-600 transition-colors">
                    <i className="fas fa-eye"></i>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Empty State */}
        {(!materialsData[activeCategory] || materialsData[activeCategory].length === 0) && (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-folder-open text-gray-400 text-3xl"></i>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No materials found</h3>
            <p className="text-gray-500">There are no materials available in this category yet.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Materials;
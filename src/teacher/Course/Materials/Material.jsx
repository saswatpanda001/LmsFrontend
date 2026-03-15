// src/components/courses/sections/Materials.js

import React, { useContext } from 'react';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CourseContext } from '../TeacherCourses';
import api from '../../../api';

const Materials = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedLesson, setSelectedLesson] = useState('');
  const { selectedCourseOffering, setSelectedCourseOffering } = useContext(CourseContext);
  const [courseOfferingData, setCourseOfferingData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [materialsLoading, setMaterialsLoading] = useState(false);
  const [lessons, setLessons] = useState([]);
  const [materials, setMaterials] = useState([]);
  const [filteredMaterials, setFilteredMaterials] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [error, setError] = useState('');
  const [viewingIds, setViewingIds] = useState(new Set());
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadForm, setUploadForm] = useState({
    file: null,
    title: '',
    description: '',
    material_type: 'document',
    access_level: 'public',
    tags: []
  });
  const [tagInput, setTagInput] = useState('');

  // Add this function for file upload
  const handleFileUpload = async (e) => {
    e.preventDefault();
    
    if (!selectedLesson) {
      setError('Please select a lesson first');
      return;
    }
    
    if (!uploadForm.file) {
      setError('Please select a file to upload');
      return;
    }

    try {
      setUploading(true);
      
      const formData = new FormData();
      formData.append('file', uploadForm.file);
      formData.append('title', uploadForm.title || uploadForm.file.name);
      formData.append('description', uploadForm.description);
      formData.append('material_type', uploadForm.material_type);
      formData.append('access_level', uploadForm.access_level);
      
      // Add tags as JSON array
      if (uploadForm.tags.length > 0) {
        formData.append('tags', JSON.stringify(uploadForm.tags));
      }

      const response = await api.post(
        `/courses/api/lessons/${selectedLesson}/materials/upload/`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        }
      );

      if (response.status === 201) {
        // Refresh materials
        await fetchMaterials(selectedLesson);
        
        // Reset form and close modal
        setUploadForm({
          file: null,
          title: '',
          description: '',
          material_type: 'document',
          access_level: 'public',
          tags: []
        });
        setTagInput('');
        setShowUploadModal(false);
        
        // Show success message
        setError(''); // Clear any previous errors
        // You might want to add a success state instead of using error
      }
      
    } catch (err) {
      console.error('Error uploading file:', err);
      setError(err.response?.data?.error || 'Failed to upload file');
    } finally {
      setUploading(false);
    }
  };

  // Add tag handling functions
  const handleAddTag = () => {
    if (tagInput.trim() && !uploadForm.tags.includes(tagInput.trim())) {
      setUploadForm(prev => ({
        ...prev,
        tags: [...prev.tags, tagInput.trim()]
      }));
      setTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove) => {
    setUploadForm(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }));
  };

  const handleTagInputKeyPress = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddTag();
    }
  };


  // Fetch lessons for the course
  const fetchLessons = async () => {
    try {
      setLoading(true);
      const get_course_id = selectedCourseOffering.course.id;
      console.log(get_course_id);
      const response = await api.get(`/courses/api/teacher/${get_course_id}/lessons/`);
      if (response) {
        console.log('Lessons:', response.data);
        setLessons(response.data);
        
        // Auto-select first lesson if available
        if (response.data.length > 0) {
          setSelectedLesson(response.data[0].id);
        }
      }
    } catch (err) {
      console.error('Error fetching lessons:', err);
      setError('Could not load lessons. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  // Fetch materials for selected lesson
  const fetchMaterials = async (lessonId) => {
    if (!lessonId) return;
    
    try {
      setMaterialsLoading(true);
      setError('');
      const response = await api.get(`/courses/api/lessons/${lessonId}/materials/`);
      if (response) {
        console.log('Materials:', response.data);
        setMaterials(response.data);
        setFilteredMaterials(response.data);
      }
    } catch (err) {
      console.error('Error fetching materials:', err);
      setError('Could not load materials. Please try again later.');
      setMaterials([]);
      setFilteredMaterials([]);
    } finally {
      setMaterialsLoading(false);
    }
  };

  // Filter materials based on search term and category
  const filterMaterials = () => {
    let filtered = materials;

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(material =>
        material.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        material.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        material.tags?.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

       
    if (activeCategory !== 'all') {
      filtered = filtered.filter(material => {
        switch (activeCategory) {
          case 'documents':
            return material.material_type === 'document';

          case 'videos':
            return material.material_type === 'video';

          case 'presentations':
            return material.material_type === 'presentation';

          case 'images':
            return material.material_type === 'image';

          case 'others':
            return material.material_type === 'other';

          default:
            return true;
        }
      });
    }



    

    setFilteredMaterials(filtered);
  };

  // Handle lesson change
  const handleLessonChange = (lessonId) => {
    setSelectedLesson(lessonId);
    fetchMaterials(lessonId);
  };

  // Handle material download
const handleDownload = async (materialId, materialTitle) => {
  try {
    // First, get the pre-signed download URL from your API
    const response = await api.get(`/courses/api/materials/${materialId}/download/`);
    
    if (response.data && response.data.download_url) {
      // Use the pre-signed URL to download the file
      const downloadUrl = response.data.download_url;
      
      // Create a temporary anchor tag to trigger download
      const link = document.createElement('a');
      link.href = downloadUrl;
      link.setAttribute('download', materialTitle); // Suggested filename
      link.setAttribute('target', '_blank'); // Open in new tab for better UX
      document.body.appendChild(link);
      link.click();
      link.remove();
      
      // Increment download count locally
      setMaterials(prev => prev.map(material =>
        material.id === materialId
          ? { ...material, download_count: material.download_count + 1 }
          : material
      ));
    } else {
      throw new Error('No download URL received');
    }
    
  } catch (err) {
    console.error('Error downloading material:', err);
    setError('Could not download file. Please try again.');
  }
};

  // Handle material view
  

const handleView = async (materialId) => {
  try {
    setViewingIds(prev => new Set(prev).add(materialId));
    
    const response = await api.get(`/courses/api/materials/${materialId}/preview/`);
    
    if (response.data && response.data.preview_url) {
      const previewUrl = response.data.preview_url;
      
      // Increment view count locally
      setMaterials(prev => prev.map(material =>
        material.id === materialId
          ? { ...material, view_count: material.view_count + 1 }
          : material
      ));
      
      // Open in new tab
      const newWindow = window.open(previewUrl, '_blank', 'noopener,noreferrer');
      
      // Focus the new tab if possible
      if (newWindow) {
        newWindow.focus();
      }
    } else {
      throw new Error('No preview URL received');
    }
    
  } catch (err) {
    console.error('Error viewing material:', err);
    setError('Could not preview file. Please try again.');
  } finally {
    setViewingIds(prev => {
      const newSet = new Set(prev);
      newSet.delete(materialId);
      return newSet;
    });
  }
};

  // Format file size
  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getFileIcon = (fileFormat, materialType) => {
    const icons = {
      pdf: { icon: 'fas fa-file-pdf', color: 'text-red-500' },
      doc: { icon: 'fas fa-file-word', color: 'text-blue-500' },
      docx: { icon: 'fas fa-file-word', color: 'text-blue-500' },
      mp4: { icon: 'fas fa-file-video', color: 'text-purple-500' },
      avi: { icon: 'fas fa-file-video', color: 'text-purple-500' },
      mov: { icon: 'fas fa-file-video', color: 'text-purple-500' },
      wmv: { icon: 'fas fa-file-video', color: 'text-purple-500' },
      default: { icon: 'fas fa-file', color: 'text-gray-500' }
    };

    // Use material type for specific icons
    if (materialType === 'assignment') {
      return { icon: 'fas fa-tasks', color: 'text-green-500' };
    }
    if (materialType === 'lecture') {
      return { icon: 'fas fa-presentation', color: 'text-orange-500' };
    }

    return icons[fileFormat] || icons.default;
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  // Update categories based on actual materials
  const categories = [
    { 
      id: 'all', 
      name: 'All Materials', 
      count: materials.length, 
      icon: 'fas fa-layer-group' 
    },
    { 
      id: 'documents', 
      name: 'Documents', 
      count: materials.filter(m => ['pdf', 'doc', 'docx', 'txt'].includes(m.file_format)).length, 
      icon: 'fas fa-file-pdf' 
    },
    { 
      id: 'videos', 
      name: 'Videos', 
      count: materials.filter(m => ['mp4', 'avi', 'mov', 'wmv'].includes(m.file_format)).length, 
      icon: 'fas fa-video' 
    },
    { 
      id: 'assignments', 
      name: 'Assignments', 
      count: materials.filter(m => m.material_type === 'assignment').length, 
      icon: 'fas fa-tasks' 
    },
    { 
      id: 'lectures', 
      name: 'Lecture Slides', 
      count: materials.filter(m => m.material_type === 'lecture').length, 
      icon: 'fas fa-presentation' 
    }
  ];

  // Effects
  useEffect(() => {
    if (selectedCourseOffering) {
      fetchLessons();
    }
  }, [selectedCourseOffering]);

  useEffect(() => {
    if (selectedLesson) {
      fetchMaterials(selectedLesson);
    }
  }, [selectedLesson]);

  useEffect(() => {
    filterMaterials();
  }, [searchTerm, activeCategory, materials]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-sm p-8 border border-gray-100 text-center">
          <i className="fas fa-spinner fa-spin text-2xl text-blue-500 mb-4"></i>
          <p>Loading lessons...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
      <div className="bg-white rounded-2xl shadow-sm p-8 border border-gray-100">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Course Materials</h1>
            <p className="text-gray-600">Access all learning resources and materials for this course</p>
          </div>
          <div className="mt-4 lg:mt-0 flex flex-col sm:flex-row gap-4">
            {/* Lesson Selector */}
            <div className="relative">
              <select
                value={selectedLesson}
                onChange={(e) => handleLessonChange(e.target.value)}
                className="w-full lg:w-64 pl-4 pr-10 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 appearance-none bg-white"
              >
                <option value="">Select a lesson</option>
                {lessons.map((lesson) => (
                  <option key={lesson.id} value={lesson.id}>
                    {lesson.order}. {lesson.title} {!lesson.is_published && '(Draft)'}
                  </option>
                ))}
              </select>
              <i className="fas fa-chevron-down absolute right-3 top-3 text-gray-400 pointer-events-none"></i>
            </div>

            {/* Search Bar */}
            <div className="relative">
              <input
                type="text"
                placeholder="Search materials..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full lg:w-64 pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              <i className="fas fa-search absolute left-3 top-3 text-gray-400"></i>
            </div>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
            <i className="fas fa-exclamation-triangle mr-2"></i>
            {error}
          </div>
        )}
        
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

        {/* Loading State for Materials */}
        {materialsLoading && (
          <div className="text-center py-12">
            <i className="fas fa-spinner fa-spin text-2xl text-blue-500 mb-4"></i>
            <p>Loading materials...</p>
          </div>
        )}

        {/* Materials Grid */}
        {!materialsLoading && (
          
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredMaterials.map((material) => (
              <div
                key={material.id}
                className="flex items-center justify-between p-4 border rounded-lg bg-white hover:shadow-sm"
              >
                <div className="flex items-center gap-2">
                  {material.is_pinned && (
                    <i className="fas fa-thumbtack text-yellow-500 text-sm"></i>
                  )}
                  <span className="text-sm font-medium text-gray-800 line-clamp-1">
                    {material.title}
                  </span>
                </div>

                <button
                  onClick={() => handleDownload(material.id, material.original_filename)}
                  className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm px-3 py-1.5 rounded-md"
                >
                  <i className="fas fa-download"></i>
                  Download
                </button>
              </div>
            ))}
          </div>


        )}

        {/* Empty State */}
        {!materialsLoading && filteredMaterials.length === 0 && materials.length > 0 && (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-search text-gray-400 text-3xl"></i>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No materials found</h3>
            <p className="text-gray-500">Try adjusting your search or category filter.</p>
          </div>
        )}

        {!materialsLoading && materials.length === 0 && selectedLesson && (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-folder-open text-gray-400 text-3xl"></i>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No materials available</h3>
            <p className="text-gray-500">There are no materials available for this lesson yet.</p>
          </div>
        )}

        {!materialsLoading && !selectedLesson && (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-book-open text-gray-400 text-3xl"></i>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Select a lesson</h3>
            <p className="text-gray-500">Please select a lesson to view its materials.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Materials;
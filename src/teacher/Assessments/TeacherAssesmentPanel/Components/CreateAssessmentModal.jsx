import React, { useState, useEffect } from 'react';
import { FaTimes, FaSave, FaCalendar, FaFileAlt } from 'react-icons/fa';

import api from '../../../../api';
const CreateAssessmentModal = ({ 
  isOpen, 
  onClose, 
  courseOfferings, 
  selectedCourse,
  onAssessmentCreated 
}) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [assessmentTypes, setAssessmentTypes] = useState([]);
  const [formData, setFormData] = useState({
    title: '',
    type: '',
    course: selectedCourse?.id || '',
    total_marks: 100.0,
    due_date: '',
    instructions: '',
    is_graded: true
  });

  // Fetch assessment types when modal opens
  useEffect(() => {
    if (isOpen) {
      fetchAssessmentTypes();
    }
  }, [isOpen]);

  // Reset form when selected course changes
  useEffect(() => {
    if (selectedCourse) {
      setFormData(prev => ({
        ...prev,
        course: selectedCourse.id
      }));
    }
  }, [selectedCourse]);

  const fetchAssessmentTypes = async () => {
    try {
      // You might need to adjust this endpoint based on your API
      const response = await api.get('/assessments/api/teacher/assessments-types/');
      setAssessmentTypes(response.data)
      console.log(response)
    } catch (error) {
      console.error('Error fetching assessment types:', error);
      setError('Failed to load assessment types');
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      // Validate required fields
      if (!formData.title || !formData.type || !formData.course) {
        setError('Please fill in all required fields');
        return;
      }

      const payload = {
        ...formData,
        total_marks: parseFloat(formData.total_marks),
        due_date: formData.due_date || null,
        instructions: formData.instructions || ''
      };

      const response = await api.post('/assessments/api/teacher/assessments/create/', payload);
      
      onAssessmentCreated(response.data);
      handleClose();
      
    } catch (error) {
      console.error('Error creating assessment:', error);
      setError(
        error.response?.data?.message || 
        error.response?.data?.detail || 
        'Failed to create assessment. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setFormData({
      title: '',
      type: '',
      course: selectedCourse?.id || '',
      total_marks: 100.0,
      due_date: '',
      instructions: '',
      is_graded: true
    });
    setError(null);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <FaFileAlt className="text-blue-600 text-xl" />
            <h2 className="text-xl font-semibold text-gray-900">Create New Assessment</h2>
          </div>
          <button
            onClick={handleClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
            disabled={loading}
          >
            <FaTimes className="text-xl" />
          </button>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mx-6 mt-4 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-3">
            <FaTimes className="text-red-500 flex-shrink-0" />
            <p className="text-red-700 text-sm">{error}</p>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Course Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Course <span className="text-red-500">*</span>
            </label>
            <select
              name="course"
              value={formData.course}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              required
              disabled={loading}
            >
              <option value="">Select a course</option>
              {courseOfferings.map(course => (
                <option key={course.id} value={course.id}>
                  {course.course_title} ({course.course_code})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Assessment Title */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Assessment Title <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                placeholder="e.g., Mid-term Exam, Final Project, Quiz 1"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
                disabled={loading}
              />
            </div>

            {/* Assessment Type */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Assessment Type <span className="text-red-500">*</span>
              </label>
              <select
                name="type"
                value={formData.type}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
                disabled={loading}
              >
                <option value="">Select type</option>
                {assessmentTypes.map(type => (
                  <option key={type.id} value={type.id}>
                    {type.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Total Marks */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Total Marks
              </label>
              <input
                type="number"
                name="total_marks"
                value={formData.total_marks}
                onChange={handleInputChange}
                min="0"
                step="0.01"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                disabled={loading}
              />
            </div>

            {/* Due Date */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <FaCalendar className="inline mr-1 text-gray-400" />
                Due Date
              </label>
              <input
                type="datetime-local"
                name="due_date"
                value={formData.due_date}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                disabled={loading}
              />
            </div>
          </div>

          {/* Instructions */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Instructions
            </label>
            <textarea
              name="instructions"
              value={formData.instructions}
              onChange={handleInputChange}
              rows={4}
              placeholder="Enter assessment instructions, guidelines, or special notes for students..."
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
              disabled={loading}
            />
          </div>

          {/* Grading Toggle */}
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              name="is_graded"
              id="is_graded"
              checked={formData.is_graded}
              onChange={handleInputChange}
              className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              disabled={loading}
            />
            <label htmlFor="is_graded" className="text-sm font-medium text-gray-700">
              This assessment will be graded
            </label>
          </div>

          {/* Form Actions */}
          <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
            <button
              type="button"
              onClick={handleClose}
              className="px-6 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading || !formData.title || !formData.type || !formData.course}
              className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Creating...
                </>
              ) : (
                <>
                  <FaSave />
                  Create Assessment
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateAssessmentModal;
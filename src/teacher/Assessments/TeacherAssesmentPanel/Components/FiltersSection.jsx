import React from 'react';
import { FaSearch, FaFilter } from 'react-icons/fa';

const FiltersSection = ({ 
  searchTerm, 
  onSearchChange, 
  onSearch, 
  statusFilter, 
  onStatusFilterChange, 
  loading 
}) => {
  return (
    <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1">
          <div className="relative">
            <FaSearch className="absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              placeholder="Search assessments..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && onSearch()}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              disabled={loading}
            />
          </div>
        </div>
        <div className="flex gap-2">
          <select
            value={statusFilter}
            onChange={(e) => onStatusFilterChange(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            disabled={loading}
          >
            <option value="all">All Status</option>
            <option value="graded">Graded</option>
            <option value="pending">Pending</option>
            <option value="late">Late</option>
          </select>
          <button 
            onClick={onSearch}
            disabled={loading}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
          >
            <FaFilter />
            {loading ? 'Loading...' : 'Filter'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default FiltersSection;
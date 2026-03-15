import React from 'react';
import { FaClipboardList, FaCheckCircle, FaClock, FaUserGraduate } from 'react-icons/fa';

const StatCard = ({ title, value, icon: Icon, color }) => {
  const colorClasses = {
    blue: 'bg-blue-50 text-blue-600',
    green: 'bg-green-50 text-green-600',
    yellow: 'bg-yellow-50 text-yellow-600',
    red: 'bg-red-50 text-red-600'
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
        </div>
        <div className={`p-3 rounded-full ${colorClasses[color]}`}>
          <Icon className="text-xl" />
        </div>
      </div>
    </div>
  );
};

const StatsOverview = ({ stats }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
      <StatCard
        title="Total Assessments"
        value={stats.total_assessments}
        icon={FaClipboardList}
        color="blue"
      />
      <StatCard
        title="Graded"
        value={stats.graded_assessments}
        icon={FaCheckCircle}
        color="green"
      />
      <StatCard
        title="Pending"
        value={stats.pending_assessments}
        icon={FaClock}
        color="yellow"
      />
      <StatCard
        title="Late Submissions"
        value={stats.late_assessments}
        icon={FaUserGraduate}
        color="red"
      />
    </div>
  );
};

export default StatsOverview;
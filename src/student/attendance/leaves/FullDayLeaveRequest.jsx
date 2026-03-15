import { useState } from 'react';

const FullDayLeaveRequest = ({ student }) => {
  const [date, setDate] = useState('');
  const [leaveType, setLeaveType] = useState('medical');
  const [reason, setReason] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    console.log({ date, leaveType, reason });
    // API call would go here
    setTimeout(() => setIsSubmitting(false), 1500); // Simulate API delay
  };

  return (
    <div className="max-w-md mx-auto bg-white rounded-xl shadow-md overflow-hidden p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Apply Full-Day Leave</h2>
      
      <form onSubmit={handleSubmit}>
        {/* Date Picker */}
        <div className="mb-4">
          <label className="block text-gray-700 mb-2">Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            min={new Date().toISOString().split('T')[0]}
            className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        {/* Leave Type Dropdown */}
        <div className="mb-4">
          <label className="block text-gray-700 mb-2">Leave Type</label>
          <select
            value={leaveType}
            onChange={(e) => setLeaveType(e.target.value)}
            className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500"
          >
            <option value="medical">Medical Leave</option>
            <option value="official">Official Leave</option>
          </select>
        </div>

        {/* Reason Textarea */}
        <div className="mb-6">
          <label className="block text-gray-700 mb-2">Reason</label>
          <textarea
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Brief reason for leave..."
            rows={3}
            className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting || !date || !reason}
          className={`w-full py-2 px-4 rounded-md text-white font-medium ${
            isSubmitting ? 'bg-blue-300' : 'bg-blue-600 hover:bg-blue-700'
          }`}
        >
          {isSubmitting ? 'Submitting...' : 'Apply for All Classes'}
        </button>
      </form>
    </div>
  );
};

export default FullDayLeaveRequest;
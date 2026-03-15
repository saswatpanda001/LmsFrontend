import { 
  FiDollarSign, 
  FiClock, 
  FiCheckCircle, 
  FiAlertTriangle,
  FiTrendingUp,
  FiCalendar,
  FiFilter,
  FiDownload,
  FiUser
} from 'react-icons/fi';

// Analytics Section (same as before)
const AnalyticsSection = ({ analytics }) => {
  const stats = [
    {
      title: 'Total Pending',
      value: `₹${analytics.total_pending || 0}`,
      icon: FiClock,
      color: 'text-orange-500',
      bgColor: 'bg-orange-50'
    },
    {
      title: 'Overdue Amount',
      value: `₹${analytics.overdue_amount || 0}`,
      icon: FiAlertTriangle,
      color: 'text-red-500',
      bgColor: 'bg-red-50'
    },
    {
      title: 'Paid This Month',
      value: `₹${analytics.paid_this_month || 0}`,
      icon: FiTrendingUp,
      color: 'text-green-500',
      bgColor: 'bg-green-50'
    },
    {
      title: 'Upcoming Due',
      value: `₹${analytics.upcoming_due || 0}`,
      icon: FiCalendar,
      color: 'text-blue-500',
      bgColor: 'bg-blue-50'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {stats.map((stat, index) => (
        <div key={index} className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">{stat.title}</p>
              <p className="text-2xl font-bold text-gray-900 mt-2">{stat.value}</p>
            </div>
            <div className={`p-3 rounded-full ${stat.bgColor}`}>
              <stat.icon className={`w-6 h-6 ${stat.color}`} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AnalyticsSection;



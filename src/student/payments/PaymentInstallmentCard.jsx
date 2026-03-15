import { 
  FiDollarSign, 
  FiClock, 
  FiCheckCircle, 
  FiAlertTriangle,
  FiTrendingUp,
  FiCalendar,
  FiFilter,
  FiDownload,
  FiUser,
  FiGift
} from 'react-icons/fi';
// Payment Installment Card


const PaymentInstallmentCard = ({ payment, components, onPayNow }) => {
  const getStatusBadge = (status, dueDate) => {
    const isOverdue = new Date(dueDate) < new Date() && status === 'PENDING';
    const statusConfig = {
      PENDING: { label: isOverdue ? 'Overdue' : 'Pending', color: isOverdue ? 'bg-red-100 text-red-800' : 'bg-orange-100 text-orange-800' },
      PAID: { label: 'Paid', color: 'bg-green-100 text-green-800' },
      PARTIAL: { label: 'Partial', color: 'bg-blue-100 text-blue-800' },
    };
    const config = statusConfig[status] || statusConfig.PENDING;
    return <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${config.color}`}>{config.label}</span>;
  };

  const balance = parseFloat(payment.balance || payment.total_amount);
  const canPay = balance > 0 && payment.status !== 'PAID';
  console.log(payment)

  return (
    <div className="p-6 hover:bg-gray-50 transition-colors">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
        <div className="flex-1">
          <div className="flex items-center space-x-4 mb-3">
            <h4 className="font-medium text-gray-900">
              Due on {new Date(payment.due_date).toLocaleDateString()}
            </h4>
            {getStatusBadge(payment.status, payment.due_date)}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm text-gray-600">
            <div className="flex items-center space-x-2">
              <FiDollarSign className="w-4 h-4" />
              <span>Amount: ₹{parseFloat(payment.total_amount).toLocaleString()}</span>
            </div>
            <div className="flex items-center space-x-2">
              <FiGift className="w-4 h-4" />
              <span>Discount: ₹{parseFloat(payment.discount_amount).toLocaleString()}</span>
            </div>

            <div className="flex items-center space-x-2">
              <FiCheckCircle className="w-4 h-4" />
              <span>Paid: ₹{parseFloat(payment.amount_paid || 0).toLocaleString()}</span>
            </div>
            <div className="flex items-center space-x-2">
              <span>Balance: ₹{balance.toLocaleString()}</span>
            </div>
          </div>

          {/* Progress for partial payments */}
          {payment.status === 'PARTIAL' && (
            <div className="mt-3">
              <div className="flex justify-between text-xs text-gray-600 mb-1">
                <span>Payment Progress</span>
                <span>{Math.round((parseFloat(payment.amount_paid) / parseFloat(payment.total_amount)) * 100)}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-1.5">
                <div
                  className="bg-green-500 h-1.5 rounded-full transition-all duration-300"
                  style={{ width: `${(parseFloat(payment.amount_paid) / parseFloat(payment.total_amount)) * 100}%` }}
                ></div>
              </div>
            </div>
          )}
        </div>

        {canPay && (
          <button
            onClick={() => onPayNow(payment)}
            className="mt-4 lg:mt-0 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
          >
            Pay Now
          </button>
        )}
      </div>
    </div>
  );
};

export default PaymentInstallmentCard;

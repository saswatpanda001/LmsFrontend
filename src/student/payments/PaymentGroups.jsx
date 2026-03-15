import FeeStructureGroup from "./FeeStructureGroup";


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

const PaymentGroups = ({ payments, activeTab, onPayNow }) => {
  console.log(payments)
  if (!payments || payments.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm p-12 text-center border border-gray-100">
        <FiCheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-gray-900 mb-2">No payments found</h3>
        <p className="text-gray-600">
          {activeTab === 'completed' 
            ? "You haven't completed any payments yet." 
            : "All payments are up to date!"}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {payments.map((structure) => (

        <FeeStructureGroup
          key={structure.id}
          structureName={structure.name}
          structureType={structure.structure_type}
          totalAmount={structure.total_amount}
          components={structure.components}
          studentFees={structure.student_fees}
          remaining_balance={structure.remaining_balance}
          total_discount = {structure.total_discount}
          paid_amount = {structure.paid_amount}
          payment_progress = {structure.payment_progress}
          structureId = {structure.id}
   


          
          onPayNow={onPayNow}
        />
      ))}
    </div>
  );
};

export default PaymentGroups;
 
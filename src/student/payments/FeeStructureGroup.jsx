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
import PaymentInstallmentCard from './PaymentInstallmentCard';
import React from 'react';
import { useState } from 'react';


const FeeStructureGroup = ({structureName, structureType, totalAmount, components, studentFees, onPayNow, remaining_balance, paid_amount, total_discount,payment_progress, structureId  }) => {
  const [isOpen, setIsOpen] = useState(false);
  

 
 

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      {/* Structure Header */}
      <div className="p-6 border-b border-gray-100 cursor-pointer" onClick={() => setIsOpen(!isOpen)}>
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">{structureName}</h3>
            <p className="text-gray-600 text-sm mt-1 capitalize">{structureType.replace('_', ' ').toLowerCase()}</p>
          </div>
          <div className="mt-4 lg:mt-0">
            <div className="flex items-center space-x-4 text-sm">
              <span className="text-gray-600">Total: ₹{totalAmount.toLocaleString()}</span>
              <span className="text-green-600">Paid: ₹{paid_amount.toLocaleString()}</span>
              <span className="text-orange-600">Balance: ₹{remaining_balance.toLocaleString()}</span>
              <span className="text-orange-600">Discount: ₹{total_discount.toLocaleString()}</span>
            </div>
          </div>
        </div>
        
        {/* Progress Bar */}
        <div className="mt-4">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>Payment Progress</span>
            <span>{Math.round(payment_progress)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-green-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${payment_progress > 0 ? payment_progress : 1}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Fee Components Summary */}
      <div className="p-4 bg-gray-50">
        <p className="font-medium text-gray-900">Fee Components</p>
       
          {components.map((comp) => (
            <div key={comp.id} className=" text-sm p-2 ">
              <span className="font-medium text-gray-600">{comp.name}: ₹{parseFloat(comp.amount).toLocaleString()}</span>
              
            </div>
          ))}
      
      </div>

      {/* Installments List */}
      {isOpen && (
        <div className="divide-y divide-gray-100">
          {studentFees.map((fee) => (
            <PaymentInstallmentCard 
              key={fee.id} 
              payment={fee} 
              components={components}
              
              onPayNow={() => onPayNow({
                id: structureId, // Make sure this is passed correctly
                structureName,
                structureType,
                totalAmount,
                components,
                studentFees, // Pass all installments for multi-select
                selectedInstallment: fee, // The installment that was clicked
              })}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default FeeStructureGroup;
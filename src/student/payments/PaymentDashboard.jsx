import React from 'react';
import { useState,useEffect } from 'react';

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

import AnalyticsSection from "./AnalyticsSection";
import PaymentGroups from "./PaymentGroups";
import PaymentModal from "./PaymentModal";

import StudentSidebar from '../navigation/StudentSidebar';
import Navigation from '../navigation/Navigation';


import axios from 'axios';
import api from '../../api';







const PaymentDashboard = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [timeRange, setTimeRange] = useState('current_month');
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [paymentData,setPaymentData] = useState([])
  const [loading,setLoading] = useState(true);


  const fetchPaymentData = async () => {
  try {
    const response = await api.get("/payments/api/student-fee-overview/");
    if (response.data) {
      const data = response.data;

      // Convert object to array for easier rendering
      const normalized = Object.keys(data).map((key) => {
        const entry = data[key];
        return {
          id: entry.fee_structure.id,
          name: entry.fee_structure.name,
          structure_type: entry.fee_structure.structure_type,
          total_amount: entry.total_amount,
          components: entry.fee_components,
          student_fees: entry.student_fees,
          paid_amount: entry.paid_amount,
          remaining_balance: entry.remaining_balance,
          total_discount: entry.total_discount,
          payment_progress: entry.payment_progress,
        };
      });
      console.log(normalized)


      setPaymentData(normalized);
    }
  } catch (error) {
    console.error("Error fetching payment overview:", error);
  } finally {
    setLoading(false);
  }
  };


  useEffect(() => {
    fetchPaymentData()
  }, [])



  // Demo analytics data
  const demoAnalytics = {
    total_pending: 27000,
    overdue_amount: 8000,
    paid_this_month: 12500,
    upcoming_due: 19000
  };

  

  const handlePayNow = (paymentData) => {
    setSelectedPayment(paymentData);
    setShowPaymentModal(true);
  };

  return (

     <div class="bg-gray-50 font-sans">
      
    <div class="flex h-screen overflow-hidden">
        <StudentSidebar/>

        
        <div class="flex-1 flex flex-col overflow-auto bg-gradient-to-br from-blue-50 to-blue-100">
          <Navigation/>


    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-2">
          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
            <FiUser className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">John Doe</h1>
            <p className="text-gray-600">Class 10 • Roll No: 25</p>
          </div>
        </div>
      </div>

      {/* Analytics Cards */}
      <AnalyticsSection analytics={demoAnalytics} />
      
     
      
      {/* Payment Groups */}
      <PaymentGroups 
        payments={paymentData}
        activeTab={activeTab}
        onPayNow={handlePayNow}
      />

      {/* Payment Modal */}
      {showPaymentModal && (
        <PaymentModal 
          payment={selectedPayment}
          onClose={() => {
            setShowPaymentModal(false);
            setSelectedPayment(null);
          }}
        />
      )}

    </div>

    </div>
    </div>
    </div>

  );
};



export default PaymentDashboard;


